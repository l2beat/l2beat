Generated with discovered.json: 0x04e1745199db49bb6cc7942550587f894d107614

# Diff at Fri, 18 Dec 2026 15:46:25 GMT:

- id: 0aafe845
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1797289629
- current timestamp: 1797608686

## Description

currentRequiredStake falls back to the 0.1 ETH baseStake. The required stake rises while the oldest unconfirmed node is past its deadline, so this follows the confirmation backlog, not a config change.

## Watched changes

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.currentRequiredStake:
-        "200000000000000000"
+        "100000000000000000"
    }
```

Generated with discovered.json: 0xe4b1fffd42131334a4b06c51acffeec2807c50b4

# Diff at Tue, 15 Dec 2026 23:35:18 GMT:

- id: 2cd2428a
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6202a2927df79ec7e6c41a8665d1b3a830839f2c block: 1787668918
- current timestamp: 1797289629

## Description

RollupProxy `currentRequiredStake` (computed: rises above `baseStake` while the first unresolved node is past its deadline) increased from `0.1 ETH` to `0.2 ETH`. Automatic on-chain reaction, `baseStake` unchanged.

## Watched changes

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.currentRequiredStake:
-        "100000000000000000"
+        "200000000000000000"
    }
```

Generated with discovered.json: 0x5212bb39b46b99ba7cf63b150f6155a284beb8f0

# Diff at Mon, 14 Dec 2026 17:52:40 GMT:

- id: 2b47c568
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1787668918
- current timestamp: 1787668918

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract RollupEventInbox (eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"]
    }
```

```diff
    contract ProxyAdmin (eth:0x123C1E324BC742295B4278B41C4E33831C77655C) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverMemory (eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ChallengeManager (eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7A78D32F35790f6CaEd435682316C9B4CBB92821"]
    }
```

```diff
    contract ValidatorUtils (eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AlienXMultisig (eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ERC20Gateway (eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Bridge (eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"]
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.$bytecodeAddresses:
+        ["eth:0x0Aa9c8aB0A08a86A88A88be9c9E888ABe9082A69","eth:0x10D210525397D25117D393d517d0d2105391D151","eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x24A72B20a624A22Fa2A9A1A927abAFa7ABA722A9","eth:0x24A72b20A624A22fa2A9a1A927ABAFa0a226A4A7","eth:0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B","eth:0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1"]
    }
```

```diff
    contract OneStepProverMath (eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Inbox (eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"]
    }
```

```diff
    contract OneStepProofEntry (eth:0x922597A6c219d65A3b96e647644A0412056611b3) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OneStepProverHostIo (eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        ["eth:0x096B48EBeA0a49e9E8Cbeaea49E9c8ebe9082a69","eth:0x4241445f534551494e424F585f4d455353414745","eth:0x57524F4e475f434f5448524541445f454D505459"]
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x115615149057D1d054D7D393d517D55253950D8d","eth:0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8","eth:0x7d46570d3Cd9D8F5e01bad3144141a031a94d7B8","eth:0x94F4a19a13C7B92b5bB71033245305946eF78452"]
    }
```

```diff
    contract Outbox (eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"]
    }
```

```diff
    contract UpgradeExecutor (eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GatewayRouter (eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x27A7262caFa7AAAA2127aaa7222fA927aaAa22a9"]
    }
```

```diff
    contract OneStepProver0 (eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

Generated with discovered.json: 0xbf27b03137874128d861382eb1806665a1a1c06f

# Diff at Mon, 07 Dec 2026 10:10:09 GMT:

- id: 25f3979e
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1787668918
- current timestamp: 1787668918

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract AlienXMultisig (eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract OneStepProverHostIo (eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      values.$precompiles:
+        ["kzgPointEvaluation","modexp"]
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.$precompilesIncomplete:
+        true
    }
```

Generated with discovered.json: 0xeb84f47ba24d6ab2dc7006e887aca5da5e37fea2

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: 3badc880
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1787668918
- current timestamp: 1787668918

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract RollupEventInbox (eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0x123C1E324BC742295B4278B41C4E33831C77655C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract Bridge (eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) [orbitstack/Bridge] {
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
    contract Inbox (eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Outbox (eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeExecutor (eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) [orbitstack/UpgradeExecutor] {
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
    contract GatewayRouter (eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) [orbitstack/GatewayRouter] {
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

Generated with discovered.json: 0xa1626cd6626840631258ae8dadcfaff366beaa5b

# Diff at Sun, 04 Oct 2026 05:55:30 GMT:

- id: 96dc6d69
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1787668918
- current timestamp: 1787668918

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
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

Generated with discovered.json: 0xc9f40cbe322794da047e38bd7ee53c11990bbc62

# Diff at Wed, 23 Sep 2026 05:45:13 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787668918
- current timestamp: 1787668918

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x123C1E324BC742295B4278B41C4E33831C77655C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x9b6e055a8e657c841a9ae5ed58863b408118da75

# Diff at Mon, 21 Sep 2026 11:23:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787668918
- current timestamp: 1787668918

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract RollupEventInbox (eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x123C1E324BC742295B4278B41C4E33831C77655C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Bridge (eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Inbox (eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (eth:0x922597A6c219d65A3b96e647644A0412056611b3) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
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
    contract Outbox (eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract GatewayRouter (eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x42b29c48000171ee3e473d724991695ae52f76a0

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787668918
- current timestamp: 1787668918

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787668918 (main branch discovery), not current.

```diff
    contract RollupEventInbox (eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x123C1E324BC742295B4278B41C4E33831C77655C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProverMemory (eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ChallengeManager (eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract ERC20Gateway (eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract Bridge (eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.wasmModuleRoot.severity:
+        "HIGH"
      fieldMeta.validators:
+        {"severity":"LOW"}
      fieldMeta.anyTrustFastConfirmer:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Inbox (eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract OneStepProofEntry (eth:0x922597A6c219d65A3b96e647644A0412056611b3) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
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
    contract Outbox (eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract UpgradeExecutor (eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract GatewayRouter (eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

Generated with discovered.json: 0x4518c210fe3a18c7e73523370082f0dbc6f189c5

# Diff at Tue, 25 Aug 2026 14:43:03 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bba6c9e66ca2dd99590b6f233fe8f6509dc767a0 block: 1773160438
- current timestamp: 1787668918

## Description

Config-related: the shared wasmModuleRoot type map gained the ArbOS v61 label. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160438 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x87dcd327cbed5b8c7535e1afa81e9c158b28290b

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1773160438
- current timestamp: 1773160438

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160438 (main branch discovery), not current.

```diff
    EOA  (eth:0x58480e2A163BA83282A11231134263bc1D7a79e9) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xB4cD58Be1C64AA42deA0C58f7482462EE250b88F) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

Generated with discovered.json: 0x86242553c97095a1e3684394186f9098885d41c6

# Diff at Fri, 22 May 2026 15:38:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1b7024bc804124af9b25421eca5fac952454cb09 block: 1773160438
- current timestamp: 1773160438

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160438 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x5af3b7af85fa49b05669d9f319aeef016013e753

# Diff at Fri, 15 May 2026 12:35:38 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1773160438
- current timestamp: 1773160438

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160438 (main branch discovery), not current.

```diff
    contract OneStepProverMemory (eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
+        "0x9e22e05e7953684e6f00507684bb902908d6d4383b2e82ecdce789027bebc33a"
    }
```

```diff
    contract ChallengeManager (eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
+        "0x1eba00857f5477dbcd075b48ce8af9c74d5cb4f93a5e714dd27b3df498737e54"
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.1:
-        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
+        "0x6639f412df425cd0592b0ca4cf5e4ad9d39436f0e7255e83726bb7ac6a9e37b4"
    }
```

```diff
    contract OneStepProofEntry (eth:0x922597A6c219d65A3b96e647644A0412056611b3) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
+        "0x294155e99018f1d390be420f29ef940f9843f3ce54ed4e515d998653e2ce4293"
    }
```

```diff
    contract OneStepProverHostIo (eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
+        "0x081875b93df655e91ec23245390ad21db0990c12125dad497f1cbf118501ccc2"
    }
```

```diff
    contract OneStepProver0 (eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
+        "0x063a1b3c4451e69f827acd833c42e986c2c617bfaabb13884fb438185b192407"
    }
```

Generated with discovered.json: 0x80f9601e898b84efe0fbbd09d0c29c4f8667341d

# Diff at Fri, 08 May 2026 07:51:02 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1773160438
- current timestamp: 1773160438

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160438 (main branch discovery), not current.

```diff
    contract OneStepProverMemory (eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3955092d1dbd80f0910d7782a25da1e3da45533c7890928a1c6c63cbf5def5bf"
+        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
    }
```

```diff
    contract ChallengeManager (eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
+        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
    }
```

```diff
    contract ValidatorUtils (eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
    }
```

```diff
    contract AlienXMultisig (eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract ERC20Gateway (eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x12b277cae4866b3d1f1772fcb7f861dc23247452179f0736c9dbe7012f6c14f6"
+        "0xbcc7c87f75509deb2df1f6e2f6388514c4bdb5807f953974c9687b19d36b2475"
    }
```

```diff
    contract Bridge (eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0xb920455f1e366c7a89719abdd8d8174e4e7d353f2d4b7dea11b0571bf9526eae"
+        "0xee14083a0b352490f5722c13dd14921389ef859f1789815b19964e628a4d1bad"
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.0:
-        "0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca"
+        "0xb739f8156f36efd1dca81c7048413241da1e5bf4a5f98001523a474136b8defd"
      sourceHashes.1:
-        "0x86c7032e0f4b5468f1eb92c79b73ab4c7f053fc7bdfc88fdd360e2fe7baa1072"
+        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
    }
```

```diff
    contract OneStepProverMath (eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3de1ddc210fe283d7298c5f06879df577c6a475329a206b1928c74d10db656d5"
+        "0xd38b92884347e76d4ce463bc343cbf508eefb150146ed51cb80c2aee8c565122"
    }
```

```diff
    contract Inbox (eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
+        "0x079413b2ba56c63471a9435a6cbf3759e7d14eb942e6ce789b0b893ec3e6f947"
    }
```

```diff
    contract OneStepProofEntry (eth:0x922597A6c219d65A3b96e647644A0412056611b3) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x96f85480073b58d0e985cd6c68956f4a52f5ed8b2ce751b18868e2e830be3678"
+        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
    }
```

```diff
    contract OneStepProverHostIo (eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x2e969e0e83aea53307795f6826413e39bb416a64bc6da18f3a339ffeef444d32"
+        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
+        "0x38fab1c44903c11839e1113e339b7268b07f99808721133182f57fdd891be63a"
    }
```

```diff
    contract UpgradeExecutor (eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
    }
```

```diff
    contract GatewayRouter (eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x61cc407871b0c56af41887c99354633d150e4586f0a6d237c6efd10966b17bd7"
+        "0x4600f997060ae2ef832240d3416d7837131270d347c85a9227f193804349f0d1"
    }
```

```diff
    contract OneStepProver0 (eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x642d283934aef1189cf62e1bcd34a5081762b33fdd3ec8e823f304f874e48748"
+        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
    }
```

Generated with discovered.json: 0x3c843dfe624bbd428169447db02f084497808a79

# Diff at Tue, 05 May 2026 10:21:53 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1773160438
- current timestamp: 1773160438

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160438 (main branch discovery), not current.

```diff
    contract RollupEventInbox (eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract ProxyAdmin (eth:0x123C1E324BC742295B4278B41C4E33831C77655C) {
    +++ description: None
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract OneStepProverMemory (eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract ChallengeManager (eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract ValidatorUtils (eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      deployerAddress:
+        "eth:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract AlienXMultisig (eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      deployerAddress:
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract ERC20Gateway (eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract Bridge (eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract OneStepProverMath (eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract Inbox (eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract OneStepProofEntry (eth:0x922597A6c219d65A3b96e647644A0412056611b3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract OneStepProverHostIo (eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract Outbox (eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract UpgradeExecutor (eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract GatewayRouter (eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      deployerAddress:
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract OneStepProver0 (eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "eth:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

Generated with discovered.json: 0xe30cf67e741029826ca6904706253307dd127663

# Diff at Mon, 05 Jan 2026 17:43:57 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1746690827
- current timestamp: 1767626385

## Description

Multisig members and threshold change, validators increased to 3, batcher address changed and DAC keyset changed (DAC is 1/1).

## Watched changes

```diff
    contract AlienXMultisig (eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      values.$members.0:
-        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.1:
-        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
+        "eth:0x932b2E31AE7282b002Cc199FAE08791D7394bCc0"
      values.$threshold:
-        5
+        3
      values.multisigThreshold:
-        "5 of 7 (71%)"
+        "3 of 5 (60%)"
    }
```

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        1
+        3
      values.stakerCount:
-        1
+        2
      values.validators.0:
-        "eth:0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
+        "eth:0xB4cD58Be1C64AA42deA0C58f7482462EE250b88F"
    }
```

```diff
    contract SequencerInbox (eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosters.0:
-        "eth:0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
+        "eth:0x58480e2A163BA83282A11231134263bc1D7a79e9"
      values.dacKeyset.blsSignatures.0:
-        "YAgvXvoyZ4tnNZxZ3G5faDrVRTdcnaYK5JESM9SfhwoWkKQvLh5WLal/xHalS3l2ThFyJ5+atfnChJEHXFsG5AZQf0sdstHTm5k5MoFNJiQPZ1bwh842YyCcBk96EOuGAwpraamjOjZMeTTsbpDbJqOIECGhFI8me9vP0Y3Xo1UqEpsX2+kQU5BH2FQiLY5I7QWsl/yv6yCiUrWKcdE/Zo3OumW0darf4x2UYkW2zlPXx8ZVghnQDYUmeAcS0AhbMxX1zh19S4lnufKwzVBjxFqRh/c9GL3xEccu1ohPSMu9qJfruBl0trDrSfwMOmljYgmbz2ZiNJZkx/of8jROyAG12uPZk/pF+wKDM9TwhFokptODOw1bhUHrQ2C8q+uQDw=="
+        "YAWhpF4SeInITAX3Nc8qyYqaOcoTS7hbmUsoSue++Z17Cgo4PDomjboxVlF9kRVSZhjEZAKMLLNPF0kfnxoF+wYzTbmw2sEvM32dIlyrVks2xm6IWWNR6b2q/8oQPdh0hAAArDj9LbATgv3odW7OER299o+yvmZjC7PizCTyd7jHlZcsvBxbpj41WeqgZZegJwGFWV1aUfeKFeZGgPjIaNWKbcqYCGyS7YM0nJM37lSzFd1KUtvJHnOgjZS7iliMNg0Ym42ZzTkZC00OypaLYTHrOqFeoHsC+mr42w+dDirDHXov54SjYilDUKz4CptMUwx1w2/yqetcx6kxMZD4jE1M7QGMxVSCHewGrWUcUqGNyxzaQwhxbO8Bp/jp5q0uwg=="
      values.keySetUpdates:
-        1
+        2
      values.setIsBatchPosterCount:
-        1
+        3
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1746690827 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x9b70b29af64d4851d345979296ef0eed4352f928

# Diff at Fri, 26 Sep 2025 12:44:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1746690827
- current timestamp: 1746690827

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1746690827 (main branch discovery), not current.

```diff
    contract RollupProxy (eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x5bf971eca3bbf87a28791ec3e6ac1ac8b3788d2f

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x7a265982207a75094b90bb1750d84d1035ac94b7

# Diff at Mon, 14 Jul 2025 12:44:41 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22437465
- current block number: 22437465

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437465 (main branch discovery), not current.

```diff
    EOA  (0x0060621AFB2583db1c7b31406a2A3a6d15d9252f) {
    +++ description: None
      address:
-        "0x0060621AFB2583db1c7b31406a2A3a6d15d9252f"
+        "eth:0x0060621AFB2583db1c7b31406a2A3a6d15d9252f"
    }
```

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "eth:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
      values.$pastUpgrades.0.2.0:
-        "0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
+        "eth:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"
      values.bridge:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.rollup:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      implementationNames.0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b:
-        "TransparentUpgradeableProxy"
      implementationNames.0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
-        "RollupEventInbox"
      implementationNames.eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494:
+        "RollupEventInbox"
    }
```

```diff
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C) {
    +++ description: None
      address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.owner:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      implementationNames.0x123C1E324BC742295B4278B41C4E33831C77655C:
-        "ProxyAdmin"
      implementationNames.eth:0x123C1E324BC742295B4278B41C4E33831C77655C:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      address:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract OneStepProverMemory (0x188299D522A701bDDA1B4c1d6C5687B603D3DD50) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x188299D522A701bDDA1B4c1d6C5687B603D3DD50"
+        "eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50"
      implementationNames.0x188299D522A701bDDA1B4c1d6C5687B603D3DD50:
-        "OneStepProverMemory"
      implementationNames.eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50:
+        "OneStepProverMemory"
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
+        "eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x7A78D32F35790f6CaEd435682316C9B4CBB92821"
+        "eth:0x7A78D32F35790f6CaEd435682316C9B4CBB92821"
      values.$pastUpgrades.0.2.0:
-        "0x1D901DD7A5eFE421C3C437B147040E5AF22E6A43"
+        "eth:0x1D901DD7A5eFE421C3C437B147040E5AF22E6A43"
      values.$pastUpgrades.1.2.0:
-        "0x7A78D32F35790f6CaEd435682316C9B4CBB92821"
+        "eth:0x7A78D32F35790f6CaEd435682316C9B4CBB92821"
      values.bridge:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.osp:
-        "0x922597A6c219d65A3b96e647644A0412056611b3"
+        "eth:0x922597A6c219d65A3b96e647644A0412056611b3"
      values.resultReceiver:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      values.sequencerInbox:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      implementationNames.0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3:
-        "TransparentUpgradeableProxy"
      implementationNames.0x7A78D32F35790f6CaEd435682316C9B4CBB92821:
-        "ChallengeManager"
      implementationNames.eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x7A78D32F35790f6CaEd435682316C9B4CBB92821:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0x26F185382413c6289511E5e94e30222D2122622c) {
    +++ description: None
      address:
-        "0x26F185382413c6289511E5e94e30222D2122622c"
+        "eth:0x26F185382413c6289511E5e94e30222D2122622c"
    }
```

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      implementationNames.0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF:
-        "ValidatorUtils"
      implementationNames.eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF:
+        "ValidatorUtils"
    }
```

```diff
    EOA  (0x32AD06477129F4470294Fbaf11C0FC682d92E4A3) {
    +++ description: None
      address:
-        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
+        "eth:0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      address:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
+        "eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.1:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "0xa179bB7DbA00815007866F20539D39116B36b052"
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
      values.$members.3:
-        "0x4c024d26c6Fe9577BA715700D0A944621239D66C"
+        "eth:0x4c024d26c6Fe9577BA715700D0A944621239D66C"
      values.$members.4:
-        "0xbD8133A664bF0F13e2EFf9AA930021741F228186"
+        "eth:0xbD8133A664bF0F13e2EFf9AA930021741F228186"
      values.$members.5:
-        "0x740Eb3db7f1BF918acFa4840D47f06e8C81C666e"
+        "eth:0x740Eb3db7f1BF918acFa4840D47f06e8C81C666e"
      values.$members.6:
-        "0x26F185382413c6289511E5e94e30222D2122622c"
+        "eth:0x26F185382413c6289511E5e94e30222D2122622c"
      implementationNames.0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA Caldera (0x356000Cec4fC967f8FC372381D983426760A0391) {
    +++ description: None
      address:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
    }
```

```diff
    EOA  (0x4c024d26c6Fe9577BA715700D0A944621239D66C) {
    +++ description: None
      address:
-        "0x4c024d26c6Fe9577BA715700D0A944621239D66C"
+        "eth:0x4c024d26c6Fe9577BA715700D0A944621239D66C"
    }
```

```diff
    contract ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
+        "eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02"
+        "eth:0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02"
      values.$pastUpgrades.0.2.0:
-        "0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02"
+        "eth:0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02"
      values.counterpartGateway:
-        "0x0060621AFB2583db1c7b31406a2A3a6d15d9252f"
+        "eth:0x0060621AFB2583db1c7b31406a2A3a6d15d9252f"
      values.inbox:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      values.l2BeaconProxyFactory:
-        "0xF72721A266184cf93f593FCCa734DD23783cA469"
+        "eth:0xF72721A266184cf93f593FCCa734DD23783cA469"
      values.router:
-        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
+        "eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D:
-        "TransparentUpgradeableProxy"
      implementationNames.0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02:
-        "L1ERC20Gateway"
      implementationNames.eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02:
+        "L1ERC20Gateway"
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
+        "eth:0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
      values.$pastUpgrades.0.2.0:
-        "0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
+        "eth:0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      values.rollup:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      values.sequencerInbox:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      implementationNames.0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c:
-        "TransparentUpgradeableProxy"
      implementationNames.0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F:
-        "Bridge"
      implementationNames.eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F:
+        "Bridge"
    }
```

```diff
    EOA  (0x6ec8357b0fd80508ba50bBBDF0f09f60b5D5e469) {
    +++ description: None
      address:
-        "0x6ec8357b0fd80508ba50bBBDF0f09f60b5D5e469"
+        "eth:0x6ec8357b0fd80508ba50bBBDF0f09f60b5D5e469"
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      values.$admin:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      values.$implementation.0:
-        "0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1"
+        "eth:0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1"
      values.$implementation.1:
-        "0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B"
+        "eth:0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B"
      values.$pastUpgrades.0.2.0:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "eth:0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
      values.$pastUpgrades.0.2.1:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "eth:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.$pastUpgrades.1.2.0:
-        "0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1"
+        "eth:0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1"
      values.$pastUpgrades.1.2.1:
-        "0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B"
+        "eth:0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.challengeManager:
-        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
+        "eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      values.inbox:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      values.loserStakeEscrow:
-        "0xa179bB7DbA00815007866F20539D39116B36b052"
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
      values.outbox:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      values.owner:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      values.rollupEventInbox:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      values.sequencerInbox:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
+        "eth:0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
      values.validatorUtils:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "eth:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      values.validatorWalletCreator:
-        "0x9CAd81628aB7D8e239F1A5B497313341578c5F71"
+        "eth:0x9CAd81628aB7D8e239F1A5B497313341578c5F71"
      implementationNames.0x6fa8b24c85409A4fcb541c9964766862aA007f39:
-        "RollupProxy"
      implementationNames.0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1:
-        "RollupAdminLogic"
      implementationNames.0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B:
-        "RollupUserLogic"
      implementationNames.eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39:
+        "RollupProxy"
      implementationNames.eth:0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1:
+        "RollupAdminLogic"
      implementationNames.eth:0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B:
+        "RollupUserLogic"
    }
```

```diff
    EOA  (0x740Eb3db7f1BF918acFa4840D47f06e8C81C666e) {
    +++ description: None
      address:
-        "0x740Eb3db7f1BF918acFa4840D47f06e8C81C666e"
+        "eth:0x740Eb3db7f1BF918acFa4840D47f06e8C81C666e"
    }
```

```diff
    contract OneStepProverMath (0x783A59456380EF449966aEe3bfb7d2e916d2770B) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x783A59456380EF449966aEe3bfb7d2e916d2770B"
+        "eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B"
      implementationNames.0x783A59456380EF449966aEe3bfb7d2e916d2770B:
-        "OneStepProverMath"
      implementationNames.eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B:
+        "OneStepProverMath"
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"
+        "eth:0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"
      values.$pastUpgrades.0.2.0:
-        "0x1162084C3C6575121146582Db5BE43189e8CEe6b"
+        "eth:0x1162084C3C6575121146582Db5BE43189e8CEe6b"
      values.$pastUpgrades.1.2.0:
-        "0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"
+        "eth:0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"
      values.bridge:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.getProxyAdmin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.sequencerInbox:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      implementationNames.0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1:
-        "TransparentUpgradeableProxy"
      implementationNames.0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f:
-        "Inbox"
      implementationNames.eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f:
+        "Inbox"
    }
```

```diff
    contract OneStepProofEntry (0x922597A6c219d65A3b96e647644A0412056611b3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x922597A6c219d65A3b96e647644A0412056611b3"
+        "eth:0x922597A6c219d65A3b96e647644A0412056611b3"
      values.prover0:
-        "0xF855e31B8C51097B0DFbf2147239CB7c471A8431"
+        "eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431"
      values.proverHostIo:
-        "0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76"
+        "eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76"
      values.proverMath:
-        "0x783A59456380EF449966aEe3bfb7d2e916d2770B"
+        "eth:0x783A59456380EF449966aEe3bfb7d2e916d2770B"
      values.proverMem:
-        "0x188299D522A701bDDA1B4c1d6C5687B603D3DD50"
+        "eth:0x188299D522A701bDDA1B4c1d6C5687B603D3DD50"
      implementationNames.0x922597A6c219d65A3b96e647644A0412056611b3:
-        "OneStepProofEntry"
      implementationNames.eth:0x922597A6c219d65A3b96e647644A0412056611b3:
+        "OneStepProofEntry"
    }
```

```diff
    contract OneStepProverHostIo (0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76"
+        "eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76"
      implementationNames.0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76:
-        "OneStepProverHostIo"
      implementationNames.eth:0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76:
+        "OneStepProverHostIo"
    }
```

```diff
    EOA  (0xa179bB7DbA00815007866F20539D39116B36b052) {
    +++ description: None
      address:
-        "0xa179bB7DbA00815007866F20539D39116B36b052"
+        "eth:0xa179bB7DbA00815007866F20539D39116B36b052"
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8"
+        "eth:0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8"
      values.$pastUpgrades.0.2.0:
-        "0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"
+        "eth:0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"
      values.$pastUpgrades.1.2.0:
-        "0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8"
+        "eth:0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.batchPosters.0:
-        "0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
+        "eth:0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
      values.bridge:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.reader4844:
-        "0x7d46570d3Cd9D8F5e01bad3144141a031a94d7B8"
+        "eth:0x7d46570d3Cd9D8F5e01bad3144141a031a94d7B8"
      values.rollup:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      implementationNames.0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6:
-        "TransparentUpgradeableProxy"
      implementationNames.0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8:
-        "SequencerInbox"
      implementationNames.eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8:
+        "SequencerInbox"
    }
```

```diff
    EOA  (0xbD8133A664bF0F13e2EFf9AA930021741F228186) {
    +++ description: None
      address:
-        "0xbD8133A664bF0F13e2EFf9AA930021741F228186"
+        "eth:0xbD8133A664bF0F13e2EFf9AA930021741F228186"
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
+        "eth:0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
      values.$pastUpgrades.0.2.0:
-        "0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
+        "eth:0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
      values.bridge:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      implementationNames.0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b:
-        "TransparentUpgradeableProxy"
      implementationNames.0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC:
-        "Outbox"
      implementationNames.eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC:
+        "Outbox"
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "eth:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.$pastUpgrades.0.2.0:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "eth:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
+        "eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      values.executors.0:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
+        "eth:0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      implementationNames.0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6c21303F5986180B1394d2C89f3e883890E2867b:
-        "UpgradeExecutor"
      implementationNames.eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x6c21303F5986180B1394d2C89f3e883890E2867b:
+        "UpgradeExecutor"
    }
```

```diff
    contract GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
+        "eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      values.$admin:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      values.$implementation:
-        "0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D"
+        "eth:0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D"
      values.$pastUpgrades.0.2.0:
-        "0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D"
+        "eth:0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D"
      values.counterpartGateway:
-        "0x6ec8357b0fd80508ba50bBBDF0f09f60b5D5e469"
+        "eth:0x6ec8357b0fd80508ba50bBBDF0f09f60b5D5e469"
      values.defaultGateway:
-        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
+        "eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      values.inbox:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      values.owner:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49:
-        "TransparentUpgradeableProxy"
      implementationNames.0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D:
-        "L1GatewayRouter"
      implementationNames.eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D:
+        "L1GatewayRouter"
    }
```

```diff
    EOA  (0xF72721A266184cf93f593FCCa734DD23783cA469) {
    +++ description: None
      address:
-        "0xF72721A266184cf93f593FCCa734DD23783cA469"
+        "eth:0xF72721A266184cf93f593FCCa734DD23783cA469"
    }
```

```diff
    contract OneStepProver0 (0xF855e31B8C51097B0DFbf2147239CB7c471A8431) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xF855e31B8C51097B0DFbf2147239CB7c471A8431"
+        "eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431"
      implementationNames.0xF855e31B8C51097B0DFbf2147239CB7c471A8431:
-        "OneStepProver0"
      implementationNames.eth:0xF855e31B8C51097B0DFbf2147239CB7c471A8431:
+        "OneStepProver0"
    }
```

```diff
    EOA  (0xff309E0c74874a3efeAAff630A818fd9c6DE4f25) {
    +++ description: None
      address:
-        "0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
+        "eth:0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
    }
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x188299D522A701bDDA1B4c1d6C5687B603D3DD50)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x783A59456380EF449966aEe3bfb7d2e916d2770B)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x922597A6c219d65A3b96e647644A0412056611b3)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xF855e31B8C51097B0DFbf2147239CB7c471A8431)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

Generated with discovered.json: 0x758f2fb5d65c6c1cd3c5a5063b28bd05a9d88017

# Diff at Fri, 04 Jul 2025 12:18:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22437465
- current block number: 22437465

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437465 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
+        "eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
+        "eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
+        "eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
    }
```

```diff
    EOA  (0x32AD06477129F4470294Fbaf11C0FC682d92E4A3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.0.from:
-        "ethereum:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.1.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.1.from:
-        "ethereum:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "eth:0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      receivedPermissions.2.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.2.from:
-        "ethereum:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
+        "eth:0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      receivedPermissions.3.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.3.from:
-        "ethereum:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
+        "eth:0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      receivedPermissions.4.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.4.from:
-        "ethereum:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "eth:0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.5.from:
-        "ethereum:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.6.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.6.from:
-        "ethereum:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "eth:0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      receivedPermissions.7.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.7.from:
-        "ethereum:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      receivedPermissions.8.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.8.from:
-        "ethereum:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "eth:0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      receivedPermissions.9.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.9.from:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.10.via.1.address:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.10.from:
-        "ethereum:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
+        "eth:0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "eth:0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "eth:0x123C1E324BC742295B4278B41C4E33831C77655C"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "eth:0x6fa8b24c85409A4fcb541c9964766862aA007f39"
    }
```

```diff
    EOA  (0xff309E0c74874a3efeAAff630A818fd9c6DE4f25) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "eth:0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
    }
```

Generated with discovered.json: 0x1f820f9dbfbd6928dee642c19ed56835cad6c751

# Diff at Wed, 18 Jun 2025 12:22:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22437465
- current block number: 22437465

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437465 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xa192d97fd6f7e0584183e569afb1de6bf1740da1

# Diff at Tue, 27 May 2025 08:26:14 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 22437465
- current block number: 22437465

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437465 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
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

Generated with discovered.json: 0xd27cd854f3d8f118bcfd6b5be375b9d586024552

# Diff at Fri, 23 May 2025 09:40:52 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22437465
- current block number: 22437465

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437465 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C) {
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
    EOA  (0x32AD06477129F4470294Fbaf11C0FC682d92E4A3) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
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
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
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
    EOA  (0xff309E0c74874a3efeAAff630A818fd9c6DE4f25) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

Generated with discovered.json: 0x7b1bde5949057bc148545006c8130e40df75b21f

# Diff at Thu, 08 May 2025 07:53:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22423709
- current block number: 22437465

## Description

Standard Orbit upgrade with minor changes.

## Watched changes

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x99872d99b7163c705118e0a168f99728c3c7089581779077707271cdaad30be3"
+        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
      sourceHashes.0:
-        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
+        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
      values.$implementation:
-        "0x1162084C3C6575121146582Db5BE43189e8CEe6b"
+        "0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"
      values.$pastUpgrades.1:
+        ["2025-05-06T18:27:47.000Z","0xdcb4c91abeec5d155255da0fec84a4fd4e9ff79430a98bc418f9ee88daf0e89c",["0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.0x1162084C3C6575121146582Db5BE43189e8CEe6b:
-        "Inbox"
      implementationNames.0x23b7734232dA19D2Cf73010a25C8Ffc4eBfc2f5f:
+        "Inbox"
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.0:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
      values.$implementation:
-        "0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"
+        "0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8"
      values.$pastUpgrades.1:
+        ["2024-06-05T23:28:59.000Z","0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7",["0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"]]
      values.$pastUpgrades.0.2:
-        "2024-06-05T23:28:59.000Z"
+        "0xdcb4c91abeec5d155255da0fec84a4fd4e9ff79430a98bc418f9ee88daf0e89c"
      values.$pastUpgrades.0.1:
-        ["0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"]
+        "2025-05-06T18:27:47.000Z"
      values.$pastUpgrades.0.0:
-        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
+        ["0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8"]
      values.$upgradeCount:
-        1
+        2
      values.reader4844:
-        "0x7Deda2425eC2d4EA0DF689A78de2fBF002075576"
+        "0x7d46570d3Cd9D8F5e01bad3144141a031a94d7B8"
      implementationNames.0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5:
-        "SequencerInbox"
      implementationNames.0x4642231E4B36e7468EFa3754AEe8e9fdF9Ad86f8:
+        "SequencerInbox"
    }
```

## Source code changes

```diff
.../{.flat@22423709 => .flat}/Inbox/Inbox.sol      | 52 +++++++++++++++++-----
 .../SequencerInbox/SequencerInbox.sol              | 24 +++++++---
 2 files changed, 59 insertions(+), 17 deletions(-)
```

Generated with discovered.json: 0xf36f83330c3e246bd23fb6978477695eef9fdefe

# Diff at Tue, 06 May 2025 09:16:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@797a9ec756b28fc8b608c3143fbee4e577108cbc block: 21465135
- current block number: 22423709

## Description

Upgrade ArbOS v20 --> v32 (standard contracts/config). No fastconfirmer.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x17e7F68ce50A77e55C7834ddF31AEf86403B8010)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.0:
-        "0x58a6261c83c2766f749641902ad6fdb695ea189d2747f073b57a8f35b9a547e5"
+        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
      values.$implementation:
-        "0x1D901DD7A5eFE421C3C437B147040E5AF22E6A43"
+        "0x7A78D32F35790f6CaEd435682316C9B4CBB92821"
      values.$pastUpgrades.1:
+        ["2025-05-05T17:27:47.000Z","0xefd2885eb865f28ba55d5fc8e63a09b27dd6682fa0aff5cec76b61eb532a3173",["0x7A78D32F35790f6CaEd435682316C9B4CBB92821"]]
      values.$upgradeCount:
-        1
+        2
      values.osp:
-        "0x57EA090Ac0554d174AE0e2855B460e84A1A7C221"
+        "0x922597A6c219d65A3b96e647644A0412056611b3"
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      receivedPermissions.3.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.3.via.1:
+        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}
      receivedPermissions.3.via.0.address:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.2.from:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      receivedPermissions.1.from:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.0.via.1:
-        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}
      receivedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0x57EA090Ac0554d174AE0e2855B460e84A1A7C221)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      template:
-        "orbitstack/RollupProxy"
+        "orbitstack/RollupProxy_fastConfirm"
      sourceHashes.1:
-        "0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"
+        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
      sourceHashes.0:
-        "0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e"
+        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
      values.$implementation.1:
-        "0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A"
+        "0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B"
      values.$implementation.0:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1"
      values.$pastUpgrades.1:
+        ["2024-06-05T23:28:59.000Z","0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7",["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]]
      values.$pastUpgrades.0.2:
-        "2024-06-05T23:28:59.000Z"
+        "2025-05-05T17:27:47.000Z"
      values.$pastUpgrades.0.1:
-        ["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
+        "0xefd2885eb865f28ba55d5fc8e63a09b27dd6682fa0aff5cec76b61eb532a3173"
      values.$pastUpgrades.0.0:
-        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
+        ["0x6b07b9841A4496bF029cAd97C50b0A106Fd1C2a1","0x33701B6739DdFD9bE63202Fc13f37DFA67Ec1C6B"]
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
    contract OneStepProver0 (0x72B166070781a552D7b95a907eF59ca05d3D5a62)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0x8b73Ef238ADaB31EBC7c05423d243c345241a22f)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0x90eC62De2EB7C7512a22bD2D55926AD6bA609F38)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "act"
      directlyReceivedPermissions.1.from:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "0x123C1E324BC742295B4278B41C4E33831C77655C"
      directlyReceivedPermissions.1.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      directlyReceivedPermissions.0.permission:
-        "act"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x188299D522A701bDDA1B4c1d6C5687B603D3DD50)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x783A59456380EF449966aEe3bfb7d2e916d2770B)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x922597A6c219d65A3b96e647644A0412056611b3)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x93F64468FF52Ba8b92ca574284E960EE8E4ecD76)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xF855e31B8C51097B0DFbf2147239CB7c471A8431)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../ChallengeManager/ChallengeManager.sol          | 404 ++++++----
 .../OneStepProofEntry.sol                          | 485 +++++++++--
 .../{.flat@21465135 => .flat}/OneStepProver0.sol   | 765 +++++++++++++-----
 .../OneStepProverHostIo.sol                        | 892 +++++++++++++++++----
 .../OneStepProverMath.sol                          |  65 +-
 .../OneStepProverMemory.sol                        | 315 ++++++--
 .../RollupProxy/RollupAdminLogic.1.sol             | 370 ++++++---
 .../RollupProxy/RollupUserLogic.2.sol              | 415 ++++++----
 8 files changed, 2766 insertions(+), 945 deletions(-)
```

Generated with discovered.json: 0xc6963cd0843f4c8b4eb254a3d01e8e400bb17844

# Diff at Fri, 02 May 2025 17:23:14 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 21465135
- current block number: 21465135

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x2fe6d22d83d4e3cfb61ac81843c4a698027dc142

# Diff at Tue, 29 Apr 2025 08:18:58 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21465135
- current block number: 21465135

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"interact","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"validate","to":"0x32AD06477129F4470294Fbaf11C0FC682d92E4A3","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"sequence","to":"0xff309E0c74874a3efeAAff630A818fd9c6DE4f25","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

```diff
    contract GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
    }
```

Generated with discovered.json: 0xce7464c0b69bddaca68f1ca460f4a4e8aa27b67e

# Diff at Thu, 06 Mar 2025 09:38:56 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 21465135
- current block number: 21465135

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1","0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0x7651e5a0475d34ff2ee5700b1d9e1c2eb0f1fa4d

# Diff at Tue, 04 Mar 2025 10:38:51 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21465135
- current block number: 21465135

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        20028914
    }
```

```diff
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C) {
    +++ description: None
      sinceBlock:
+        20028914
    }
```

```diff
    contract OneStepProverHostIo (0x17e7F68ce50A77e55C7834ddF31AEf86403B8010) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        19432744
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        20028914
    }
```

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      sinceBlock:
+        18736154
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      sinceBlock:
+        20036681
    }
```

```diff
    contract ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sinceBlock:
+        20028916
    }
```

```diff
    contract OneStepProofEntry (0x57EA090Ac0554d174AE0e2855B460e84A1A7C221) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        19432745
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        20028914
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        20028914
    }
```

```diff
    contract OneStepProver0 (0x72B166070781a552D7b95a907eF59ca05d3D5a62) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        19432741
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        20028914
    }
```

```diff
    contract OneStepProverMemory (0x8b73Ef238ADaB31EBC7c05423d243c345241a22f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        19432742
    }
```

```diff
    contract OneStepProverMath (0x90eC62De2EB7C7512a22bD2D55926AD6bA609F38) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        19432743
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sinceBlock:
+        20028914
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        20028914
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        20028914
    }
```

```diff
    contract GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sinceBlock:
+        20028916
    }
```

Generated with discovered.json: 0x9b97c03827de8ddcabd05478e0aea2618e16c848

# Diff at Thu, 27 Feb 2025 11:45:12 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21465135
- current block number: 21465135

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      name:
-        "L1ERC20Gateway"
+        "ERC20Gateway"
      displayName:
-        "ERC20Gateway"
    }
```

```diff
    contract GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      name:
-        "L1GatewayRouter"
+        "GatewayRouter"
      displayName:
-        "GatewayRouter"
    }
```

Generated with discovered.json: 0x91b78c17d717392f16fb81091d298a056775a922

# Diff at Fri, 21 Feb 2025 14:04:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21465135
- current block number: 21465135

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

Generated with discovered.json: 0x086737256a3c543221ff2d98989115e9c33cea75

# Diff at Thu, 20 Feb 2025 12:20:52 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2b8072d8f4ddd728fac7a5e6cf8717962af378f block: 21465135
- current block number: 21465135

## Description

Config related: Bold templates added

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0x8d786771598541f7e9b6f3076895712983866dbd

# Diff at Tue, 04 Feb 2025 12:30:45 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21465135
- current block number: 21465135

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xe4a3433ee5790a3f78bc672c9613264276147bc4

# Diff at Mon, 20 Jan 2025 11:09:13 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21465135
- current block number: 21465135

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

```diff
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C) {
    +++ description: None
      directlyReceivedPermissions.8.target:
-        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      directlyReceivedPermissions.8.from:
+        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      directlyReceivedPermissions.7.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      directlyReceivedPermissions.7.from:
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      directlyReceivedPermissions.6.target:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      directlyReceivedPermissions.6.from:
+        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      directlyReceivedPermissions.5.target:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      directlyReceivedPermissions.5.from:
+        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      directlyReceivedPermissions.4.target:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      directlyReceivedPermissions.4.from:
+        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      directlyReceivedPermissions.3.target:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      directlyReceivedPermissions.3.from:
+        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      directlyReceivedPermissions.2.target:
-        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      directlyReceivedPermissions.2.from:
+        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      directlyReceivedPermissions.1.target:
-        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      directlyReceivedPermissions.1.from:
+        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      directlyReceivedPermissions.0.target:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      directlyReceivedPermissions.0.from:
+        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions.10.target:
-        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      receivedPermissions.10.from:
+        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
      receivedPermissions.9.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.9.from:
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.8.target:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      receivedPermissions.8.from:
+        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      receivedPermissions.7.target:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      receivedPermissions.7.from:
+        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      receivedPermissions.6.target:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      receivedPermissions.6.from:
+        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      receivedPermissions.5.target:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.5.from:
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.4.target:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      receivedPermissions.4.from:
+        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      receivedPermissions.3.target:
-        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      receivedPermissions.3.from:
+        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      receivedPermissions.2.target:
-        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      receivedPermissions.2.from:
+        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      receivedPermissions.1.target:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      receivedPermissions.1.from:
+        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      receivedPermissions.0.target:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.0.from:
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      directlyReceivedPermissions.0.from:
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
      issuedPermissions.2.to:
+        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
      issuedPermissions.2.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.1.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.target:
-        "0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
      issuedPermissions.0.to:
+        "0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
      issuedPermissions.0.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      directlyReceivedPermissions.2.target:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.2.from:
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.1.target:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.1.from:
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      directlyReceivedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
      directlyReceivedPermissions.0.from:
+        "0x123C1E324BC742295B4278B41C4E33831C77655C"
    }
```

```diff
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions.0.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
    }
```

Generated with discovered.json: 0x7ad67885b326ac9f6163bda5d1d64f6d78493e3e

# Diff at Wed, 08 Jan 2025 10:44:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@20bf0eaa1dce373e2c004314fef59d2d1bdf5502 block: 21465135
- current block number: 21465135

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465135 (main branch discovery), not current.

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
+        "Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0xfb5ec7e4841c0e9b2cc72edbbd3b45d1f3a5eab1

# Diff at Mon, 23 Dec 2024 12:18:56 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 21292097
- current block number: 21465135

## Description

Config related: Celestia-Nitro wmroot added.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21292097 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287:
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x6bae4aab0fd04073bc6f6e9e1e613a366b3bbaec

# Diff at Fri, 06 Dec 2024 08:09:25 GMT:

- chain: ethereum
- author: Piotr Szlachciak (<szlachciak.piotr@gmail.com>)
- comparing to: main@f9ded76f7930b0c86788e4c4595d553b165b87d1 block: 21292097
- current block number: 21292097

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21292097 (main branch discovery), not current.

```diff
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF) {
    +++ description: This contract implements view only utilities for validators.
      template:
+        "orbitstack/ValidatorUtils"
      description:
+        "This contract implements view only utilities for validators."
    }
```

Generated with discovered.json: 0xd5060eddd4a8ea1e2f91ce5e55da27357e2c48af

# Diff at Fri, 29 Nov 2024 11:28:36 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9776abb8b1f960f6f1ec6ec27558b5eff7eb5b87 block: 21292097
- current block number: 21292097

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21292097 (main branch discovery), not current.

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      fieldMeta.minimumAssertionPeriod:
+        {"description":"Minimum time delta between newly created nodes (stateUpdates). This is checked on `stakeOnNewNode()`. Format is number of ETHEREUM blocks, even for L3s. "}
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0xb4c6543a3afefe90d395a5aed1b62c6bd9a9cb87

# Diff at Fri, 15 Nov 2024 08:18:08 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a00c2a67d12a174a45864b549412045028598606 block: 21092323
- current block number: 21092323

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21092323 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      template:
+        "orbitstack/RollupEventInbox"
      description:
+        "Helper contract sending configuration data over the bridge during the systems initialization."
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
-        {"permission":"upgrade","target":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","delay":0}]}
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
-        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.0:
+        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      template:
+        "orbitstack/Inbox"
      description:
+        "Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds."
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.maxTimeVariation.description:
-        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after the `delayBlocks` window (Sequencer-only) has passed."
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      description:
-        "Central contract defining the access control for upgrading the system contract implementations."
+        "Central contract defining the access control permissions for upgrading the system contract implementations."
    }
```

```diff
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      template:
+        "orbitstack/GatewayRouter"
      displayName:
+        "GatewayRouter"
      description:
+        "This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging."
    }
```

Generated with discovered.json: 0x71025f01e4c383d230c5fae81e7fcb4d1cf17314

# Diff at Mon, 04 Nov 2024 07:52:51 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@950c85bf556f084c302d2b03100375cf3c7ed376 block: 21092323
- current block number: 21092323

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21092323 (main branch discovery), not current.

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","target":"0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]}
      receivedPermissions.9.target:
-        "0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.8.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
      receivedPermissions.7.target:
-        "0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"
+        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
      receivedPermissions.6.target:
-        "0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"
+        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
      receivedPermissions.5.target:
-        "0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.5.via.1:
-        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}
      receivedPermissions.5.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.4.target:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
      receivedPermissions.4.via.1:
+        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}
      receivedPermissions.4.via.0.address:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x123C1E324BC742295B4278B41C4E33831C77655C"
      receivedPermissions.3.target:
-        "0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"
+        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
      receivedPermissions.2.target:
-        "0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"
+        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
      receivedPermissions.1.target:
-        "0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"
+        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      receivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.0.target:
-        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
+        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
      receivedPermissions.0.via.1:
-        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}
      receivedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions.0.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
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
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","delay":0}]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "propose"
      issuedPermissions.2.target:
-        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
+        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
      issuedPermissions.2.via.0:
-        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","delay":0}
      issuedPermissions.1.permission:
-        "propose"
+        "configure"
      issuedPermissions.1.target:
-        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.1.via.0:
+        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
+++ description: Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed.
      values.maxTimeVariation:
-        [17280,48,86400,3600]
+        {"delayBlocks":17280,"futureBlocks":48,"delaySeconds":86400,"futureSeconds":3600}
      values.postsBlobs:
+        false
      fieldMeta.maxTimeVariation.description:
-        "Struct: delayBlocks, futureBlocks, delaySeconds, futureSeconds. onlyRollupOwner settable. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","target":"0x6fa8b24c85409A4fcb541c9964766862aA007f39"}
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      directlyReceivedPermissions.1.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0xcfc7df214e60980531b8c905d428d75fb426b21a

# Diff at Fri, 01 Nov 2024 10:53:17 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21041821
- current block number: 21092323

## Description

Discovery refresh to apply template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041821 (main branch discovery), not current.

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      template:
+        "orbitstack/Bridge"
      description:
+        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      template:
+        "orbitstack/Outbox"
      description:
+        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1."
    }
```

Generated with discovered.json: 0x464d01a064eb5d0b56a3f2535fec015193f39308

# Diff at Tue, 29 Oct 2024 13:03:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 21041821
- current block number: 21041821

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041821 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.confirmPeriodBlocks.description:
-        "Challenge period. (Number of blocks until a node is confirmed)."
+        "Challenge period. (Number of ETHEREUM blocks until a node is confirmed, even for L3s)."
    }
```

Generated with discovered.json: 0xfbc923157283cedfa6cf697e0f851d4e9e5fa8c4

# Diff at Tue, 29 Oct 2024 08:00:07 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd2750779d294ea31d352eac7a7f2e0e655f6440 block: 21041821
- current block number: 21041821

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041821 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0x6fa8b24c85409A4fcb541c9964766862aA007f39","via":[{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]},{"permission":"upgrade","target":"0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"},{"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"}]
    }
```

```diff
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.2.via.0:
+        {"address":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","delay":0}
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.1.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0x6fa8b24c85409A4fcb541c9964766862aA007f39"},{"permission":"upgrade","target":"0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]},{"permission":"upgrade","target":"0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","target":"0x6fa8b24c85409A4fcb541c9964766862aA007f39"}
    }
```

```diff
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"
      issuedPermissions.0.via.1:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
    }
```

Generated with discovered.json: 0xe6b57eac191061745308953dfb0ddad5ef4db053

# Diff at Mon, 28 Oct 2024 14:02:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@846d03afee15838cf7b18315c02ebdb6a2071f6c block: 21041821
- current block number: 21041821

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041821 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      values.executors:
+        ["0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27"]
    }
```

Generated with discovered.json: 0x7c354fa429f1e25edfa1eac091199c855d159e5f

# Diff at Fri, 25 Oct 2024 09:46:15 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e7501f424c0cea9b5438386ee76e509448999836 block: 20978034
- current block number: 21041821

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20978034 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"},{"permission":"upgrade","target":"0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"},{"permission":"upgrade","target":"0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"},{"permission":"upgrade","target":"0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"},{"permission":"upgrade","target":"0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"},{"permission":"upgrade","target":"0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"},{"permission":"upgrade","target":"0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"},{"permission":"upgrade","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"permission":"upgrade","target":"0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"},{"permission":"upgrade","target":"0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3"},{"permission":"upgrade","target":"0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D"},{"permission":"upgrade","target":"0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c"},{"permission":"upgrade","target":"0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1"},{"permission":"upgrade","target":"0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6"},{"permission":"upgrade","target":"0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b"},{"permission":"upgrade","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"},{"permission":"upgrade","target":"0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49"}]
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.1.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x6fa8b24c85409A4fcb541c9964766862aA007f39"}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3","via":[{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]}
      receivedPermissions.0.target:
-        "0x6fa8b24c85409A4fcb541c9964766862aA007f39"
+        "0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b"
      receivedPermissions.0.via:
+        [{"address":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x123C1E324BC742295B4278B41C4E33831C77655C"}]
    }
```

```diff
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
      issuedPermissions.0.via.0:
+        {"address":"0x123C1E324BC742295B4278B41C4E33831C77655C","delay":0}
    }
```

Generated with discovered.json: 0x7ad7b73adf62efe2a689688e95627fa697620665

# Diff at Wed, 23 Oct 2024 14:35:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9cc37d16a5f0b172bb41f98d8a970963e5ca4afb block: 20978034
- current block number: 20978034

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20978034 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (0x17e7F68ce50A77e55C7834ddF31AEf86403B8010) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverHostIo"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      template:
+        "orbitstack/ChallengeManager"
      description:
+        "Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor."
    }
```

```diff
-   Status: DELETED
    contract  (0x27C7Bfd2cC11429e9b80c443b42FDBe4754F6c91)
    +++ description: None
```

```diff
    contract OneStepProofEntry (0x57EA090Ac0554d174AE0e2855B460e84A1A7C221) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProofEntry"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      description:
-        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
+        "Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators)."
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4","via":[]}
      issuedPermissions.1.permission:
-        "validate"
+        "propose"
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4"
+        "0x32AD06477129F4470294Fbaf11C0FC682d92E4A3"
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
    contract OneStepProver0 (0x72B166070781a552D7b95a907eF59ca05d3D5a62) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProver0"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
-   Status: DELETED
    contract  (0x7Deda2425eC2d4EA0DF689A78de2fBF002075576)
    +++ description: None
```

```diff
    contract OneStepProverMemory (0x8b73Ef238ADaB31EBC7c05423d243c345241a22f) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMemory"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProverMath (0x90eC62De2EB7C7512a22bD2D55926AD6bA609F38) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMath"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
-   Status: DELETED
    contract ValidatorWalletCreator (0x9CAd81628aB7D8e239F1A5B497313341578c5F71)
    +++ description: None
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      description:
-        "State batches / commitments get posted here."
+        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      template:
+        "orbitstack/UpgradeExecutor"
      description:
+        "Central contract defining the access control for upgrading the system contract implementations."
    }
```

Generated with discovered.json: 0x73484f151cda51a5594d004e178a69a21c972c87

# Diff at Mon, 21 Oct 2024 12:42:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20978034
- current block number: 20978034

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20978034 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      descriptions:
-        ["Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."]
      description:
+        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: State batches / commitments get posted here.
      descriptions:
-        ["State batches / commitments get posted here."]
      description:
+        "State batches / commitments get posted here."
    }
```

Generated with discovered.json: 0xde6c1c418e4bb201a4227a9ce0cd92542eec2c0f

# Diff at Mon, 21 Oct 2024 11:03:55 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20978034
- current block number: 20978034

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20978034 (main branch discovery), not current.

```diff
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"]
      values.$pastUpgrades.0.1:
-        ["0x13BE515E44Eefaf3eBEFAD684F1FBB574Ac0A494"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x1D901DD7A5eFE421C3C437B147040E5AF22E6A43"]
      values.$pastUpgrades.0.1:
-        ["0x1D901DD7A5eFE421C3C437B147040E5AF22E6A43"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02"]
      values.$pastUpgrades.0.1:
-        ["0xf43bce5D32742FFC862eA182b0b5544CbDBB0F02"]
+        "0xd7b6177a4e6d17be7a14c12889419d2036c4b7142a0d5c0af2171b3dc32d0e79"
    }
```

```diff
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"]
      values.$pastUpgrades.0.1:
-        ["0x1c6ACCd9d66f3B993928E7439c9A2d67b94a445F"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades.0.2:
+        ["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
      values.$pastUpgrades.0.1:
-        ["0x0aE4dD666748bF0F6dB5c149Eab1D8aD27820A6A","0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x1162084C3C6575121146582Db5BE43189e8CEe6b"]
      values.$pastUpgrades.0.1:
-        ["0x1162084C3C6575121146582Db5BE43189e8CEe6b"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: State batches / commitments get posted here.
      values.$pastUpgrades.0.2:
+        ["0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"]
      values.$pastUpgrades.0.1:
-        ["0x958985cf2c54f99ba4a599221A8090C1F9Cee9A5"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"]
      values.$pastUpgrades.0.1:
-        ["0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x6c21303F5986180B1394d2C89f3e883890E2867b"]
      values.$pastUpgrades.0.1:
-        ["0x6c21303F5986180B1394d2C89f3e883890E2867b"]
+        "0x2354475e39b5213a11adcb6975753f0f2ccdf077de37b09e59216b55a2c1fda7"
    }
```

```diff
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D"]
      values.$pastUpgrades.0.1:
-        ["0x6525137BfF366fbc0A89E3e5A4d244B5A0090a6D"]
+        "0xd7b6177a4e6d17be7a14c12889419d2036c4b7142a0d5c0af2171b3dc32d0e79"
    }
```

Generated with discovered.json: 0x4b549bcf8a5f614c62b674f27a1457df6be631f1

# Diff at Thu, 17 Oct 2024 07:37:34 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@af2175400fb2c7ba9b7bb17a24e2dd044854ff56 block: 20978034
- current block number: 20978034

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20978034 (main branch discovery), not current.

```diff
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions.1:
+        {"permission":"validate","target":"0x32AD06477129F4470294Fbaf11C0FC682d92E4A3","via":[]}
    }
```

```diff
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6) {
    +++ description: State batches / commitments get posted here.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x123C1E324BC742295B4278B41C4E33831C77655C","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.0.target:
-        "0x123C1E324BC742295B4278B41C4E33831C77655C"
+        "0xff309E0c74874a3efeAAff630A818fd9c6DE4f25"
    }
```

Generated with discovered.json: 0x3ae97e6a18d9914764bc738786a89e8a01a0a902

# Diff at Wed, 16 Oct 2024 12:11:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 20978034

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract RollupEventInbox (0x01c1Be00BA202332a1A9244D2C36f51B8C2aA84b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x123C1E324BC742295B4278B41C4E33831C77655C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x17e7F68ce50A77e55C7834ddF31AEf86403B8010)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x19a6Ffc45dDe55D93c99114ddC3b277025e5fDf3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0x27C7Bfd2cC11429e9b80c443b42FDBe4754F6c91)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AlienXMultisig (0x32f6CAE58A89aA7c91D736Bb1100E377C570bb27)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Gateway (0x5625d2a46fc582b3e6dE5288D9C5690B20EBdb8D)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x57EA090Ac0554d174AE0e2855B460e84A1A7C221)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (0x69aB55146Bc52A0b31F74dBDc527b8B7e9c7C27c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupProxy (0x6fa8b24c85409A4fcb541c9964766862aA007f39)
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x72B166070781a552D7b95a907eF59ca05d3D5a62)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Inbox (0x7b0159484f5cb4F3D4bb496A2eD7A01F409e70D1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0x7Deda2425eC2d4EA0DF689A78de2fBF002075576)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x8b73Ef238ADaB31EBC7c05423d243c345241a22f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x90eC62De2EB7C7512a22bD2D55926AD6bA609F38)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorWalletCreator (0x9CAd81628aB7D8e239F1A5B497313341578c5F71)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xb7d188eb30e7984f93Bec34Ee8b45A148bd594C6)
    +++ description: State batches / commitments get posted here.
```

```diff
+   Status: CREATED
    contract Outbox (0xCA2AA2AA53C2225849Cc711FD472E4D2bFcD634b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0xD4972734Ed659c03ca3e476e06Fc6f016397dfD4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1GatewayRouter (0xeA685ba6f0C3ec5e7891C17CfFBD009EbAdC9E49)
    +++ description: None
```

