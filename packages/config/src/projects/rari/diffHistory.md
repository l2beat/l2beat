Generated with discovered.json: 0x6b05dcfef68447996169590b97455aafd7cf0fbe

# Diff at Fri, 04 Dec 2026 11:27:54 GMT:

- id: d8ac6131
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1782746888
- current timestamp: 1782746888

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract Bridge (arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      unknownControl:
+        {"unaccountedFields":["allowedDelayedInboxList","allowedOutboxList","inboxHistory","outboxHistory","rollup","sequencerInbox"]}
    }
```

```diff
    contract GatewayRouter (arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","defaultGateway","inbox","owner"]}
    }
```

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      unknownControl:
+        {"unaccountedFields":["bridge","challengeManager","inbox","loserStakeEscrow","outbox","rollupEventInbox","sequencerInbox","validatorUtils","validatorWalletCreator"]}
    }
```

```diff
    contract Inbox (arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      unknownControl:
+        {"unaccountedFields":["bridge","sequencerInbox"]}
    }
```

```diff
    contract RollupEventInbox (arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract ERC20Gateway (arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","inbox","l2BeaconProxyFactory","router"]}
    }
```

```diff
    contract CustomGateway (arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324) [orbitstack/CustomGateway] {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","inbox","owner","router"]}
    }
```

```diff
    contract Outbox (arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract SequencerInbox (arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3) [orbitstack/SequencerInbox_Celestia_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      unknownControl:
+        {"unaccountedFields":["BLOBSTREAM","bridge","espressoTEEVerifier","rollup"]}
    }
```

```diff
    contract ArbitrumBlobstream (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) [succinct/SP1Blobstream] {
    +++ description: The Blobstream DA bridge. This contract is used to bridge data commitments between Celestia and the destination chain. It specifies relayers that commit block ranges, but due to the lack of emitted events, there may be more relayers than are presented here.
      unknownControl:
+        {"unaccountedFields":["verifier"]}
    }
```

```diff
    contract ChallengeManager (arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      unknownControl:
+        {"unaccountedFields":["bridge","osp","resultReceiver","sequencerInbox"]}
    }
```

Generated with discovered.json: 0x81d9074ed6283cf448d2af8b810058939d218090

# Diff at Fri, 16 Oct 2026 09:37:49 GMT:

- id: 90fd2ae5
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1782746888
- current timestamp: 1782746888

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x003e70B041abb993006C03E56c8515622a02928C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) [orbitstack/UpgradeExecutor] {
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
    contract Bridge (arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) [orbitstack/Bridge] {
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
    contract GatewayRouter (arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97) [orbitstack/GatewayRouter] {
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
    contract Inbox (arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupEventInbox (arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Outbox (arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xce47492ed110eb5864dbfe11f9c2d6276136e66b

# Diff at Tue, 13 Oct 2026 07:13:59 GMT:

- id: 4b3b29a4
- author: torztomasz (<tomasz.torz@l2beat.com>)
- comparing to: main@cbcd0741ccee2bf199600c1599188b5fc95b8508 block: 1782746888
- current timestamp: 1782746888

## Description

Blobstream contracts are now discovered here instead of referenced from the blobstream project, which was removed with the rest of the alt-DA projects.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    contract ArbitrumBlobstream (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) [succinct/SP1Blobstream] {
    +++ description: The Blobstream DA bridge. This contract is used to bridge data commitments between Celestia and the destination chain. It specifies relayers that commit block ranges, but due to the lack of emitted events, there may be more relayers than are presented here.
      type:
-        "Reference"
+        "Contract"
      targetType:
-        "Contract"
      targetProject:
-        "blobstream"
      template:
+        "succinct/SP1Blobstream"
      sourceHashes:
+        ["0xe38a79e097149d54c3a08cd674ba5ffe929d1e8fc3c0c6c436ab5df7efcb1858","0x34cb26aa383177d58a2f4f1984ad3fbcd3fdb946a53633f98bdd79a2300de340"]
      proxyType:
+        "EIP1967 proxy"
      description:
+        "The Blobstream DA bridge. This contract is used to bridge data commitments between Celestia and the destination chain. It specifies relayers that commit block ranges, but due to the lack of emitted events, there may be more relayers than are presented here."
      deployerAddress:
+        "arb1:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
+        1710651080
      sinceBlock:
+        191198934
      values:
+        {"$admin":["arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997"],"$implementation":"arb1:0x46EbfC399d3913BB9b99E73675722417F9c5d416","$pastUpgrades":[["2024-03-17T04:51:20.000Z","0x58059198a17ae1d8dd73b4d0f0ce7169f4e55d901a8fea59b4ef12d005a41f0a",["arb1:0x7C3A9b466FF5c02582fa32d4aD1b2Cb431fB7c9b"]],["2024-03-18T01:19:36.000Z","0xf45e346ddbedef1ea3f828954c979adcb205b4b1c0ca72e49e7e2ef5b1c43192",["arb1:0xfb19439fBa9f16aA720be6bE0e53465a9733C964"]],["2024-08-26T18:53:22.000Z","0x746e21628ccec4d5b4da96595f852a6398defcc360cb9f13aa2d84ebe4e7403f",["arb1:0x47fd660D5252Bd6F9D2c71507E46aa1d6e957c23"]],["2024-12-02T19:09:05.000Z","0x07dbff15e24a8c124a927a2881cb4d471ace180488a56a56b43b47d1da68a130",["arb1:0x46EbfC399d3913BB9b99E73675722417F9c5d416"]]],"$upgradeCount":4,"accessControl":{"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997"]},"TIMELOCK_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997"]},"GUARDIAN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997"]}},"blobstreamProgramVkey":"0x00b451fcd696cd0a4025e30bfed96343b1767ac6523a360fee1183f9e2e20745","checkRelayer":true,"DATA_COMMITMENT_MAX":10000,"DEFAULT_ADMIN_ROLE":"0x0000000000000000000000000000000000000000000000000000000000000000","frozen":false,"GUARDIAN_ROLE":"0x55435dd261a4b9b3364963f7738a7a662ad9c84396d64be3365284bb7f0a5041","guardians":["arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997"],"headerRangeFunctionId_deprecated":"0x949dc389c82c63394889813be437513ebc5d06f43bbc9c1e2eb4b791faade1a0","isRelayer1Approved":false,"isRelayer2Approved":true,"isRelayer3Approved":true,"latestBlock":11740800,"nextHeaderFunctionId_depcrecated":"0x044611c8d01cf88e09811f3270a654e7faf319e96b38f3dd7f9d218c8bb4d0ef","relayers":["arb1:0x3243552F3BcbcE720Db6f5ad0C1B7cd15458392D","arb1:0x9c0B0dBBAe8a976CEeA8C2A96F6D00c53839afDC"],"state_proofNonce":19228,"TIMELOCK_ROLE":"0xf66846415d2bf9eabda9e84793ff9c0ea96d87f50fc41e66aa16469c6a442f05","verifier":"arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e","VERSION":"1.1.0"}
    }
```

```diff
+   Status: CREATED
    external contract SP1VerifierGatewayArb (arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlobstreamMultisig (arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997) [GnosisSafe]
    +++ description: None
```

Generated with discovered.json: 0x6839cfa452d8967fbf4080bbfb8557a9eed8c17e

# Diff at Wed, 23 Sep 2026 05:48:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1782746888
- current timestamp: 1782746888

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x003e70B041abb993006C03E56c8515622a02928C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x3bf3dd8d3932bf3eef716e9dc9db43cea555103b

# Diff at Mon, 21 Sep 2026 11:13:15 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1782746888
- current timestamp: 1782746888

## Description

ossification re-review: pause-role holders are identity, not mechanism (HIGH -> MEDIUM)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x003e70B041abb993006C03E56c8515622a02928C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Bridge (arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract GatewayRouter (arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

```diff
    contract Inbox (arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract RollupEventInbox (arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Outbox (arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x3dbb4626848d6c6e4a9960914954b95f9a854c12

# Diff at Fri, 18 Sep 2026 10:24:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1782746888
- current timestamp: 1782746888

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x003e70B041abb993006C03E56c8515622a02928C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract OneStepProverMath (arb1:0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Bridge (arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract GatewayRouter (arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProofEntry (arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) [orbitstack/RollupProxy_fastConfirm] {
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
    contract Inbox (arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3) [orbitstack/OneStepProverHostIo_Celestia] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      critical:
+        true
    }
```

```diff
    contract RollupEventInbox (arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract ERC20Gateway (arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract Outbox (arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract SequencerInbox (arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3) [orbitstack/SequencerInbox_Celestia_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      fieldMeta.batchPosters:
+        {"severity":"LOW"}
      fieldMeta.dacKeyset:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ChallengeManager (arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

Generated with discovered.json: 0x2fc63c641959e71d9cd41eb59ce7ddb8b86e72d0

# Diff at Mon, 07 Sep 2026 08:37:57 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1782746888
- current timestamp: 1782746888

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
    external contract (arb1:0x3243552F3BcbcE720Db6f5ad0C1B7cd15458392D) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794","description":"it is a 'Relayer' and can call commitHeaderRange() to commit block ranges. Since adding and removing Relayers emits no events, there can be more relayers than are presented here.","role":".relayers"}]
    }
```

```diff
    external contract (arb1:0x738a9b55304f9fcF776B3BA285e50c0f9eF77997) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794","description":"can freeze the bridge contract and update the list of authorized relayers.","role":".guardians"},{"permission":"upgrade","from":"arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794","role":"admin"}]
    }
```

```diff
    external contract (arb1:0x9c0B0dBBAe8a976CEeA8C2A96F6D00c53839afDC) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794","description":"it is a 'Relayer' and can call commitHeaderRange() to commit block ranges. Since adding and removing Relayers emits no events, there can be more relayers than are presented here.","role":".relayers"}]
    }
```

```diff
    external contract (arb1:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"arb1:0x3B6041173B80E77f038f3F2C0f9744f04837185e","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}]
    }
```

Generated with discovered.json: 0x8070c8e3b838eca15364abfe2894480109a0f9a6

# Diff at Wed, 29 Jul 2026 11:32:30 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@7ee6102e023331dc2bb11a8e7d9b8b29863dccce block: 1782746888
- current timestamp: 1782746888

## Description

Make blobstream use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746888 (main branch discovery), not current.

```diff
+   Status: CREATED
    reference ArbitrumBlobstream (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794)
    +++ description: None
```

Generated with discovered.json: 0x81ab5aa3fa96d885bb4826ef06af22e04810b97f

# Diff at Mon, 29 Jun 2026 15:30:13 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1779719714
- current timestamp: 1782746888

## Description

Caldera Multisig 1 (shared with blessnet, inevm, molten): member rotated.

## Watched changes

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "arb1:0xEC114946E7213d113c9B9481028271B5E9e09371"
+        "arb1:0xFcB26a1DbFafF84b91f1b7D9026DA63007b88D3c"
    }
```

Generated with discovered.json: 0x41765d20aedab397d97b7e3c41c60a3a3a291c40

# Diff at Tue, 09 Jun 2026 12:43:38 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1779719714
- current timestamp: 1779719714

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779719714 (main branch discovery), not current.

```diff
    EOA  (arb1:0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65) {
    +++ description: None
      receivedPermissions.0.permission:
-        "validate"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xffE86271e68A0365d71B86b101Fc8CA5546E7E77) {
    +++ description: None
      receivedPermissions.1.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x9edcce6ca3c48df81c1d97e5955bedd596d703bf

# Diff at Mon, 25 May 2026 14:36:30 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@6898129972dbc5b1b4f1389afaf9cb3fb7fd3380 block: 1779128593
- current timestamp: 1779719714

## Description

Picked up the new `ArbOS v51.1 wasmModuleRoot` label from the globalConfig type map. Config-only — chain's own wasmModuleRoot is unchanged.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779128593 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x357d120f5200b799294f990868f434379871f590

# Diff at Mon, 18 May 2026 18:24:20 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b70f892b88d1263a724194cd3b4ec927d71a6fd9 block: 1778233014
- current timestamp: 1779128593

## Description

Caldera Multisig 1 signer removed.

## Watched changes

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "arb1:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
      values.multisigThreshold:
-        "3 of 8 (38%)"
+        "3 of 7 (43%)"
    }
```

Generated with discovered.json: 0xb31fc680b52f53681d6176f08eca50e055e48469

# Diff at Fri, 15 May 2026 12:36:20 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1778233014
- current timestamp: 1778233014

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778233014 (main branch discovery), not current.

```diff
    contract OneStepProver0 (arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
+        "0x063a1b3c4451e69f827acd833c42e986c2c617bfaabb13884fb438185b192407"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
+        "0x294155e99018f1d390be420f29ef940f9843f3ce54ed4e515d998653e2ce4293"
    }
```

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.1:
-        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
+        "0x6639f412df425cd0592b0ca4cf5e4ad9d39436f0e7255e83726bb7ac6a9e37b4"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3) [orbitstack/OneStepProverHostIo_Celestia] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      sourceHashes.0:
-        "0xb40c87a8d4d828d61a2e354d168abd445e7a89816a50eeca7cea6bf1ac59dc5c"
+        "0xb07c14d6cbfdaa497cb60d9918ef22146507bf6d56ebd65cdf7bde639ce4549d"
    }
```

```diff
    contract ChallengeManager (arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
+        "0x1eba00857f5477dbcd075b48ce8af9c74d5cb4f93a5e714dd27b3df498737e54"
    }
```

```diff
    contract OneStepProverMemory (arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
+        "0x9e22e05e7953684e6f00507684bb902908d6d4383b2e82ecdce789027bebc33a"
    }
```

Generated with discovered.json: 0xf7324af59c69d0319cc890e8e069c760ec2a63b2

# Diff at Fri, 08 May 2026 09:38:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@870293220bb235daca193a6127d1bc5cc991c38c block: 1771857556
- current timestamp: 1778233014

## Description

Shared SafeL2 (`arb1:0x6Dc61D9E...`) — signer `0x5582a8A4` removed. Threshold unchanged at 2; total signers 4 → 3 (50% → 67%). Same shared multisig change observed on `apechain`, `appchain`, `molten`.

## Watched changes

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "arb1:0x5582a8A4f2B04341697cEA4Cf4289a01814C26e6"
      values.multisigThreshold:
-        "2 of 4 (50%)"
+        "2 of 3 (67%)"
    }
```

Generated with discovered.json: 0x58c658e438b4e3b602787da8f9d97f0d364d2e79

# Diff at Fri, 08 May 2026 07:51:51 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1771857556
- current timestamp: 1771857556

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771857556 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
    }
```

```diff
    contract OneStepProverMath (arb1:0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3de1ddc210fe283d7298c5f06879df577c6a475329a206b1928c74d10db656d5"
+        "0xd38b92884347e76d4ce463bc343cbf508eefb150146ed51cb80c2aee8c565122"
    }
```

```diff
    contract Bridge (arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x9aa08a5801ef32353cbf88ebb6d778d6a9502187dea541e243cec49c41420f32"
+        "0xf63e1584cc578476155d3c913ea0882321d1db26354a29ea193f3e8c6f4b9438"
    }
```

```diff
    contract GatewayRouter (arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x61cc407871b0c56af41887c99354633d150e4586f0a6d237c6efd10966b17bd7"
+        "0x4600f997060ae2ef832240d3416d7837131270d347c85a9227f193804349f0d1"
    }
```

```diff
    contract OneStepProver0 (arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x642d283934aef1189cf62e1bcd34a5081762b33fdd3ec8e823f304f874e48748"
+        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x96f85480073b58d0e985cd6c68956f4a52f5ed8b2ce751b18868e2e830be3678"
+        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
    }
```

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) [orbitstack/RollupProxy_fastConfirm] {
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
    contract Inbox (arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
+        "0x079413b2ba56c63471a9435a6cbf3759e7d14eb942e6ce789b0b893ec3e6f947"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3) [orbitstack/OneStepProverHostIo_Celestia] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      sourceHashes.0:
-        "0xc64fd51c7e519c9d2edb0591f13395e1d8401768093c931e7f5925c1e413ebc0"
+        "0xb40c87a8d4d828d61a2e354d168abd445e7a89816a50eeca7cea6bf1ac59dc5c"
    }
```

```diff
    contract QuoteVerifier (arb1:0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) [espresso/Sequencing/QuoteVerifier] {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      sourceHashes.0:
-        "0x6833c39c55c2ef237e1417eabde0d10d78a37138115915b27f9703a35615a400"
+        "0x98ab603e533778b43723c5e0647f69b39354ececa5995bef20011cca6aeae3cc"
    }
```

```diff
    contract ERC20Gateway (arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x12b277cae4866b3d1f1772fcb7f861dc23247452179f0736c9dbe7012f6c14f6"
+        "0xbcc7c87f75509deb2df1f6e2f6388514c4bdb5807f953974c9687b19d36b2475"
    }
```

```diff
    contract SafeL2 (arb1:0x60BA5fd28Ba522665e282299f12b8e31D7Fe172a) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
+        "0x076f4dffc7979344d7d248e876b1a947d75ebdf18b5746e3e2305d62eab1ab05"
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x618c83d2fbbe19fd6f2d6ee6ee79a60e6206e48bf361eaf4812e1c1fc14b4527"
+        "0x076f4dffc7979344d7d248e876b1a947d75ebdf18b5746e3e2305d62eab1ab05"
    }
```

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract CustomGateway (arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324) [orbitstack/CustomGateway] {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      sourceHashes.1:
-        "0x8d9e1660cd96605e8727f611f7b96ef82ad6cd8a76db94cd253b74cddd1c6bce"
+        "0x72b234d766834ce04e248e42e8b5899fe3794753f48805ca4672f335a45fbc14"
    }
```

```diff
    contract ValidatorUtils (arb1:0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
    }
```

```diff
    contract SequencerInbox (arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3) [orbitstack/SequencerInbox_Celestia_Espresso] {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      sourceHashes.1:
-        "0xf1a5a4430f78320a8b5b4d9025165b70183401a8085b8ebff664afc68b00ce92"
+        "0x65e2ee9efe6bcc8743c421cc8fd27e7bbe31481fdf60f2b20c3802d33f91edf0"
    }
```

```diff
    contract ChallengeManager (arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
+        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
    }
```

```diff
    contract OneStepProverMemory (arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3955092d1dbd80f0910d7782a25da1e3da45533c7890928a1c6c63cbf5def5bf"
+        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
    }
```

```diff
    contract EspressoTEEVerifier (arb1:0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb) [espresso/Sequencing/EspressoTEEVerifier] {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
      sourceHashes.0:
-        "0x7914b3894035170507ca8bd719f2e22ed393a5817b53cdf5e2126b837b35519f"
+        "0xf38ce3df635074cde385159574f0a03412bc9f7d0d5576e142d72a58a5e12d08"
    }
```

Generated with discovered.json: 0xd17e4c2e0633614f494d112ad78c7b07f5a93d6c

# Diff at Tue, 05 May 2026 10:22:38 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1771857556
- current timestamp: 1771857556

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771857556 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract OneStepProverMath (arb1:0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract Bridge (arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract GatewayRouter (arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract OneStepProver0 (arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract OneStepProofEntry (arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract Inbox (arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract RollupEventInbox (arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract QuoteVerifier (arb1:0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      deployerAddress:
+        "arb1:0x7E212E611826122dC69098FBe0F4057B823751F1"
    }
```

```diff
    contract ERC20Gateway (arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract SafeL2 (arb1:0x60BA5fd28Ba522665e282299f12b8e31D7Fe172a) {
    +++ description: None
      deployerAddress:
+        "arb1:0x1E85A7F629B4E52BA34C19BEA149c804b00722eF"
    }
```

```diff
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5) {
    +++ description: None
      deployerAddress:
+        "arb1:0xba9A3c0a22bAebE8c4926227BdE32d6EdC0D5d28"
    }
```

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      deployerAddress:
+        "arb1:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract CustomGateway (arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract Outbox (arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract ValidatorUtils (arb1:0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) {
    +++ description: This contract implements view only utilities for validators.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract SequencerInbox (arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract ChallengeManager (arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      deployerAddress:
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    contract OneStepProverMemory (arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0x02867114B27d686f3565E2060424e985a1E565f5"
    }
```

```diff
    contract EspressoTEEVerifier (arb1:0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
      deployerAddress:
+        "arb1:0x93616128705070474e0D8EdD11349c45668ac9DC"
    }
```

Generated with discovered.json: 0xc66e803381fa4b925af0d0eacbbd60e6b3a516bc

# Diff at Mon, 23 Feb 2026 14:40:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@223ad9100b05447b13e88b350a283f0fcdd967a4 block: 1770822598
- current timestamp: 1771857556

## Description

Caldera signer rotation on Caldera Multisig 1 (same shared multisig as molten): signer 0xc454... removed, signer 0xbCDb... added. Total signers unchanged at 8, threshold unchanged at "3 of 8 (38%)".

## Watched changes

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.0:
+        "arb1:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
      values.$members.3:
-        "arb1:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
    }
```

Generated with discovered.json: 0xcccd6aafc2ac60de01cda760a035364a4a45b61b

# Diff at Tue, 10 Feb 2026 15:08:47 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f50179f538296b663a83471c3dbf59e9be12a4a3 block: 1764334605
- current timestamp: 1770736058

## Description

New SafeL2 multisig discovered.

## Watched changes

```diff
+   Status: CREATED
    contract SafeL2 (arb1:0x6Dc61D9E366697979f69D89a154f2F8cd2F11dA5)
    +++ description: None
```

## Source code changes

```diff
.../SafeL2.sol                                     |    0
 .../SafeProxy.p.sol                                |    0
 .../SafeL2.sol                                     | 1152 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   37 +
 4 files changed, 1189 insertions(+)
```

Generated with discovered.json: 0x601b85851172db9d8adc864f70662a358d200dba

# Diff at Mon, 05 Jan 2026 17:44:58 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1764334605
- current timestamp: 1764334605

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764334605 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xd6fcca64ccdf3a3ebf8af0cb80a10dd4e0c9f0f8

# Diff at Fri, 28 Nov 2025 12:57:53 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@279d1ad356551e0a039b2400b6ca3bfd5e1e0974 block: 1762880716
- current timestamp: 1764334605

## Description

Rari posting to DAC for a while.

## Watched changes

```diff
    contract SequencerInbox (arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      values.sequencerVersion:
-        "0x63"
+        "0x88"
    }
```

Generated with discovered.json: 0x0d067a71b49bce6f954472f5763252be4cf3f3ec

# Diff at Tue, 11 Nov 2025 17:06:54 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@6a57543e1aa91ba0548ecf149f1f03a74c2120d0 block: 1760088323
- current timestamp: 1762880716

## Description

Caldera multisig decreased threshold.

## Watched changes

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.7:
-        "arb1:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.multisigThreshold:
-        "3 of 9 (33%)"
+        "3 of 8 (38%)"
    }
```

Generated with discovered.json: 0x36a5c35fea6b305d5cde324260b78abf5eae0564

# Diff at Tue, 04 Nov 2025 11:33:58 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1760088323
- current timestamp: 1760088323

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760088323 (main branch discovery), not current.

```diff
    contract QuoteVerifier (arb1:0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      sourceHashes.0:
-        "0xc6f6a066bf8a07836eade893ff10802899d88d921053005f78e94d1e18dd8b84"
+        "0x6833c39c55c2ef237e1417eabde0d10d78a37138115915b27f9703a35615a400"
    }
```

Generated with discovered.json: 0x21ffb48a81d52d44ab89429a7663d9787e3b7ce5

# Diff at Fri, 10 Oct 2025 09:26:30 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@a91384a270a047b2514885e053feff1edc24f495 block: 1759481539
- current timestamp: 1760088323

## Description

Member added to multisig. Added new executor for upgrades.

## Watched changes

```diff
    contract UpgradeExecutor (arb1:0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.accessControl.EXECUTOR_ROLE.members.1:
+        "arb1:0x60BA5fd28Ba522665e282299f12b8e31D7Fe172a"
      values.executors.1:
+        "arb1:0x60BA5fd28Ba522665e282299f12b8e31D7Fe172a"
    }
```

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.0:
+        "arb1:0xe5219fe14E2FD520Ff80be036790913053d1575d"
      values.$members.1:
+        "arb1:0x62ea938a30826c8794C8B8BbA775B91cAE3B849A"
      values.$members.1:
-        "arb1:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.multisigThreshold:
-        "3 of 8 (38%)"
+        "3 of 9 (33%)"
    }
```

```diff
+   Status: CREATED
    contract SafeL2 (arb1:0x60BA5fd28Ba522665e282299f12b8e31D7Fe172a)
    +++ description: None
```

## Source code changes

```diff
.../src/projects/rari/.flat/SafeL2/SafeL2.sol      | 1152 ++++++++++++++++++++
 .../src/projects/rari/.flat/SafeL2/SafeProxy.p.sol |   37 +
 2 files changed, 1189 insertions(+)
```

Generated with discovered.json: 0xa1427816f52c16ca8c4e0e5e6f0c6e0908f49825

# Diff at Fri, 03 Oct 2025 08:53:31 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1753201031
- current timestamp: 1759481539

## Description

Member added to multisig.

## Watched changes

```diff
    contract Caldera Multisig 1 (arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.0:
+        "arb1:0x9e14B1baFCEB80B67934aBE4fB00a7291aCfBcD0"
      values.multisigThreshold:
-        "3 of 7 (43%)"
+        "3 of 8 (38%)"
    }
```

Generated with discovered.json: 0x176ced28d94573acc457887ee873b9fbf69bd73c

# Diff at Fri, 26 Sep 2025 13:11:52 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1753201031
- current timestamp: 1753201031

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753201031 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x2a1d322b77b6dbeb34022b91a74554b30dac695d

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xc3286f04124ac897ff1c95443bbd9af8a9fbc7c8

# Diff at Tue, 22 Jul 2025 16:17:47 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@83bf55f537ce86d3d1dac9f1a98f31f9169b801f block: 353119923
- current block number: 360432412

## Description

Caldera MS signers added.

## Watched changes

```diff
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.0:
+        "arb1:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.$members.1:
+        "arb1:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
      values.$members.2:
+        "arb1:0xe62a4A1e6D237d6fc40d88F819D5cE580a996A6b"
      values.multisigThreshold:
-        "3 of 4 (75%)"
+        "3 of 7 (43%)"
    }
```

Generated with discovered.json: 0x5a491b74652393e56e85935ab608827cf68bdc7a

# Diff at Mon, 14 Jul 2025 12:44:20 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 353119923
- current block number: 353119923

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 353119923 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.owner:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      implementationNames.0x003e70B041abb993006C03E56c8515622a02928C:
-        "ProxyAdmin"
      implementationNames.arb1:0x003e70B041abb993006C03E56c8515622a02928C:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x0CA4c24079a191e08F659699292e5C75274EF253) {
    +++ description: None
      address:
-        "0x0CA4c24079a191e08F659699292e5C75274EF253"
+        "arb1:0x0CA4c24079a191e08F659699292e5C75274EF253"
    }
```

```diff
    EOA  (0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      address:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "arb1:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x20C6be2A0429A82a7bF113905a29d36CF6753B10"
+        "arb1:0x20C6be2A0429A82a7bF113905a29d36CF6753B10"
      values.$pastUpgrades.0.2.0:
-        "0x20C6be2A0429A82a7bF113905a29d36CF6753B10"
+        "arb1:0x20C6be2A0429A82a7bF113905a29d36CF6753B10"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
+        "arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      values.executors.0:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
+        "arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      implementationNames.0x139C5A235632EDdad741ff380112B3161d31a21C:
-        "TransparentUpgradeableProxy"
      implementationNames.0x20C6be2A0429A82a7bF113905a29d36CF6753B10:
-        "UpgradeExecutor"
      implementationNames.arb1:0x139C5A235632EDdad741ff380112B3161d31a21C:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x20C6be2A0429A82a7bF113905a29d36CF6753B10:
+        "UpgradeExecutor"
    }
```

```diff
    contract OneStepProverMath (0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC"
+        "arb1:0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC"
      implementationNames.0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC:
-        "OneStepProverMath"
      implementationNames.arb1:0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC:
+        "OneStepProverMath"
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x74faA20aE77FFAb036369b24066Cc5d4251900D2"
+        "arb1:0x74faA20aE77FFAb036369b24066Cc5d4251900D2"
      values.$pastUpgrades.0.2.0:
-        "0x74faA20aE77FFAb036369b24066Cc5d4251900D2"
+        "arb1:0x74faA20aE77FFAb036369b24066Cc5d4251900D2"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      values.rollup:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      values.sequencerInbox:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      implementationNames.0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0:
-        "TransparentUpgradeableProxy"
      implementationNames.0x74faA20aE77FFAb036369b24066Cc5d4251900D2:
-        "Bridge"
      implementationNames.arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x74faA20aE77FFAb036369b24066Cc5d4251900D2:
+        "Bridge"
    }
```

```diff
    contract GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x532Ba80626DF9042353fa9509A66a25eE90fc51B"
+        "arb1:0x532Ba80626DF9042353fa9509A66a25eE90fc51B"
      values.$pastUpgrades.0.2.0:
-        "0x532Ba80626DF9042353fa9509A66a25eE90fc51B"
+        "arb1:0x532Ba80626DF9042353fa9509A66a25eE90fc51B"
      values.counterpartGateway:
-        "0x9a2859B2a83148b8DE25d26643B5407555D219E1"
+        "arb1:0x9a2859B2a83148b8DE25d26643B5407555D219E1"
      values.defaultGateway:
-        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
+        "arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      values.inbox:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      values.owner:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x2623C144B4d167f70893f6A8968B98c89a6C5F97:
-        "TransparentUpgradeableProxy"
      implementationNames.0x532Ba80626DF9042353fa9509A66a25eE90fc51B:
-        "L1GatewayRouter"
      implementationNames.arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x532Ba80626DF9042353fa9509A66a25eE90fc51B:
+        "L1GatewayRouter"
    }
```

```diff
    contract OneStepProver0 (0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
+        "arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
      implementationNames.0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134:
-        "OneStepProver0"
      implementationNames.arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134:
+        "OneStepProver0"
    }
```

```diff
    contract OneStepProofEntry (0x2BA5cB2D332E266c43D0Ef18F879650d00630B61) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0x2BA5cB2D332E266c43D0Ef18F879650d00630B61"
+        "arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61"
      values.prover0:
-        "0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
+        "arb1:0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134"
      values.proverHostIo:
-        "0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3"
+        "arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3"
      values.proverMath:
-        "0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC"
+        "arb1:0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC"
      values.proverMem:
-        "0xb47a57a218911653d964fE8aAa1cED55A71D8043"
+        "arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043"
      implementationNames.0x2BA5cB2D332E266c43D0Ef18F879650d00630B61:
-        "OneStepProofEntry"
      implementationNames.arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61:
+        "OneStepProofEntry"
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      values.$admin:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      values.$implementation.0:
-        "0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42"
+        "arb1:0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42"
      values.$implementation.1:
-        "0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262"
+        "arb1:0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262"
      values.$pastUpgrades.0.2.0:
-        "0xc326D023758d7D212d529D1E58D7f271CAe49fcf"
+        "arb1:0xc326D023758d7D212d529D1E58D7f271CAe49fcf"
      values.$pastUpgrades.0.2.1:
-        "0xD92D49e8A2230E2C7a73c3ff4Df1AED09dA32a07"
+        "arb1:0xD92D49e8A2230E2C7a73c3ff4Df1AED09dA32a07"
      values.$pastUpgrades.1.2.0:
-        "0x8470c94a718f062156a4663ea797359E908b5836"
+        "arb1:0x8470c94a718f062156a4663ea797359E908b5836"
      values.$pastUpgrades.1.2.1:
-        "0x5bc2d4D25446Fa7C51Eefe10e2FdF846bD355A5d"
+        "arb1:0x5bc2d4D25446Fa7C51Eefe10e2FdF846bD355A5d"
      values.$pastUpgrades.2.2.0:
-        "0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42"
+        "arb1:0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42"
      values.$pastUpgrades.2.2.1:
-        "0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262"
+        "arb1:0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262"
      values.anyTrustFastConfirmer:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.bridge:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.challengeManager:
-        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
+        "arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      values.inbox:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      values.loserStakeEscrow:
-        "0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
      values.outbox:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      values.owner:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      values.rollupEventInbox:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      values.sequencerInbox:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
+        "arb1:0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
      values.validatorUtils:
-        "0x9e83136d4B3AD04C766591EA51712F9aEa3194C0"
+        "arb1:0x9e83136d4B3AD04C766591EA51712F9aEa3194C0"
      values.validatorWalletCreator:
-        "0x0cB25fa1Bb1b12Ef908c09FD2d3C34f16F455DB3"
+        "arb1:0x0cB25fa1Bb1b12Ef908c09FD2d3C34f16F455DB3"
      implementationNames.0x2e988Ea0873C9d712628F0bf38DAFdE754927C89:
-        "RollupProxy"
      implementationNames.0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42:
-        "RollupAdminLogic"
      implementationNames.0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262:
-        "RollupUserLogic"
      implementationNames.arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89:
+        "RollupProxy"
      implementationNames.arb1:0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42:
+        "RollupAdminLogic"
      implementationNames.arb1:0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262:
+        "RollupUserLogic"
    }
```

```diff
    EOA Caldera (0x356000Cec4fC967f8FC372381D983426760A0391) {
    +++ description: None
      address:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "arb1:0x356000Cec4fC967f8FC372381D983426760A0391"
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x4cA89361F5F79092822F95F34334227528ed63A8"
+        "arb1:0x4cA89361F5F79092822F95F34334227528ed63A8"
      values.$pastUpgrades.0.2.0:
-        "0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"
+        "arb1:0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"
      values.$pastUpgrades.1.2.0:
-        "0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"
+        "arb1:0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"
      values.$pastUpgrades.2.2.0:
-        "0x4cA89361F5F79092822F95F34334227528ed63A8"
+        "arb1:0x4cA89361F5F79092822F95F34334227528ed63A8"
      values.bridge:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.getProxyAdmin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.sequencerInbox:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      implementationNames.0x37e60F80d921dc5E7f501a7130F31f6548dBa564:
-        "TransparentUpgradeableProxy"
      implementationNames.0x4cA89361F5F79092822F95F34334227528ed63A8:
-        "Inbox"
      implementationNames.arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x4cA89361F5F79092822F95F34334227528ed63A8:
+        "Inbox"
    }
```

```diff
    contract OneStepProverHostIo (0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      address:
-        "0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3"
+        "arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3"
      description:
-        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof."
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof."
      values.BLOBSTREAM:
-        "0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794"
+        "arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794"
      implementationNames.0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3:
-        "OneStepProverHostIo"
      implementationNames.arb1:0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3:
+        "OneStepProverHostIo"
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"
+        "arb1:0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"
      values.$pastUpgrades.0.2.0:
-        "0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"
+        "arb1:0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"
      values.bridge:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.rollup:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      implementationNames.0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6:
-        "TransparentUpgradeableProxy"
      implementationNames.0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7:
-        "RollupEventInbox"
      implementationNames.arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7:
+        "RollupEventInbox"
    }
```

```diff
    contract QuoteVerifier (0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      address:
-        "0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1"
+        "arb1:0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1"
      description:
-        "The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified."
+        "The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified."
      values.P256_VERIFIER:
-        "0x0000000000000000000000000000000000000100"
+        "arb1:0x0000000000000000000000000000000000000100"
      values.pccsRouter:
-        "0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5"
+        "arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5"
      implementationNames.0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1:
-        "V3QuoteVerifier"
      implementationNames.arb1:0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1:
+        "V3QuoteVerifier"
    }
```

```diff
    contract ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
+        "arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0xcc6DcB3FaA2436270E696994f326426B76A9f731"
+        "arb1:0xcc6DcB3FaA2436270E696994f326426B76A9f731"
      values.$pastUpgrades.0.2.0:
-        "0xcc6DcB3FaA2436270E696994f326426B76A9f731"
+        "arb1:0xcc6DcB3FaA2436270E696994f326426B76A9f731"
      values.counterpartGateway:
-        "0x0CA4c24079a191e08F659699292e5C75274EF253"
+        "arb1:0x0CA4c24079a191e08F659699292e5C75274EF253"
      values.inbox:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      values.l2BeaconProxyFactory:
-        "0xaCB337daF123938A337B125f680C9A78F88e21E0"
+        "arb1:0xaCB337daF123938A337B125f680C9A78F88e21E0"
      values.router:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6:
-        "TransparentUpgradeableProxy"
      implementationNames.0xcc6DcB3FaA2436270E696994f326426B76A9f731:
-        "L1ERC20Gateway"
      implementationNames.arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xcc6DcB3FaA2436270E696994f326426B76A9f731:
+        "L1ERC20Gateway"
    }
```

```diff
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      address:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
+        "arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0xEC114946E7213d113c9B9481028271B5E9e09371"
+        "arb1:0xEC114946E7213d113c9B9481028271B5E9e09371"
      values.$members.1:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "arb1:0xbf853295743511e8DC5F03809d209C33fC136d24"
      values.$members.2:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "arb1:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.3:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "arb1:0x356000Cec4fC967f8FC372381D983426760A0391"
      implementationNames.0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.arb1:0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF:
+        "GnosisSafeProxy"
      implementationNames.arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    contract CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      address:
-        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
+        "arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"
+        "arb1:0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"
      values.$pastUpgrades.0.2.0:
-        "0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"
+        "arb1:0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"
      values.counterpartGateway:
-        "0x90E43f5d772e50B01B3F9596f65AD5653467d010"
+        "arb1:0x90E43f5d772e50B01B3F9596f65AD5653467d010"
      values.inbox:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      values.owner:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      values.router:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x8bE956aB42274056ef4471BEb211b33e258b7324:
-        "TransparentUpgradeableProxy"
      implementationNames.0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8:
-        "L1CustomGateway"
      implementationNames.arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8:
+        "L1CustomGateway"
    }
```

```diff
    EOA  (0x90E43f5d772e50B01B3F9596f65AD5653467d010) {
    +++ description: None
      address:
-        "0x90E43f5d772e50B01B3F9596f65AD5653467d010"
+        "arb1:0x90E43f5d772e50B01B3F9596f65AD5653467d010"
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"
+        "arb1:0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"
      values.$pastUpgrades.0.2.0:
-        "0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"
+        "arb1:0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"
      values.bridge:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      implementationNames.0x91591BB66075BCfF94AA128B003134165C3Ab83a:
-        "TransparentUpgradeableProxy"
      implementationNames.0x84Cf78b9573daDb2FBa3028e49e0B5F785134360:
-        "Outbox"
      implementationNames.arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x84Cf78b9573daDb2FBa3028e49e0B5F785134360:
+        "Outbox"
    }
```

```diff
    EOA  (0x93616128705070474e0D8EdD11349c45668ac9DC) {
    +++ description: None
      address:
-        "0x93616128705070474e0D8EdD11349c45668ac9DC"
+        "arb1:0x93616128705070474e0D8EdD11349c45668ac9DC"
    }
```

```diff
    EOA  (0x9a2859B2a83148b8DE25d26643B5407555D219E1) {
    +++ description: None
      address:
-        "0x9a2859B2a83148b8DE25d26643B5407555D219E1"
+        "arb1:0x9a2859B2a83148b8DE25d26643B5407555D219E1"
    }
```

```diff
    contract ValidatorUtils (0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) {
    +++ description: This contract implements view only utilities for validators.
      address:
-        "0x9e83136d4B3AD04C766591EA51712F9aEa3194C0"
+        "arb1:0x9e83136d4B3AD04C766591EA51712F9aEa3194C0"
      implementationNames.0x9e83136d4B3AD04C766591EA51712F9aEa3194C0:
-        "ValidatorUtils"
      implementationNames.arb1:0x9e83136d4B3AD04C766591EA51712F9aEa3194C0:
+        "ValidatorUtils"
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      address:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
+        "arb1:0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
      values.$pastUpgrades.0.2.0:
-        "0x1d182075d07744D71E37f77f1654165f6DAFad08"
+        "arb1:0x1d182075d07744D71E37f77f1654165f6DAFad08"
      values.$pastUpgrades.1.2.0:
-        "0x305eD6932AbF2e997832C570E467320BbA1491F4"
+        "arb1:0x305eD6932AbF2e997832C570E467320BbA1491F4"
      values.$pastUpgrades.2.2.0:
-        "0xa8968d1dbA3F93FB7412d15F4139C0f63537e9E2"
+        "arb1:0xa8968d1dbA3F93FB7412d15F4139C0f63537e9E2"
      values.$pastUpgrades.3.2.0:
-        "0xE2DdF957261A6d8a96A7eff29C51460707FfbBE5"
+        "arb1:0xE2DdF957261A6d8a96A7eff29C51460707FfbBE5"
      values.$pastUpgrades.4.2.0:
-        "0x805dc3546d99AfB35EfB261b907679b67A08256e"
+        "arb1:0x805dc3546d99AfB35EfB261b907679b67A08256e"
      values.$pastUpgrades.5.2.0:
-        "0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
+        "arb1:0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
      values.$pastUpgrades.6.2.0:
-        "0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
+        "arb1:0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
      values.batchPosterManager:
-        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
+        "arb1:0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
      values.batchPosters.0:
-        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
+        "arb1:0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
      values.BLOBSTREAM:
-        "0xa8973BDEf20fe4112C920582938EF2F022C911f5"
+        "arb1:0xa8973BDEf20fe4112C920582938EF2F022C911f5"
      values.bridge:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.espressoTEEVerifier:
-        "0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb"
+        "arb1:0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb"
      values.reader4844:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      implementationNames.0xA436f1867adD490BF1530c636f2FB090758bB6B3:
-        "TransparentUpgradeableProxy"
      implementationNames.0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC:
-        "SequencerInbox"
      implementationNames.arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC:
+        "SequencerInbox"
    }
```

```diff
    EOA  (0xa8973BDEf20fe4112C920582938EF2F022C911f5) {
    +++ description: None
      address:
-        "0xa8973BDEf20fe4112C920582938EF2F022C911f5"
+        "arb1:0xa8973BDEf20fe4112C920582938EF2F022C911f5"
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
+        "arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      values.$admin:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      values.$implementation:
-        "0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b"
+        "arb1:0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b"
      values.$pastUpgrades.0.2.0:
-        "0x935239e066F4F449D87D600e6d7c1a4F24c50f97"
+        "arb1:0x935239e066F4F449D87D600e6d7c1a4F24c50f97"
      values.$pastUpgrades.1.2.0:
-        "0xa24eF25c521d7927c11d7Da940b4B63e0E9575C6"
+        "arb1:0xa24eF25c521d7927c11d7Da940b4B63e0E9575C6"
      values.$pastUpgrades.2.2.0:
-        "0x7Eac96FDa155F0cE911d93D540e405e4020B082D"
+        "arb1:0x7Eac96FDa155F0cE911d93D540e405e4020B082D"
      values.$pastUpgrades.3.2.0:
-        "0xFd7A2567C6b56153f1b0D4FDbCc671d178a971fc"
+        "arb1:0xFd7A2567C6b56153f1b0D4FDbCc671d178a971fc"
      values.$pastUpgrades.4.2.0:
-        "0x5DD914a56853Da4C6Cee07827483F532e65B6FeD"
+        "arb1:0x5DD914a56853Da4C6Cee07827483F532e65B6FeD"
      values.$pastUpgrades.5.2.0:
-        "0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b"
+        "arb1:0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b"
      values.bridge:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      values.osp:
-        "0x2BA5cB2D332E266c43D0Ef18F879650d00630B61"
+        "arb1:0x2BA5cB2D332E266c43D0Ef18F879650d00630B61"
      values.resultReceiver:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      values.sequencerInbox:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      implementationNames.0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF:
-        "TransparentUpgradeableProxy"
      implementationNames.0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b:
-        "ChallengeManager"
      implementationNames.arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0xaCB337daF123938A337B125f680C9A78F88e21E0) {
    +++ description: None
      address:
-        "0xaCB337daF123938A337B125f680C9A78F88e21E0"
+        "arb1:0xaCB337daF123938A337B125f680C9A78F88e21E0"
    }
```

```diff
    contract OneStepProverMemory (0xb47a57a218911653d964fE8aAa1cED55A71D8043) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      address:
-        "0xb47a57a218911653d964fE8aAa1cED55A71D8043"
+        "arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043"
      implementationNames.0xb47a57a218911653d964fE8aAa1cED55A71D8043:
-        "OneStepProverMemory"
      implementationNames.arb1:0xb47a57a218911653d964fE8aAa1cED55A71D8043:
+        "OneStepProverMemory"
    }
```

```diff
    EOA  (0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552) {
    +++ description: None
      address:
-        "0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
+        "arb1:0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
    }
```

```diff
    EOA  (0xbf853295743511e8DC5F03809d209C33fC136d24) {
    +++ description: None
      address:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "arb1:0xbf853295743511e8DC5F03809d209C33fC136d24"
    }
```

```diff
    EOA  (0xEC114946E7213d113c9B9481028271B5E9e09371) {
    +++ description: None
      address:
-        "0xEC114946E7213d113c9B9481028271B5E9e09371"
+        "arb1:0xEC114946E7213d113c9B9481028271B5E9e09371"
    }
```

```diff
    EOA  (0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65) {
    +++ description: None
      address:
-        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
+        "arb1:0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
    }
```

```diff
    contract EspressoTEEVerifier (0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
      address:
-        "0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb"
+        "arb1:0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb"
      implementationNames.0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb:
-        "EspressoTEEVerifier"
      implementationNames.arb1:0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb:
+        "EspressoTEEVerifier"
    }
```

```diff
    EOA  (0xffE86271e68A0365d71B86b101Fc8CA5546E7E77) {
    +++ description: None
      address:
-        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
+        "arb1:0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x2BA5cB2D332E266c43D0Ef18F879650d00630B61)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (arb1:0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract QuoteVerifier (0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1)
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (arb1:0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324)
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
```

```diff
+   Status: CREATED
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x9e83136d4B3AD04C766591EA51712F9aEa3194C0)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3)
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xb47a57a218911653d964fE8aAa1cED55A71D8043)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb)
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
```

Generated with discovered.json: 0x17e0cd69b5cbece8a6d30e14c977977c296b00f7

# Diff at Fri, 04 Jul 2025 12:19:17 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 353119923
- current block number: 353119923

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 353119923 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      directlyReceivedPermissions.3.from:
-        "arbitrum:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      directlyReceivedPermissions.4.from:
-        "arbitrum:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      directlyReceivedPermissions.5.from:
-        "arbitrum:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
+        "arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      directlyReceivedPermissions.6.from:
-        "arbitrum:0x8bE956aB42274056ef4471BEb211b33e258b7324"
+        "arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324"
      directlyReceivedPermissions.7.from:
-        "arbitrum:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      directlyReceivedPermissions.8.from:
-        "arbitrum:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      directlyReceivedPermissions.9.from:
-        "arbitrum:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
+        "arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
    }
```

```diff
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.0.from:
-        "arbitrum:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.1.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.1.from:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.2.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.2.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.2.from:
-        "arbitrum:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "arb1:0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      receivedPermissions.3.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.3.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.3.from:
-        "arbitrum:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "arb1:0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      receivedPermissions.4.via.0.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.4.from:
-        "arbitrum:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.5.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.5.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.5.from:
-        "arbitrum:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "arb1:0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      receivedPermissions.6.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.6.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.6.from:
-        "arbitrum:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "arb1:0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      receivedPermissions.7.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.7.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.7.from:
-        "arbitrum:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
+        "arb1:0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      receivedPermissions.8.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.8.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.8.from:
-        "arbitrum:0x8bE956aB42274056ef4471BEb211b33e258b7324"
+        "arb1:0x8bE956aB42274056ef4471BEb211b33e258b7324"
      receivedPermissions.9.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.9.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.9.from:
-        "arbitrum:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "arb1:0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      receivedPermissions.10.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.10.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.10.from:
-        "arbitrum:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      receivedPermissions.11.via.1.address:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.11.via.0.address:
-        "arbitrum:0x003e70B041abb993006C03E56c8515622a02928C"
+        "arb1:0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.11.from:
-        "arbitrum:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
+        "arb1:0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "arb1:0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    EOA  (0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "arb1:0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
    }
```

```diff
    EOA  (0xffE86271e68A0365d71B86b101Fc8CA5546E7E77) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      receivedPermissions.1.from:
-        "arbitrum:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "arb1:0xA436f1867adD490BF1530c636f2FB090758bB6B3"
    }
```

Generated with discovered.json: 0x9782b9be65d2fbd099d31a7ad6e1d38a9fb584d1

# Diff at Tue, 01 Jul 2025 12:12:48 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@835b5bf291c209782da0924189d08305334497d4 block: 341763879
- current block number: 353119923

## Description

caldera MS signer change.

## Watched changes

```diff
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.0:
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "0xEC114946E7213d113c9B9481028271B5E9e09371"
    }
```

Generated with discovered.json: 0x927cd950ec4891966aaa4d20d1570446ac100bd6

# Diff at Wed, 18 Jun 2025 12:22:04 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 341763879
- current block number: 341763879

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 341763879 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x56f67a3dc3d5a05f81e8ba747c80f8c4ff1ecb39

# Diff at Tue, 03 Jun 2025 11:47:15 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8c968185c6e56caf950e2d589928c31b2d309b8e block: 341763879
- current block number: 341763879

## Description

config related: updated espresso templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 341763879 (main branch discovery), not current.

```diff
    contract QuoteVerifier (0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified.
      description:
-        "The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote."
+        "The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote. It references a PCCSRouter (0x729E3e7542E8A6630818E9a14A67e0Cb7008a5E5), an access point for Intel SGX 'collateral', crucial references of which some modular contracts are unverified."
    }
```

Generated with discovered.json: 0x732a099dcfe4fdc149638b885b5beea57c12fbda

# Diff at Thu, 29 May 2025 13:10:51 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9aa89f1c179f09ddb4f24aed66c1bd0315f063a3 block: 338996542
- current block number: 341763879

## Description

added osp-hostio template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 338996542 (main branch discovery), not current.

```diff
    contract OneStepProverHostIo (0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      template:
+        "orbitstack/OneStepProverHostIo_Celestia"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the Blobstream DA bridge (0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof."
    }
```

```diff
-   Status: DELETED
    contract SP1Blobstream (0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794)
    +++ description: The Blobstream DA bridge. This contract is used to bridge data commitments between Celestia and the destination chain. It specifies relayers that commit block ranges, but due to the lack of emitted events, there may be more relayers than are presented here.
```

Generated with discovered.json: 0x3957e832efd931eb3b8ec3f8c2e530ffb42a2aef

# Diff at Tue, 27 May 2025 08:31:09 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 338996542
- current block number: 338996542

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 338996542 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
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

Generated with discovered.json: 0xf6a3a011f94970a1980bb5a22bceced6891b6bbd

# Diff at Fri, 23 May 2025 09:41:12 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 338996542
- current block number: 338996542

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 338996542 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      directlyReceivedPermissions.9.role:
+        "admin"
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
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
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
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.11.role:
+        "admin"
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
    EOA  (0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    EOA  (0xffE86271e68A0365d71B86b101Fc8CA5546E7E77) {
    +++ description: None
      receivedPermissions.1.role:
+        ".batchPosterManager"
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

Generated with discovered.json: 0x4e3090c896925e07ed912bdf1a8d21678e012af9

# Diff at Wed, 21 May 2025 12:19:06 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@28ec750f325ec979450bcc4eaac304d60b8b1276 block: 333826548
- current block number: 338996542

## Description

single line formatting change in the OneStepProverHostIo (compared to previous blobstream implementation), no consequences for the overall function of `executeReadInboxMessage()`.

`success = inboxValidate(execCtx, uint64(msgIndex), proof[proofOffset:proofEnd]);` now uses a function type / pointer.

blobstream is now integrated again into the rari proof system.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProofEntry (0x01ad6E65e01928938448A1Fcf5C93Bf7BfE720e0)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      values.$implementation:
-        "0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"
+        "0x4cA89361F5F79092822F95F34334227528ed63A8"
      values.$pastUpgrades.2:
+        ["2025-05-05T13:43:44.000Z","0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c",["0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"]]
      values.$pastUpgrades.1.2.0:
-        "0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"
+        "0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"
      values.$pastUpgrades.1.1:
-        "0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c"
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
      values.$pastUpgrades.1.0:
-        "2025-05-05T13:43:44.000Z"
+        "2024-01-20T02:02:25.000Z"
      values.$pastUpgrades.0.2.0:
-        "0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"
+        "0x4cA89361F5F79092822F95F34334227528ed63A8"
      values.$pastUpgrades.0.1:
-        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
+        "0x1ff1a74aaa6a58e0a3389de2761ed84c9051a4ffea080265aae0d62aaf9df75c"
      values.$pastUpgrades.0.0:
-        "2024-01-20T02:02:25.000Z"
+        "2025-05-20T18:18:40.000Z"
      values.$upgradeCount:
-        2
+        3
      implementationNames.0x6B292d1d4D38653b4F1D6De41c6be198371C5af1:
-        "Inbox"
      implementationNames.0x4cA89361F5F79092822F95F34334227528ed63A8:
+        "Inbox"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0x44e5De8cE3bAfEd3bC87F7024573Ff7D2a10b905)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProver0 (0x8F359bc614f82e472971e65dEB3Ba61B6F01911b)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      values.$pastUpgrades.6:
+        ["2025-05-05T13:43:44.000Z","0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c",["0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"]]
      values.$pastUpgrades.5.2:
-        "0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c"
+        "2025-01-29T20:23:12.000Z"
      values.$pastUpgrades.5.1:
-        "2025-05-05T13:43:44.000Z"
+        "0xb59494487d444c465d61f19a4fe9830806da172e2883ae0861c155f3066592a7"
      values.$pastUpgrades.5.0.0:
-        "0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
+        "0xE2DdF957261A6d8a96A7eff29C51460707FfbBE5"
      values.$pastUpgrades.4.2:
-        "2025-01-29T20:23:12.000Z"
+        ["0x805dc3546d99AfB35EfB261b907679b67A08256e"]
      values.$pastUpgrades.4.1:
-        "0xb59494487d444c465d61f19a4fe9830806da172e2883ae0861c155f3066592a7"
+        "0x206804ee59ae4cd1cd13fc2c92c59958f3ecfcf3f210b2d583a6816e3a4a0b10"
      values.$pastUpgrades.4.0:
-        ["0xE2DdF957261A6d8a96A7eff29C51460707FfbBE5"]
+        "2025-01-31T02:05:35.000Z"
      values.$pastUpgrades.3.2:
-        ["0x805dc3546d99AfB35EfB261b907679b67A08256e"]
+        "0x1ff1a74aaa6a58e0a3389de2761ed84c9051a4ffea080265aae0d62aaf9df75c"
      values.$pastUpgrades.3.1:
-        "0x206804ee59ae4cd1cd13fc2c92c59958f3ecfcf3f210b2d583a6816e3a4a0b10"
+        "2025-05-20T18:18:40.000Z"
      values.$pastUpgrades.3.0:
-        "2025-01-31T02:05:35.000Z"
+        ["0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"]
      values.$upgradeCount:
-        6
+        7
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$implementation:
-        "0x5DD914a56853Da4C6Cee07827483F532e65B6FeD"
+        "0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b"
      values.$pastUpgrades.5:
+        ["2025-05-20T18:18:40.000Z","0x1ff1a74aaa6a58e0a3389de2761ed84c9051a4ffea080265aae0d62aaf9df75c",["0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b"]]
      values.$upgradeCount:
-        5
+        6
      values.osp:
-        "0x01ad6E65e01928938448A1Fcf5C93Bf7BfE720e0"
+        "0x2BA5cB2D332E266c43D0Ef18F879650d00630B61"
      implementationNames.0x5DD914a56853Da4C6Cee07827483F532e65B6FeD:
-        "ChallengeManager"
      implementationNames.0x7e4c2B3405cA7900d0f7C2DBEF3Dc127D9f3Cb9b:
+        "ChallengeManager"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0xF30f32a5Bb30EE098AAFBC06C7C30705396632da)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x1e5fCE58D1358aCbc3d32ac106a20B7F19C434eC)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x2948690217F3C2fDD6166343da8A7Ac2B7f5c134)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x2BA5cB2D332E266c43D0Ef18F879650d00630B61)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x3A765e7a1709C19F065F098AAF2940AAA7ac0AE3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SP1Blobstream (0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794)
    +++ description: The Blobstream DA bridge. This contract is used to bridge data commitments between Celestia and the destination chain. It specifies relayers that commit block ranges, but due to the lack of emitted events, there may be more relayers than are presented here.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xb47a57a218911653d964fE8aAa1cED55A71D8043)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../rari/arbitrum/.flat/OneStepProverHostIo.sol    | 3136 ++++++++++++++++++++
 .../.flat/SP1Blobstream/ERC1967Proxy.p.sol         |  594 ++++
 .../arbitrum/.flat/SP1Blobstream/SP1Blobstream.sol | 2199 ++++++++++++++
 3 files changed, 5929 insertions(+)
```

Generated with discovered.json: 0x9f58bcea479e7ac0a771574783ac78e3caecd3b5

# Diff at Tue, 06 May 2025 11:12:07 GMT:

- chain: arbitrum
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@76bab41abbae565c3c67522863645fa6d26e7444 block: 303211044
- current block number: 333826548

## Description

Redeployed challenge manager and one step proof contracts unchanged, except for OneStepProverHostIo that was removed. As a consequence, the last step of the challenge game (one step proof) becomes impossible to perform. Updated Inbox and SequencerInbox to align with the upcoming Pectra upgrade: modified the check on the callers with codeless origin.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProver0 (0x0B851CA3b2f92Ad257283C38d95dC3Ded917300F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0x1fE9a7F654e8c7d0c63f0182ccBff91a0Ef68716)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "Celestia Nitro 3.2.1 wasmModuleRoot"
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287"
+        "0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3"
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x99872d99b7163c705118e0a168f99728c3c7089581779077707271cdaad30be3"
+        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
      sourceHashes.0:
-        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
+        "0x84cd273689e720a0b7c657b57d9fb127684f3abb87fc4b337a2f0decd9464120"
      values.$implementation:
-        "0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"
+        "0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"
      values.$pastUpgrades.1:
+        ["2025-05-05T13:43:44.000Z","0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c",["0x6B292d1d4D38653b4F1D6De41c6be198371C5af1"]]
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0x44fBCc2210BdC537f36bc9B98aCd3b63CC8f712c)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0x8E83dB08E847E4b79CbD1F5E4DE56A9A6e882c6a)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      sourceHashes.1:
-        "0xe5b0341ccf50d77e60d2ef63d66c4e6c36835a85d9c0f58b35fc728a7cbc1d9c"
+        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
      sourceHashes.0:
-        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
+        "0xf1a5a4430f78320a8b5b4d9025165b70183401a8085b8ebff664afc68b00ce92"
      values.$implementation:
-        "0x805dc3546d99AfB35EfB261b907679b67A08256e"
+        "0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"
      values.$pastUpgrades.5:
+        ["2025-05-05T13:43:44.000Z","0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c",["0xF39c8d67B55Fef4851f9267304aA1A030E0DecAC"]]
      values.$upgradeCount:
-        5
+        6
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$implementation:
-        "0xFd7A2567C6b56153f1b0D4FDbCc671d178a971fc"
+        "0x5DD914a56853Da4C6Cee07827483F532e65B6FeD"
      values.$pastUpgrades.4:
+        ["2024-01-20T02:02:25.000Z","0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2",["0x935239e066F4F449D87D600e6d7c1a4F24c50f97"]]
      values.$pastUpgrades.3.2:
-        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
+        "0x3da8ef35136e3b37f5b7ea453a773a9a22a9195d2fac287a5b30ebac420f1357"
      values.$pastUpgrades.3.1:
-        "2024-01-20T02:02:25.000Z"
+        "2024-11-04T20:14:34.000Z"
      values.$pastUpgrades.3.0.0:
-        "0x935239e066F4F449D87D600e6d7c1a4F24c50f97"
+        "0x7Eac96FDa155F0cE911d93D540e405e4020B082D"
      values.$pastUpgrades.2.2:
-        "0x3da8ef35136e3b37f5b7ea453a773a9a22a9195d2fac287a5b30ebac420f1357"
+        "0x4eacd17837407047b65635abdfb9d2693b58efa4040f33baca7b9d27271b0a2c"
      values.$pastUpgrades.2.1:
-        "2024-11-04T20:14:34.000Z"
+        ["0x5DD914a56853Da4C6Cee07827483F532e65B6FeD"]
      values.$pastUpgrades.2.0:
-        ["0x7Eac96FDa155F0cE911d93D540e405e4020B082D"]
+        "2025-05-05T13:43:44.000Z"
      values.$upgradeCount:
-        4
+        5
      values.osp:
-        "0x44fBCc2210BdC537f36bc9B98aCd3b63CC8f712c"
+        "0x01ad6E65e01928938448A1Fcf5C93Bf7BfE720e0"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0xaAe0A2EB9C0fb6C97c095283030d0af635f44d3F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the [Blobstream DA bridge](https://arbiscan.io/address/0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x01ad6E65e01928938448A1Fcf5C93Bf7BfE720e0)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x44e5De8cE3bAfEd3bC87F7024573Ff7D2a10b905)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x8F359bc614f82e472971e65dEB3Ba61B6F01911b)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xF30f32a5Bb30EE098AAFBC06C7C30705396632da)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../{.flat@303211044 => .flat}/Inbox/Inbox.sol     |   52 +-
 .../OneStepProverHostIo.sol => /dev/null           | 3136 --------------------
 .../SequencerInbox/SequencerInbox.sol              |   22 +-
 3 files changed, 59 insertions(+), 3151 deletions(-)
```

Generated with discovered.json: 0x0b2d0acf14e8d8a337b5452b843d734814fdda75

# Diff at Fri, 02 May 2025 17:25:21 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 303211044
- current block number: 303211044

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x1e679f51dbd2b3f7b0ec2b002b883bccbb2f33ce

# Diff at Tue, 29 Apr 2025 08:19:21 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 303211044
- current block number: 303211044

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"interact","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"validate","to":"0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      issuedPermissions:
-        [{"permission":"interact","to":"0xffE86271e68A0365d71B86b101Fc8CA5546E7E77","description":"Add/remove batchPosters (Sequencers).","via":[]},{"permission":"sequence","to":"0xffE86271e68A0365d71B86b101Fc8CA5546E7E77","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
    }
```

Generated with discovered.json: 0x4076e613b65e06b76aa8481c6941c05dc9d28f37

# Diff at Tue, 18 Mar 2025 08:15:00 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 303211044
- current block number: 303211044

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract Caldera Multisig 1 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      name:
-        "Caldera Multisig"
+        "Caldera Multisig 1"
    }
```

Generated with discovered.json: 0xdc56eff74eb24d565e6bd2586773dbac93b6b9d8

# Diff at Thu, 06 Mar 2025 14:24:34 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@454ef41fea41bcea030780b23fd1f11519ff78d2 block: 303211044
- current block number: 303211044

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0x1b13e07600db737023f4d624ddbfa8805ddb2829

# Diff at Thu, 06 Mar 2025 09:39:15 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 303211044
- current block number: 303211044

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0x37e60F80d921dc5E7f501a7130F31f6548dBa564","0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0x91591BB66075BCfF94AA128B003134165C3Ab83a"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0xd581d5bf3169ebb43e26f9bb937c4fe2a68abc3d

# Diff at Tue, 04 Mar 2025 10:40:28 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 303211044
- current block number: 303211044

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      sinceBlock:
+        172197973
    }
```

```diff
    contract OneStepProver0 (0x0B851CA3b2f92Ad257283C38d95dC3Ded917300F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        285923886
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        172197973
    }
```

```diff
    contract OneStepProverMath (0x1fE9a7F654e8c7d0c63f0182ccBff91a0Ef68716) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        285923896
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        172197973
    }
```

```diff
    contract GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sinceBlock:
+        172197986
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        172197973
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        172197973
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        172197973
    }
```

```diff
    contract OneStepProofEntry (0x44fBCc2210BdC537f36bc9B98aCd3b63CC8f712c) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        285923906
    }
```

```diff
    contract QuoteVerifier (0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote.
      sinceBlock:
+        277848126
    }
```

```diff
    contract ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sinceBlock:
+        172197986
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      sinceBlock:
+        187813903
    }
```

```diff
    contract CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      sinceBlock:
+        172197986
    }
```

```diff
    contract OneStepProverMemory (0x8E83dB08E847E4b79CbD1F5E4DE56A9A6e882c6a) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        285923891
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        172197973
    }
```

```diff
    contract ValidatorUtils (0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) {
    +++ description: This contract implements view only utilities for validators.
      sinceBlock:
+        167664692
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      sinceBlock:
+        172197973
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        172197973
    }
```

```diff
    contract OneStepProverHostIo (0xaAe0A2EB9C0fb6C97c095283030d0af635f44d3F) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the [Blobstream DA bridge](https://arbiscan.io/address/0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
      sinceBlock:
+        285923901
    }
```

```diff
    contract EspressoTEEVerifier (0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb) {
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
      sinceBlock:
+        300328531
    }
```

Generated with discovered.json: 0x585eaf19a44690de6e3d1ae1cbc0f966bb0b5031

# Diff at Thu, 27 Feb 2025 11:47:36 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 303211044
- current block number: 303211044

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      name:
-        "L1GatewayRouter"
+        "GatewayRouter"
      displayName:
-        "GatewayRouter"
    }
```

```diff
    contract QuoteVerifier (0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1) {
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote.
      name:
-        "V3QuoteVerifier"
+        "QuoteVerifier"
      displayName:
-        "QuoteVerifier"
    }
```

```diff
    contract ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      name:
-        "L1ERC20Gateway"
+        "ERC20Gateway"
      displayName:
-        "ERC20Gateway"
    }
```

```diff
    contract CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      name:
-        "L1CustomGateway"
+        "CustomGateway"
      displayName:
-        "CustomGateway"
    }
```

Generated with discovered.json: 0xa0df5547b2a032e1a17406ccfa392c468e8e7965

# Diff at Fri, 21 Feb 2025 14:12:37 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 303211044
- current block number: 303211044

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 303211044 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xce468ed336ecac21546980bf0fe901e0cda24029

# Diff at Thu, 06 Feb 2025 11:01:39 GMT:

- chain: arbitrum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@2061023b431baba3e5db4c021fc2fe8a84244dd3 block: 286430025
- current block number: 303211044

## Description

Rari integrates with Espresso TEE. Batch poster was replaced with a new batch poster that runs inside a TEE. The sequencer inbox was updated so that the data posting function also includes an attestation as input, a "quote", that is verified for each batch tx by the EspressoTEEVerifier. The verifier checks this signature that can only originate from inside the TEE and reverts if unsuccessful, meaning that for every batch tx we can be sure it came from the TEE.
From Ethereum POV, there is no change in the external DA checks. The sequencer is still supposed to post to Celestia, and the inbox still checks the commitment has the designated Celesita initial byte (0x63) and length (89). No changes to proof system either.

## Watched changes

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia.
      template:
-        "orbitstack/SequencerInbox_Celestia"
+        "orbitstack/SequencerInbox_Celestia_Espresso"
      sourceHashes.1:
-        "0x7c44d7be0909b7d0aaf2c476c9c337b43f59f311d40469f3e0cc99dc46308b56"
+        "0xe5b0341ccf50d77e60d2ef63d66c4e6c36835a85d9c0f58b35fc728a7cbc1d9c"
      description:
-        "A sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia but does not reference a DA bridge."
+        "The Espresso TEE sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia."
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.to:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
+        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
      issuedPermissions.1.via.1:
-        {"address":"0x003e70B041abb993006C03E56c8515622a02928C"}
      issuedPermissions.1.via.0:
-        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}
      issuedPermissions.1.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
      issuedPermissions.0.permission:
-        "sequence"
+        "interact"
      issuedPermissions.0.to:
-        "0x974533F82B7BADF54Fb91C15f07F3f095e35321C"
+        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
      issuedPermissions.0.description:
-        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
+        "Add/remove batchPosters (Sequencers)."
      values.$implementation:
-        "0xa8968d1dbA3F93FB7412d15F4139C0f63537e9E2"
+        "0x805dc3546d99AfB35EfB261b907679b67A08256e"
      values.$pastUpgrades.4:
+        ["2025-01-31T02:05:35.000Z","0x206804ee59ae4cd1cd13fc2c92c59958f3ecfcf3f210b2d583a6816e3a4a0b10",["0x805dc3546d99AfB35EfB261b907679b67A08256e"]]
      values.$pastUpgrades.3:
+        ["2025-01-29T20:23:12.000Z","0xb59494487d444c465d61f19a4fe9830806da172e2883ae0861c155f3066592a7",["0xE2DdF957261A6d8a96A7eff29C51460707FfbBE5"]]
      values.$upgradeCount:
-        3
+        5
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
      values.batchPosters.0:
-        "0x974533F82B7BADF54Fb91C15f07F3f095e35321C"
+        "0xffE86271e68A0365d71B86b101Fc8CA5546E7E77"
      values.setIsBatchPosterCount:
-        1
+        5
      values.BLOBSTREAM:
+        "0xa8973BDEf20fe4112C920582938EF2F022C911f5"
      values.espressoTEEVerifier:
+        "0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb"
    }
```

```diff
+   Status: CREATED
    contract V3QuoteVerifier (0x4613038C93aF8963dc9E5e46c9fb3cbc68724df1)
    +++ description: The QuoteVerifier contract is used by the EspressoTEEVerifier to verify the validity of the TEE quote.
```

```diff
+   Status: CREATED
    contract EspressoTEEVerifier (0xEe8f0e3BC9c3965460B99D0D2DFBb05c508536fb)
    +++ description: The Espresso TEE verifier is used by the SequencerInbox contract to verify the batch attestations signed by the TEE.
```

## Source code changes

```diff
.../rari/arbitrum/.flat/EspressoTEEVerifier.sol    |  637 +++++
 .../SequencerInbox/SequencerInbox.sol              |  141 +-
 .../rari/arbitrum/.flat/V3QuoteVerifier.sol        | 2547 ++++++++++++++++++++
 3 files changed, 3319 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0xa17f3fb2888edcfb26dd6f8767766d96af24a021

# Diff at Tue, 04 Feb 2025 12:33:57 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 286430025
- current block number: 286430025

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 286430025 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x63729782dddf45505acdc0541899a78e0e7e5577

# Diff at Mon, 20 Jan 2025 11:10:34 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 286430025
- current block number: 286430025

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 286430025 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      directlyReceivedPermissions.9.target:
-        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      directlyReceivedPermissions.9.from:
+        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      directlyReceivedPermissions.8.target:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      directlyReceivedPermissions.8.from:
+        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      directlyReceivedPermissions.7.target:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      directlyReceivedPermissions.7.from:
+        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      directlyReceivedPermissions.6.target:
-        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
      directlyReceivedPermissions.6.from:
+        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
      directlyReceivedPermissions.5.target:
-        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      directlyReceivedPermissions.5.from:
+        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      directlyReceivedPermissions.4.target:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      directlyReceivedPermissions.4.from:
+        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      directlyReceivedPermissions.3.target:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      directlyReceivedPermissions.3.from:
+        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      directlyReceivedPermissions.2.target:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      directlyReceivedPermissions.2.from:
+        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      directlyReceivedPermissions.1.target:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      directlyReceivedPermissions.1.from:
+        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      directlyReceivedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      directlyReceivedPermissions.0.from:
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      directlyReceivedPermissions.2.target:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      directlyReceivedPermissions.2.from:
+        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      directlyReceivedPermissions.1.target:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      directlyReceivedPermissions.1.from:
+        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      directlyReceivedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
      directlyReceivedPermissions.0.from:
+        "0x003e70B041abb993006C03E56c8515622a02928C"
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
      issuedPermissions.2.to:
+        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
      issuedPermissions.2.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.1.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.11.target:
-        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      receivedPermissions.11.from:
+        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
      receivedPermissions.10.target:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      receivedPermissions.10.from:
+        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      receivedPermissions.9.target:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      receivedPermissions.9.from:
+        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      receivedPermissions.8.target:
-        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
      receivedPermissions.8.from:
+        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
      receivedPermissions.7.target:
-        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      receivedPermissions.7.from:
+        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      receivedPermissions.6.target:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      receivedPermissions.6.from:
+        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      receivedPermissions.5.target:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      receivedPermissions.5.from:
+        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      receivedPermissions.4.target:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.4.from:
+        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.3.target:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      receivedPermissions.3.from:
+        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      receivedPermissions.2.target:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      receivedPermissions.2.from:
+        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      receivedPermissions.1.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.1.from:
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.0.target:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.0.from:
+        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      directlyReceivedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      directlyReceivedPermissions.0.from:
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia but does not reference a DA bridge.
      issuedPermissions.1.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.target:
-        "0x974533F82B7BADF54Fb91C15f07F3f095e35321C"
      issuedPermissions.0.to:
+        "0x974533F82B7BADF54Fb91C15f07F3f095e35321C"
      issuedPermissions.0.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

Generated with discovered.json: 0x1fb973a89b70acc953d65ef6a6fdca84b9079c9f

# Diff at Wed, 08 Jan 2025 10:45:01 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@20bf0eaa1dce373e2c004314fef59d2d1bdf5502 block: 286430025
- current block number: 286430025

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 286430025 (main branch discovery), not current.

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      description:
-        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
+        "Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

Generated with discovered.json: 0x4e89616060e833ee7222d66ef38b25deca2186b0

# Diff at Thu, 19 Dec 2024 15:17:21 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4676b49a4cd0a785c6d8fc57d5ad1d10cf53266d block: 279492285
- current block number: 286430025

## Description

Upgrade to ArbOS v32 with [the 'Celestia Nitro 3.2.1' tag](https://github.com/celestiaorg/nitro/releases/tag/v3.2.1-rc.1). This upgrade is mostly to known contracts except for the SequencerInbo and OneStepProverHostIo, of which the former includes a new Celestia header among minor changes but the latter includes references to use Blobstream on Arbitrum as the source of truth for fault proof DA.

## Watched changes

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.$implementation.1:
-        "0x5bc2d4D25446Fa7C51Eefe10e2FdF846bD355A5d"
+        "0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262"
      values.$implementation.0:
-        "0x8470c94a718f062156a4663ea797359E908b5836"
+        "0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42"
      values.$pastUpgrades.2:
+        ["2024-12-18T16:01:31.000Z","0xf6ba2a68694536996ab068340a4b4abc811a9d72c0ad5c2af34ccea6c7a25c88",["0x086Fe1f212A4F311f1e3027A35dE3d45dC4AFA42","0x107B8ff1daeEFc37c27fc794fdb0828A1B5Af262"]]
      values.$upgradeCount:
-        2
+        3
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v32 wasmModuleRoot"
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
+        "0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x32Cb8609A12C6155333adc1594Eb5D4b78701fF7)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (0x40c6d6C9F97FD8390025eBeF5e790CffFd450088)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProver0 (0x6aDA4af3EAFF458cb7851581c3784f43C16b9b8F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia but does not reference a DA bridge.
      template:
-        "orbitstack/SequencerInbox"
+        "orbitstack/SequencerInbox_Celestia"
      sourceHashes.1:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x7c44d7be0909b7d0aaf2c476c9c337b43f59f311d40469f3e0cc99dc46308b56"
      description:
-        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
+        "A sequencer (registered in this contract) can submit transaction batches or commitments here. This version of the SequencerInbox also supports commitments to data that is posted to Celestia but does not reference a DA bridge."
      values.$implementation:
-        "0x305eD6932AbF2e997832C570E467320BbA1491F4"
+        "0xa8968d1dbA3F93FB7412d15F4139C0f63537e9E2"
      values.$pastUpgrades.2:
+        ["2024-12-18T16:01:31.000Z","0xf6ba2a68694536996ab068340a4b4abc811a9d72c0ad5c2af34ccea6c7a25c88",["0xa8968d1dbA3F93FB7412d15F4139C0f63537e9E2"]]
      values.$upgradeCount:
-        2
+        3
      values.sequencerVersion:
-        "0x88"
+        "0x63"
      values.CELESTIA_MESSAGE_HEADER_FLAG:
+        "0x63"
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      values.$implementation:
-        "0x7Eac96FDa155F0cE911d93D540e405e4020B082D"
+        "0xFd7A2567C6b56153f1b0D4FDbCc671d178a971fc"
      values.$pastUpgrades.3:
+        ["2024-12-18T16:01:31.000Z","0xf6ba2a68694536996ab068340a4b4abc811a9d72c0ad5c2af34ccea6c7a25c88",["0xFd7A2567C6b56153f1b0D4FDbCc671d178a971fc"]]
      values.$upgradeCount:
-        3
+        4
      values.osp:
-        "0xF01b22DB890C47774c1E275A68FEE3757Dc72AaA"
+        "0x44fBCc2210BdC537f36bc9B98aCd3b63CC8f712c"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0xAB6D90EC412c4B5Db66e3DefEC32754311b1D91A)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0xF01b22DB890C47774c1E275A68FEE3757Dc72AaA)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x0B851CA3b2f92Ad257283C38d95dC3Ded917300F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0x1fE9a7F654e8c7d0c63f0182ccBff91a0Ef68716)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0x44fBCc2210BdC537f36bc9B98aCd3b63CC8f712c)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x8E83dB08E847E4b79CbD1F5E4DE56A9A6e882c6a)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0xaAe0A2EB9C0fb6C97c095283030d0af635f44d3F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine. This version uses the [Blobstream DA bridge](https://arbiscan.io/address/0xA83ca7775Bc2889825BcDeDfFa5b758cf69e8794) as source of truth for the DA referenced by the fault proof.
```

## Source code changes

```diff
.../OneStepProverHostIo.sol                        | 1312 +++++++++++++++++++-
 .../SequencerInbox/SequencerInbox.sol              |  117 +-
 2 files changed, 1340 insertions(+), 89 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279492285 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xe81f986823a85105c5fd91bb53b4493d38c0c26652d23f76a7405ac889908287:
+        "Celestia Nitro 3.2.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x84f6a18d33645257c2ed73e2a18f252fcae8fda8

# Diff at Thu, 05 Dec 2024 12:02:30 GMT:

- chain: arbitrum
- author: Piotr Szlachciak (<szlachciak.piotr@gmail.com>)
- comparing to: main@f9ded76f7930b0c86788e4c4595d553b165b87d1 block: 279492285
- current block number: 279492285

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279492285 (main branch discovery), not current.

```diff
    contract ValidatorUtils (0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) {
    +++ description: This contract implements view only utilities for validators.
      template:
+        "orbitstack/ValidatorUtils"
      description:
+        "This contract implements view only utilities for validators."
    }
```

Generated with discovered.json: 0x77aed09ff5f43f8e935a45f81fd776d0237b3dbd

# Diff at Fri, 29 Nov 2024 11:28:51 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9776abb8b1f960f6f1ec6ec27558b5eff7eb5b87 block: 279492285
- current block number: 279492285

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 279492285 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0x1f293dfdf2b16ad2c14cf72276a576ea852026f3

# Diff at Fri, 29 Nov 2024 09:41:31 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c60f4ba86fcd7b86d6876d1634b83081095f33d7 block: 275817457
- current block number: 279492285

## Description

Move to discoverydriven data.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 275817457 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      template:
+        "orbitstack/Bridge"
      description:
+        "Escrow contract for the project's gas token (Can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging."
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      template:
-        "orbitstack/RollupProxy"
+        "orbitstack/RollupProxy_fastConfirm"
      issuedPermissions.0.via.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      fieldMeta.minimumAssertionPeriod:
+        {"description":"Minimum time delta between newly created nodes (stateUpdates). This is checked on `stakeOnNewNode()`. Format is number of ETHEREUM blocks, even for L3s. "}
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.0.description:
-        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.IS_HARDCODED_SEQUENCER_BATCH_POSTER:
-        false
    }
```

Generated with discovered.json: 0x7752d046a70b84610ebefb8d8246372dc99ea1cb

# Diff at Mon, 18 Nov 2024 16:54:51 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b54f69b0d6666908da980a31e5f52da87009f1ab block: 271338161
- current block number: 275817457

## Description

Caldera MS member removed.

## Watched changes

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.4:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.3:
-        "0x4919167EA334BE84B1604Cbc82A26A7746D5943e"
+        "0x356000Cec4fC967f8FC372381D983426760A0391"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 4 (75%)"
    }
```

Generated with discovered.json: 0x1a029a4e7515497c38656b25c22fef2403213c62

# Diff at Fri, 15 Nov 2024 08:18:19 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a00c2a67d12a174a45864b549412045028598606 block: 271338161
- current block number: 271338161

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 271338161 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      description:
-        "Central contract defining the access control for upgrading the system contract implementations."
+        "Central contract defining the access control permissions for upgrading the system contract implementations."
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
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
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
-        {"permission":"upgrade","target":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C","delay":0}]}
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
-        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.0:
+        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      template:
+        "orbitstack/Inbox"
      description:
+        "Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds."
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      template:
+        "orbitstack/RollupEventInbox"
      description:
+        "Helper contract sending configuration data over the bridge during the systems initialization."
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      template:
+        "orbitstack/CustomGateway"
      displayName:
+        "CustomGateway"
      description:
+        "Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability."
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.maxTimeVariation.description:
-        "Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."
+        "Settable by the Rollup Owner. Transactions can only be force-included after the `delayBlocks` window (Sequencer-only) has passed."
    }
```

Generated with discovered.json: 0x57ee31699ef8257bc209c1692eb74f19e657cfb1

# Diff at Tue, 05 Nov 2024 15:59:33 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5e6ce51851b57187ccdd52c4944a82e2a8ab1e88 block: 269950572
- current block number: 271338161

## Description

Upgrade to ArbOS 32, matched by shapes.

## Watched changes

```diff
-   Status: DELETED
    contract OneStepProverMemory (0x0aE035b3aAFFd8419d043920635Fe9CAdf179615)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.2:
-        "0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"
+        "0x7ee21b18b2e18c636bfafc08ff72692cc43302b2599ba75f0abad67282866dd5"
      sourceHashes.1:
-        "0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e"
+        "0x9349e73cbc2d2b818c1d79711574ba210b56249d8d3845bc78c776caf8f8ff42"
      values.$implementation.1:
-        "0xD92D49e8A2230E2C7a73c3ff4Df1AED09dA32a07"
+        "0x5bc2d4D25446Fa7C51Eefe10e2FdF846bD355A5d"
      values.$implementation.0:
-        "0xc326D023758d7D212d529D1E58D7f271CAe49fcf"
+        "0x8470c94a718f062156a4663ea797359E908b5836"
      values.$pastUpgrades.1:
+        ["2024-11-04T20:14:34.000Z","0x3da8ef35136e3b37f5b7ea453a773a9a22a9195d2fac287a5b30ebac420f1357",["0x8470c94a718f062156a4663ea797359E908b5836","0x5bc2d4D25446Fa7C51Eefe10e2FdF846bD355A5d"]]
      values.$upgradeCount:
-        1
+        2
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
-        "ArbOS v10.2 wasmModuleRoot"
+        "ArbOS v32 wasmModuleRoot"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x0754e09320c381566cc0449904c377a52bd34a6b9404432e80afd573b67f7b17"
+        "0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39"
      values.anyTrustFastConfirmer:
+        "0x0000000000000000000000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (0x8D90460169D34d34a441F765A246a3C7f54C77C1)
    +++ description: None
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x08792f333db7e8a060c38033f92e3fc10c30e2648c56fc49c7460ee1c94343a0"
+        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
      values.$implementation:
-        "0x1d182075d07744D71E37f77f1654165f6DAFad08"
+        "0x305eD6932AbF2e997832C570E467320BbA1491F4"
      values.$pastUpgrades.1:
+        ["2024-11-04T19:26:53.000Z","0x2def26eb81ac9d539c866215344b91b71bef86d51fb556eaf6bafd6703e68bb6",["0x305eD6932AbF2e997832C570E467320BbA1491F4"]]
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
      values.keySetUpdates:
+        1
      values.postsBlobs:
+        false
      values.reader4844:
+        "0x0000000000000000000000000000000000000000"
      values.TREE_DAS_MESSAGE_HEADER_FLAG:
+        "0x08"
      values.ZERO_HEAVY_MESSAGE_HEADER_FLAG:
+        "0x20"
      template:
+        "orbitstack/SequencerInbox"
      description:
+        "A sequencer (registered in this contract) can submit transaction batches or commitments here."
      fieldMeta:
+        {"maxTimeVariation":{"description":"Settable by the Rollup Owner. Transactions can only be force-included after `delayBlocks` window (Sequencer-only) has passed."}}
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x7e1cd1e10119e118ffaa576ddbe1c0f9810a0859a4bf2f65a4ff596c0ed4183d"
+        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
      values.$implementation:
-        "0x935239e066F4F449D87D600e6d7c1a4F24c50f97"
+        "0x7Eac96FDa155F0cE911d93D540e405e4020B082D"
      values.$pastUpgrades.2:
+        ["2024-11-04T20:14:34.000Z","0x3da8ef35136e3b37f5b7ea453a773a9a22a9195d2fac287a5b30ebac420f1357",["0x7Eac96FDa155F0cE911d93D540e405e4020B082D"]]
      values.$pastUpgrades.1:
+        ["2024-11-04T19:26:53.000Z","0x2def26eb81ac9d539c866215344b91b71bef86d51fb556eaf6bafd6703e68bb6",["0xa24eF25c521d7927c11d7Da940b4B63e0E9575C6"]]
      values.$upgradeCount:
-        1
+        3
      values.osp:
-        "0xD16048EC58016FAbaC4d4E4C1203e49c0d9090E4"
+        "0xF01b22DB890C47774c1E275A68FEE3757Dc72AaA"
      template:
+        "orbitstack/ChallengeManager"
      description:
+        "Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor."
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (0xD16048EC58016FAbaC4d4E4C1203e49c0d9090E4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProver0 (0xd49141eB2c63D210b70542D6CE8453b049aab03A)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (0xF07A4a947E1ca7B9e46D99Dbe625C30f5b60C706)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x32Cb8609A12C6155333adc1594Eb5D4b78701fF7)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x40c6d6C9F97FD8390025eBeF5e790CffFd450088)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x6aDA4af3EAFF458cb7851581c3784f43C16b9b8F)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xAB6D90EC412c4B5Db66e3DefEC32754311b1D91A)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xF01b22DB890C47774c1E275A68FEE3757Dc72AaA)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

## Source code changes

```diff
.../ChallengeManager/ChallengeManager.sol          | 404 ++++++---
 .../OneStepProofEntry.sol                          | 485 ++++++++--
 .../{.flat@269950572 => .flat}/OneStepProver0.sol  | 765 +++++++++++-----
 .../OneStepProverHostIo.sol                        | 999 +++++++++++++++++----
 .../OneStepProverMath.sol                          |  65 +-
 .../OneStepProverMemory.sol                        | 315 +++++--
 .../RollupProxy/RollupAdminLogic.1.sol             | 370 +++++---
 .../RollupProxy/RollupUserLogic.2.sol              | 415 ++++++---
 .../SequencerInbox/SequencerInbox.sol              | 662 ++++++++++----
 9 files changed, 3374 insertions(+), 1106 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 269950572 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","target":"0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"}
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      directlyReceivedPermissions.1.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.3:
+        {"permission":"upgrade","target":"0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C","delay":0}]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "propose"
      issuedPermissions.2.target:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
+        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
      issuedPermissions.2.via.0:
-        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C","delay":0}
      issuedPermissions.1.permission:
-        "propose"
+        "configure"
      issuedPermissions.1.target:
-        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.1.via.0:
+        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C","delay":0,"description":"can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."}
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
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
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]}
      receivedPermissions.10.target:
-        "0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"
+        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      receivedPermissions.9.target:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
      receivedPermissions.8.target:
-        "0x91591BB66075BCfF94AA128B003134165C3Ab83a"
+        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
      receivedPermissions.7.target:
-        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
+        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      receivedPermissions.6.target:
-        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
+        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      receivedPermissions.5.target:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      receivedPermissions.4.target:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.4.via.1:
-        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}
      receivedPermissions.4.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.3.target:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      receivedPermissions.3.via.1:
+        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}
      receivedPermissions.3.via.0.address:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x003e70B041abb993006C03E56c8515622a02928C"
      receivedPermissions.2.target:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      receivedPermissions.1.target:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.0.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
      receivedPermissions.0.via.1:
-        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}
      receivedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.0.description:
+        "can pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability and DACs, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

Generated with discovered.json: 0x8483bbf95a3ed8086bc55eb5f4385fe61e98fd9b

# Diff at Fri, 01 Nov 2024 15:08:38 GMT:

- chain: arbitrum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 267471405
- current block number: 269950572

## Description

Discovery refresh to apply template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267471405 (main branch discovery), not current.

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      template:
+        "orbitstack/Outbox"
      description:
+        "Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1."
    }
```

Generated with discovered.json: 0x799ea2de949f357bd146de637e52bdec75f9af48

# Diff at Tue, 29 Oct 2024 13:22:22 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 267471405
- current block number: 267471405

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267471405 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      fieldMeta.confirmPeriodBlocks.description:
-        "Challenge period. (Number of blocks until a node is confirmed)."
+        "Challenge period. (Number of ETHEREUM blocks until a node is confirmed, even for L3s)."
    }
```

Generated with discovered.json: 0x476206ca2de2b2a9c02432c4ba3ca164224941eb

# Diff at Tue, 29 Oct 2024 08:53:39 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd2750779d294ea31d352eac7a7f2e0e655f6440 block: 267471405
- current block number: 267471405

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267471405 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x2623C144B4d167f70893f6A8968B98c89a6C5F97","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"},{"permission":"upgrade","target":"0x37e60F80d921dc5E7f501a7130F31f6548dBa564","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x8bE956aB42274056ef4471BEb211b33e258b7324","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0x91591BB66075BCfF94AA128B003134165C3Ab83a","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0xA436f1867adD490BF1530c636f2FB090758bB6B3","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]},{"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"upgrade","target":"0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"}
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.2.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.2.via.0:
+        {"address":"0x139C5A235632EDdad741ff380112B3161d31a21C","delay":0}
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x2623C144B4d167f70893f6A8968B98c89a6C5F97","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x2e988Ea0873C9d712628F0bf38DAFdE754927C89","via":[{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x37e60F80d921dc5E7f501a7130F31f6548dBa564","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x8bE956aB42274056ef4471BEb211b33e258b7324","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0x91591BB66075BCfF94AA128B003134165C3Ab83a","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0xA436f1867adD490BF1530c636f2FB090758bB6B3","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]},{"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"},{"address":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x139C5A235632EDdad741ff380112B3161d31a21C"}]
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      issuedPermissions.1.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.1.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.1.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      issuedPermissions.0.via.1:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      issuedPermissions.0.via.0.address:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

Generated with discovered.json: 0x7b457920c5a448e5d77f24880d1e1d83bef20eea

# Diff at Mon, 28 Oct 2024 14:09:03 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@846d03afee15838cf7b18315c02ebdb6a2071f6c block: 267471405
- current block number: 267471405

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 267471405 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      values.executors:
+        ["0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"]
    }
```

Generated with discovered.json: 0xa31d20a0657aedb9b13ef4c749400632a603edc3

# Diff at Fri, 25 Oct 2024 10:04:32 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e7501f424c0cea9b5438386ee76e509448999836 block: 262310038
- current block number: 267471405

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 262310038 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"permission":"upgrade","target":"0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"},{"permission":"upgrade","target":"0x2623C144B4d167f70893f6A8968B98c89a6C5F97"},{"permission":"upgrade","target":"0x37e60F80d921dc5E7f501a7130F31f6548dBa564"},{"permission":"upgrade","target":"0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"},{"permission":"upgrade","target":"0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"},{"permission":"upgrade","target":"0x8bE956aB42274056ef4471BEb211b33e258b7324"},{"permission":"upgrade","target":"0x91591BB66075BCfF94AA128B003134165C3Ab83a"},{"permission":"upgrade","target":"0xA436f1867adD490BF1530c636f2FB090758bB6B3"},{"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C"},{"permission":"upgrade","target":"0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"},{"permission":"upgrade","target":"0x2623C144B4d167f70893f6A8968B98c89a6C5F97"},{"permission":"upgrade","target":"0x37e60F80d921dc5E7f501a7130F31f6548dBa564"},{"permission":"upgrade","target":"0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"},{"permission":"upgrade","target":"0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"},{"permission":"upgrade","target":"0x8bE956aB42274056ef4471BEb211b33e258b7324"},{"permission":"upgrade","target":"0x91591BB66075BCfF94AA128B003134165C3Ab83a"},{"permission":"upgrade","target":"0xA436f1867adD490BF1530c636f2FB090758bB6B3"},{"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"}]
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
      receivedPermissions.10:
+        {"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xA436f1867adD490BF1530c636f2FB090758bB6B3","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0x91591BB66075BCfF94AA128B003134165C3Ab83a","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0x8bE956aB42274056ef4471BEb211b33e258b7324","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x37e60F80d921dc5E7f501a7130F31f6548dBa564","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x2623C144B4d167f70893f6A8968B98c89a6C5F97","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","via":[{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]}
      receivedPermissions.0.target:
-        "0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      receivedPermissions.0.via:
+        [{"address":"0x003e70B041abb993006C03E56c8515622a02928C"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x003e70B041abb993006C03E56c8515622a02928C"}]
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      issuedPermissions.1.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.1.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
      issuedPermissions.0.via.0:
+        {"address":"0x003e70B041abb993006C03E56c8515622a02928C","delay":0}
    }
```

Generated with discovered.json: 0x1b2ae9f1407ebbf42be863a39963a76cdfac21db

# Diff at Wed, 23 Oct 2024 14:37:01 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9cc37d16a5f0b172bb41f98d8a970963e5ca4afb block: 262310038
- current block number: 262310038

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 262310038 (main branch discovery), not current.

```diff
    contract OneStepProverMemory (0x0aE035b3aAFFd8419d043920635Fe9CAdf179615) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMemory"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
-   Status: DELETED
    contract ValidatorWalletCreator (0x0cB25fa1Bb1b12Ef908c09FD2d3C34f16F455DB3)
    +++ description: None
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: Central contract defining the access control for upgrading the system contract implementations.
      template:
+        "orbitstack/UpgradeExecutor"
      description:
+        "Central contract defining the access control for upgrading the system contract implementations."
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      description:
-        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
+        "Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators)."
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C","via":[]}
      issuedPermissions.1.permission:
-        "validate"
+        "propose"
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65"
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "ArbOS v10.2 wasmModuleRoot"
+        "0x0754e09320c381566cc0449904c377a52bd34a6b9404432e80afd573b67f7b17"
+++ description: ArbOS version derived from known wasmModuleRoots.
      values.arbOsFromWmRoot:
+        "ArbOS v10.2 wasmModuleRoot"
      fieldMeta.arbOsFromWmRoot:
+        {"description":"ArbOS version derived from known wasmModuleRoots."}
      fieldMeta.setValidatorCount:
+        {"description":"Increments on each Validator change."}
      fieldMeta.challenges:
+        {"description":"Emitted on createChallenge() in RollupUserLogic."}
    }
```

```diff
-   Status: DELETED
    contract  (0x492c6278fea6b249F3A03672Ea1242fd6295fedA)
    +++ description: None
```

```diff
    contract OneStepProofEntry (0xD16048EC58016FAbaC4d4E4C1203e49c0d9090E4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProofEntry"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProver0 (0xd49141eB2c63D210b70542D6CE8453b049aab03A) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProver0"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

```diff
    contract OneStepProverMath (0xF07A4a947E1ca7B9e46D99Dbe625C30f5b60C706) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      template:
+        "orbitstack/OneStepProverMath"
      description:
+        "One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine."
    }
```

Generated with discovered.json: 0x61fdc61f3925777fded220b70c2d74e184c92788

# Diff at Mon, 21 Oct 2024 12:51:41 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 262310038
- current block number: 262310038

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 262310038 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      descriptions:
-        ["Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."]
      description:
+        "Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs."
    }
```

Generated with discovered.json: 0xb0d9ef37856c8281f805e65b4adb2d03f07a9ecd

# Diff at Mon, 21 Oct 2024 11:13:29 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 262310038
- current block number: 262310038

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 262310038 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x20C6be2A0429A82a7bF113905a29d36CF6753B10"]
      values.$pastUpgrades.0.1:
-        ["0x20C6be2A0429A82a7bF113905a29d36CF6753B10"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x74faA20aE77FFAb036369b24066Cc5d4251900D2"]
      values.$pastUpgrades.0.1:
-        ["0x74faA20aE77FFAb036369b24066Cc5d4251900D2"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x532Ba80626DF9042353fa9509A66a25eE90fc51B"]
      values.$pastUpgrades.0.1:
-        ["0x532Ba80626DF9042353fa9509A66a25eE90fc51B"]
+        "0x55f5bdbceb2bf6779c46e60ffeaaeee6e1273aa3741b1179337a62acc0b3167a"
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades.0.2:
+        ["0xc326D023758d7D212d529D1E58D7f271CAe49fcf","0xD92D49e8A2230E2C7a73c3ff4Df1AED09dA32a07"]
      values.$pastUpgrades.0.1:
-        ["0xc326D023758d7D212d529D1E58D7f271CAe49fcf","0xD92D49e8A2230E2C7a73c3ff4Df1AED09dA32a07"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"]
      values.$pastUpgrades.0.1:
-        ["0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"]
      values.$pastUpgrades.0.1:
-        ["0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xcc6DcB3FaA2436270E696994f326426B76A9f731"]
      values.$pastUpgrades.0.1:
-        ["0xcc6DcB3FaA2436270E696994f326426B76A9f731"]
+        "0x55f5bdbceb2bf6779c46e60ffeaaeee6e1273aa3741b1179337a62acc0b3167a"
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"]
      values.$pastUpgrades.0.1:
-        ["0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"]
+        "0x55f5bdbceb2bf6779c46e60ffeaaeee6e1273aa3741b1179337a62acc0b3167a"
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"]
      values.$pastUpgrades.0.1:
-        ["0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x1d182075d07744D71E37f77f1654165f6DAFad08"]
      values.$pastUpgrades.0.1:
-        ["0x1d182075d07744D71E37f77f1654165f6DAFad08"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x935239e066F4F449D87D600e6d7c1a4F24c50f97"]
      values.$pastUpgrades.0.1:
-        ["0x935239e066F4F449D87D600e6d7c1a4F24c50f97"]
+        "0xfc9b3973815b82226b0df5c0db23edf854e2ff768a745792e2c27f31b36798c2"
    }
```

Generated with discovered.json: 0x8d20e1f7457f9f6a2376a3d753fed9e31a9def73

# Diff at Wed, 16 Oct 2024 11:44:28 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 262310038
- current block number: 262310038

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 262310038 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions.1:
+        {"permission":"validate","target":"0xeCebCfC101c3a1c4dB99902cE1Df914dCAd50a65","via":[]}
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.0.target:
-        "0x003e70B041abb993006C03E56c8515622a02928C"
+        "0x974533F82B7BADF54Fb91C15f07F3f095e35321C"
    }
```

Generated with discovered.json: 0xc8af8fc4b37904ded3812ceb87deb22a269ef371

# Diff at Mon, 14 Oct 2024 10:59:02 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 262310038
- current block number: 262310038

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 262310038 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      sourceHashes:
+        ["0xf944f88083f41ff959fefbdcd6fc3ae633692b072b8497fb14cbdd843eded490"]
    }
```

```diff
    contract OneStepProverMemory (0x0aE035b3aAFFd8419d043920635Fe9CAdf179615) {
    +++ description: None
      sourceHashes:
+        ["0x731b4466319a83c95ce227d1a6c85aa03864f5d2bed03bda186843033a8b8d61"]
    }
```

```diff
    contract ValidatorWalletCreator (0x0cB25fa1Bb1b12Ef908c09FD2d3C34f16F455DB3) {
    +++ description: None
      sourceHashes:
+        ["0x4ef3473c840bed3b4c6258271a494794c1545f0d0f13c6a386d1e39e6180d67c"]
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"]
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x9aa08a5801ef32353cbf88ebb6d778d6a9502187dea541e243cec49c41420f32"]
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x61cc407871b0c56af41887c99354633d150e4586f0a6d237c6efd10966b17bd7"]
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      sourceHashes:
+        ["0xb8da0b3748daac768860783e8555198fd2d1bbdffb775b81557a7124890c7eca","0x8b48118fe606012c0dcac2ccc1821785935aec89fab8f219f47b32c482b0017e","0xef94a66bd5339efd18fb9ca1f8031482e7ef7bbe6c5a0a10fae254ab83712406"]
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x99872d99b7163c705118e0a168f99728c3c7089581779077707271cdaad30be3"]
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0xcd37abd5bdcc8c37cbf37dcfa4889d5b238388344d913b3a48914f659e0d627b"]
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x12b277cae4866b3d1f1772fcb7f861dc23247452179f0736c9dbe7012f6c14f6"]
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0x8d9e1660cd96605e8727f611f7b96ef82ad6cd8a76db94cd253b74cddd1c6bce"]
    }
```

```diff
    contract OneStepProverHostIo (0x8D90460169D34d34a441F765A246a3C7f54C77C1) {
    +++ description: None
      sourceHashes:
+        ["0x0a8f8db8198082757cc8145891c633c20ed4313dab05beab40618258e534a1e8"]
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x28eec040eca7563195b19e22e11429d0f977820bfb60ac52e567ffde3c92cf77"]
    }
```

```diff
    contract ValidatorUtils (0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) {
    +++ description: None
      sourceHashes:
+        ["0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"]
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x08792f333db7e8a060c38033f92e3fc10c30e2648c56fc49c7460ee1c94343a0"]
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      sourceHashes:
+        ["0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67","0x7e1cd1e10119e118ffaa576ddbe1c0f9810a0859a4bf2f65a4ff596c0ed4183d"]
    }
```

```diff
    contract OneStepProofEntry (0xD16048EC58016FAbaC4d4E4C1203e49c0d9090E4) {
    +++ description: None
      sourceHashes:
+        ["0xf3479c667d20b1c17ea2573dc7fe09e4315a3e20bc09d31bc92603520cc962cc"]
    }
```

```diff
    contract OneStepProver0 (0xd49141eB2c63D210b70542D6CE8453b049aab03A) {
    +++ description: None
      sourceHashes:
+        ["0x20330713abbbcf0219ef7d1c0aa3a6ede1b421f14c9d21b25c973e54fb75f5df"]
    }
```

```diff
    contract OneStepProverMath (0xF07A4a947E1ca7B9e46D99Dbe625C30f5b60C706) {
    +++ description: None
      sourceHashes:
+        ["0xb2555ede3dfe7d6df28bd96d12a0113b658c213c7ce4e34fa539df7497bc51a1"]
    }
```

Generated with discovered.json: 0xa2538d0d6d95152989aaa8f93e53b2199fc78fe1

# Diff at Thu, 10 Oct 2024 09:45:40 GMT:

- chain: arbitrum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@cb5ff535ffc194baf7396bd6db8232883e2ad088 block: 257934615
- current block number: 262310038

## Description

Signer changes in Caldera MS.

## Watched changes

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.4:
+        "0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.3:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "0x4919167EA334BE84B1604Cbc82A26A7746D5943e"
      values.$members.2:
-        "0x4919167EA334BE84B1604Cbc82A26A7746D5943e"
+        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.1:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "0xbf853295743511e8DC5F03809d209C33fC136d24"
      values.$members.0:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
      values.multisigThreshold:
-        "3 of 4 (75%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x4718f46c9cfba9b9d4904742822dfbaf428cbd7f

# Diff at Tue, 01 Oct 2024 11:12:57 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 257934615
- current block number: 257934615

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 257934615 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x20C6be2A0429A82a7bF113905a29d36CF6753B10"]]]
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x74faA20aE77FFAb036369b24066Cc5d4251900D2"]]]
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:28.000Z",["0x532Ba80626DF9042353fa9509A66a25eE90fc51B"]]]
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0xc326D023758d7D212d529D1E58D7f271CAe49fcf","0xD92D49e8A2230E2C7a73c3ff4Df1AED09dA32a07"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x198792E7e60688FEeB0b89f0ABD3b85953Dd05Cd"]]]
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x73D3a5E535cBF98B9b5Ff7fEb8EC26e61FCEC4b7"]]]
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:28.000Z",["0xcc6DcB3FaA2436270E696994f326426B76A9f731"]]]
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:28.000Z",["0x0987F33E1d59ECcedbDd6356ED34F06dd7baDcF8"]]]
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x84Cf78b9573daDb2FBa3028e49e0B5F785134360"]]]
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x1d182075d07744D71E37f77f1654165f6DAFad08"]]]
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-01-20T02:02:25.000Z",["0x935239e066F4F449D87D600e6d7c1a4F24c50f97"]]]
    }
```

Generated with discovered.json: 0xa0f4ede5d37c72843c2dfba45e8aefcd49525996

# Diff at Fri, 27 Sep 2024 15:34:20 GMT:

- chain: arbitrum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@4cb14cc1bdc343d171a7988f9f91f11edbf568a8 block: 256798281
- current block number: 257934615

## Description

Config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 256798281 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      usedTypes.0.arg.0x184884e1eb9fefdc158f6c8ac912bb183bf3cf83f0090317e0bc4ac5860baa39:
+        "ArbOS v32 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x4dd77bd22bcfe00a9ad4a44139763c4a6ad3a105

# Diff at Tue, 24 Sep 2024 08:15:14 GMT:

- chain: arbitrum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@d3382cfb14234950671011f2a61630973cab3e07 block: 225981507
- current block number: 256798281

## Description

Caldera MS on Arbi: 1 signer changed.

## Watched changes

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$members.3:
-        "0xB2a5970fB30dc34AD65c914db855766ea62f1f41"
+        "0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "0x4919167EA334BE84B1604Cbc82A26A7746D5943e"
      values.$members.1:
-        "0x4919167EA334BE84B1604Cbc82A26A7746D5943e"
+        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.0:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "0xbf853295743511e8DC5F03809d209C33fC136d24"
    }
```

Generated with discovered.json: 0x1905705acf81b4890c0e7beeb7e42d6ccfcd0098

# Diff at Sun, 01 Sep 2024 08:47:10 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bee35b6cff7c52634ae8667cbb331e18ad4ec17a block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
+++ description: Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions.
      values.wasmModuleRoot:
-        "0x0754e09320c381566cc0449904c377a52bd34a6b9404432e80afd573b67f7b17"
+        "ArbOS v10.2 wasmModuleRoot"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0xbb9d58e9527566138b682f3a207c0976d5359837f6e330f4017434cca983ff41":"ArbOS v1-rc1 wasmModuleRoot","0x9d68e40c47e3b87a8a7e6368cc52915720a6484bb2f47ceabad7e573e3a11232":"ArbOS v2.1 wasmModuleRoot","0x53c288a0ca7100c0f2db8ab19508763a51c7fd1be125d376d940a65378acaee7":"ArbOS v3 wasmModuleRoot","0x588762be2f364be15d323df2aa60ffff60f2b14103b34823b6f7319acd1ae7a3":"ArbOS v3.1 wasmModuleRoot","0xcfba6a883c50a1b4475ab909600fa88fc9cceed9e3ff6f43dccd2d27f6bd57cf":"ArbOS v3.2 wasmModuleRoot","0xa24ccdb052d92c5847e8ea3ce722442358db4b00985a9ee737c4e601b6ed9876":"ArbOS v4 wasmModuleRoot","0x1e09e6d9e35b93f33ed22b2bc8dc10bbcf63fdde5e8a1fb8cc1bcd1a52f14bd0":"ArbOS v5 wasmModuleRoot","0x3848eff5e0356faf1fc9cafecb789584c5e7f4f8f817694d842ada96613d8bab":"ArbOS v6 wasmModuleRoot","0x53dd4b9a3d807a8cbb4d58fbfc6a0857c3846d46956848cae0a1cc7eca2bb5a8":"ArbOS v7 wasmModuleRoot","0x2b20e1490d1b06299b222f3239b0ae07e750d8f3b4dedd19f500a815c1548bbc":"ArbOS v7.1 wasmModuleRoot","0xd1842bfbe047322b3f3b3635b5fe62eb611557784d17ac1d2b1ce9c170af6544":"ArbOS v9 wasmModuleRoot","0x6b94a7fc388fd8ef3def759297828dc311761e88d8179c7ee8d3887dc554f3c3":"ArbOS v10 wasmModuleRoot","0xda4e3ad5e7feacb817c21c8d0220da7650fe9051ece68a3f0b1c5d38bbb27b21":"ArbOS v10.1 wasmModuleRoot","0x0754e09320c381566cc0449904c377a52bd34a6b9404432e80afd573b67f7b17":"ArbOS v10.2 wasmModuleRoot","0xf559b6d4fa869472dabce70fe1c15221bdda837533dfd891916836975b434dec":"ArbOS v10.3 wasmModuleRoot","0xf4389b835497a910d7ba3ebfb77aa93da985634f3c052de1290360635be40c4a":"ArbOS v11 wasmModuleRoot","0x68e4fe5023f792d4ef584796c84d710303a5e12ea02d6e37e2b5e9c4332507c4":"ArbOS v11.1 wasmModuleRoot","0x8b104a2e80ac6165dc58b9048de12f301d70b02a0ab51396c22b4b4b802a16a4":"ArbOS v20 wasmModuleRoot","0xb0de9cb89e4d944ae6023a3b62276e54804c242fd8c4c2d8e6cc4450f5fa8b1b":"ArbOS v30 wasmModuleRoot","0x260f5fa5c3176a856893642e149cf128b5a8de9f828afec8d11184415dd8dc69":"ArbOS v31 wasmModuleRoot"}}]
    }
```

Generated with discovered.json: 0x7551e6a24298a448dc23970f2cc8540cd1b38e15

# Diff at Fri, 30 Aug 2024 08:06:20 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      receivedPermissions.9.via:
-        []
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
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x202c82def1e609e7e87848a4275a11bf58620d43

# Diff at Fri, 23 Aug 2024 09:57:17 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xf51a4817e9e18c3fb0a82a5a13f1a3bc541e2212

# Diff at Wed, 21 Aug 2024 13:25:41 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@63cb0bd5d55a6dfae0e2e22590983dd8344be4a3 block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      values.dacKeyset.blsSignatures:
+        ["YAeDrpnsDZsKv0V5I5tcYA5z/PZaJuRA4qpki9y8x/bBV15fKHfMHv3Nyn2gBbBbtBjzXZKDCk4Q7mLMfFakukCyPyJSWB9vIczaCFaY1PjUMc//pY9x5VcTauBVhAKx5BZmQ398qhs+fqtEfZ3OgUQMYLvkim1uJ9tidMOnEo+wgWMDZAuMkXoO7BFdMzr8dBkpLjQYP9AYjPYphAERMiUoRuK8/mrXygNrokw2/RrthAH7qlt9eugYrRgIoy8hbgezFeIpVxKYTeuICu2TDV7XJk0oci4CIFSCCdD6X4gTiqbUFETjzthryj4va/GL8hc7MOkf4mPFeFHvzLTXCeh+0SSOOaH9onG0zgVvqEU5ZI6ddqiLMnGwjiJwJ52Efg=="]
    }
```

Generated with discovered.json: 0x3731b5562c1ca5fdfd4aabff761c885a360dfe23

# Diff at Wed, 21 Aug 2024 10:07:40 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x139C5A235632EDdad741ff380112B3161d31a21C","0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","0x2623C144B4d167f70893f6A8968B98c89a6C5F97","0x37e60F80d921dc5E7f501a7130F31f6548dBa564","0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","0x8bE956aB42274056ef4471BEb211b33e258b7324","0x91591BB66075BCfF94AA128B003134165C3Ab83a","0xA436f1867adD490BF1530c636f2FB090758bB6B3","0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C","via":[]},{"permission":"upgrade","target":"0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","via":[]},{"permission":"upgrade","target":"0x2623C144B4d167f70893f6A8968B98c89a6C5F97","via":[]},{"permission":"upgrade","target":"0x37e60F80d921dc5E7f501a7130F31f6548dBa564","via":[]},{"permission":"upgrade","target":"0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","via":[]},{"permission":"upgrade","target":"0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","via":[]},{"permission":"upgrade","target":"0x8bE956aB42274056ef4471BEb211b33e258b7324","via":[]},{"permission":"upgrade","target":"0x91591BB66075BCfF94AA128B003134165C3Ab83a","via":[]},{"permission":"upgrade","target":"0xA436f1867adD490BF1530c636f2FB090758bB6B3","via":[]},{"permission":"upgrade","target":"0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF","via":[]}]
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"]}
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x2e988Ea0873C9d712628F0bf38DAFdE754927C89","via":[]}]
    }
```

```diff
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x139C5A235632EDdad741ff380112B3161d31a21C","via":[]}]
    }
```

```diff
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

```diff
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x003e70B041abb993006C03E56c8515622a02928C","via":[]}]
    }
```

Generated with discovered.json: 0xf4c7de4e63faa0e95375faaf8fabc87536305ac6

# Diff at Fri, 09 Aug 2024 12:03:47 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      assignedPermissions.upgrade.8:
-        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
+        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
      assignedPermissions.upgrade.6:
-        "0xA436f1867adD490BF1530c636f2FB090758bB6B3"
+        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
      assignedPermissions.upgrade.5:
-        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
+        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
      assignedPermissions.upgrade.4:
-        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
+        "0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6"
      assignedPermissions.upgrade.3:
-        "0x139C5A235632EDdad741ff380112B3161d31a21C"
+        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
      assignedPermissions.upgrade.2:
-        "0x37e60F80d921dc5E7f501a7130F31f6548dBa564"
+        "0x2623C144B4d167f70893f6A8968B98c89a6C5F97"
      assignedPermissions.upgrade.1:
-        "0x8bE956aB42274056ef4471BEb211b33e258b7324"
+        "0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0"
      assignedPermissions.upgrade.0:
-        "0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6"
+        "0x139C5A235632EDdad741ff380112B3161d31a21C"
    }
```

Generated with discovered.json: 0x4a8453a62c7fc12e782d443529e018fd6be64469

# Diff at Fri, 09 Aug 2024 10:13:47 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x139C5A235632EDdad741ff380112B3161d31a21C","0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","0x2623C144B4d167f70893f6A8968B98c89a6C5F97","0x37e60F80d921dc5E7f501a7130F31f6548dBa564","0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","0x8bE956aB42274056ef4471BEb211b33e258b7324","0x91591BB66075BCfF94AA128B003134165C3Ab83a","0xA436f1867adD490BF1530c636f2FB090758bB6B3","0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"]
      assignedPermissions.upgrade:
+        ["0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6","0x8bE956aB42274056ef4471BEb211b33e258b7324","0x37e60F80d921dc5E7f501a7130F31f6548dBa564","0x139C5A235632EDdad741ff380112B3161d31a21C","0x2623C144B4d167f70893f6A8968B98c89a6C5F97","0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0","0xA436f1867adD490BF1530c636f2FB090758bB6B3","0x91591BB66075BCfF94AA128B003134165C3Ab83a","0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6","0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF"]
    }
```

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"]
      assignedPermissions.upgrade:
+        ["0x2e988Ea0873C9d712628F0bf38DAFdE754927C89"]
    }
```

```diff
    contract Caldera Multisig (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      values.$multisigThreshold:
-        "3 of 4 (75%)"
      values.getOwners:
-        ["0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A","0x4919167EA334BE84B1604Cbc82A26A7746D5943e","0x356000Cec4fC967f8FC372381D983426760A0391","0xB2a5970fB30dc34AD65c914db855766ea62f1f41"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A","0x4919167EA334BE84B1604Cbc82A26A7746D5943e","0x356000Cec4fC967f8FC372381D983426760A0391","0xB2a5970fB30dc34AD65c914db855766ea62f1f41"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 4 (75%)"
    }
```

Generated with discovered.json: 0x20f3c50552659ed011da4be3c62d336825b82a6c

# Diff at Tue, 30 Jul 2024 11:17:22 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 225981507
- current block number: 225981507

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 225981507 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    +++ description: Manages rollup components, list of Stakers and Validators. Entry point for Validators creating new Rollup Nodes (state commits) and Challengers submitting fraud proofs.
      fieldMeta:
+        {"confirmPeriodBlocks":{"description":"Challenge period. (Number of blocks until a node is confirmed)."},"wasmModuleRoot":{"description":"Root hash of the WASM module used for execution, like a fingerprint of the L2 logic. Can be associated with ArbOS versions."}}
    }
```

Generated with discovered.json: 0x5465f341f7b7aa6a63ebf9ecba0d04be5c822285

# Diff at Tue, 11 Jun 2024 12:32:57 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4b482f34b787e8546115b599d38d66643fc47a24 block: 216538110
- current block number: 220728802

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 216538110 (main branch discovery), not current.

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      values.maxTimeVariation:
-        [5760,48,86400,3600]
+        {"delayBlocks":5760,"futureBlocks":48,"delaySeconds":86400,"futureSeconds":3600}
    }
```

Generated with discovered.json: 0xf4333c87d49f3dd17aadb8228ce984c5c5117ffd

# Diff at Thu, 30 May 2024 08:40:04 GMT:

- chain: arbitrum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@8465affce30f3ceba1fcd6e8fe7a47fd51c7c62f block: 213233578
- current block number: 216538110

## Description

The Admin EOA is removed, Caldera MS is the only upgrade executor.

## Watched changes

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      values.accessControl.EXECUTOR_ROLE.members.1:
-        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0xBA739a061291E9aec6422BdAD3E9D48d4f7aA552"
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

Generated with discovered.json: 0xf6c4a97980541fc70a3ad7b3ee2b52fa9338e04f

# Diff at Mon, 20 May 2024 15:20:30 GMT:

- chain: arbitrum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@97bea89f161f8e4e9ebb3b4ef7fb3fcb3f90924f block: 211899420
- current block number: 213233578

## Description

Discovery of Molten L3 by Caldera showed that `0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF` is likely a Caldera Multisig.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 211899420 (main branch discovery), not current.

```diff
    contract UpgradeExecutorMemberGnosisSafeL2 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF) {
    +++ description: None
      name:
-        "UpgradeExecutorMemberGnosisSafeL2"
+        "Caldera Multisig"
    }
```

Generated with discovered.json: 0x7245a07dfe953ecc4b697834241e5f6b302ccc1e

# Diff at Thu, 25 Apr 2024 21:21:55 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2f1b03dc8e8dfe5c4e9bc475f6f9be6019a2af1c block: 198865244
- current block number: 204795680

## Description

A new UpgradeExecutor member was added (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF).
It's a "3 of 4" GnosisSafe.

## Watched changes

```diff
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    +++ description: None
      values.accessControl.EXECUTOR_ROLE.members.1:
+        "0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF"
    }
```

```diff
+   Status: CREATED
    contract UpgradeExecutorMemberGnosisSafeL2 (0x6FD149B3d41fd860B9Da1A6fE54e902eF41F68BF)
    +++ description: None
```

## Source code changes

```diff
.../implementation/contracts/GnosisSafe.sol        | 422 +++++++++++++++++++++
 .../implementation/contracts/GnosisSafeL2.sol      |  86 +++++
 .../implementation/contracts/base/Executor.sol     |  27 ++
 .../contracts/base/FallbackManager.sol             |  53 +++
 .../implementation/contracts/base/GuardManager.sol |  50 +++
 .../contracts/base/ModuleManager.sol               | 133 +++++++
 .../implementation/contracts/base/OwnerManager.sol | 149 ++++++++
 .../implementation/contracts/common/Enum.sol       |   8 +
 .../contracts/common/EtherPaymentFallback.sol      |  13 +
 .../contracts/common/SecuredTokenTransfer.sol      |  35 ++
 .../contracts/common/SelfAuthorized.sol            |  16 +
 .../contracts/common/SignatureDecoder.sol          |  36 ++
 .../implementation/contracts/common/Singleton.sol  |  11 +
 .../contracts/common/StorageAccessible.sol         |  47 +++
 .../contracts/external/GnosisSafeMath.sol          |  54 +++
 .../contracts/interfaces/ISignatureValidator.sol   |  20 +
 .../implementation/meta.txt                        |   2 +
 .../proxy/GnosisSafeProxy.sol                      | 159 ++++++++
 .../proxy/meta.txt                                 |   2 +
 19 files changed, 1323 insertions(+)
```

Generated with discovered.json: 0x58d524aecf6116a452095502141368395422d8e5

# Diff at Fri, 08 Mar 2024 11:14:21 GMT:

- chain: arbitrum
- author: torztomasz (<tomasz.torz@l2beat.com>)
- comparing to: main@f09f798ebd2ae57f4c76e08114d608edf0a51c7b block: 176692309
- current block number: 188309907

## Description

The ArbitrumDACKeysetHandler has been changed in a way to make values more readable. No values were changed inside smart contracts, only the handler.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 176692309 (main branch discovery), not current.

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    +++ description: None
      values.dacKeyset.threshold:
-        1
      values.dacKeyset.keyCount:
-        1
      values.dacKeyset.requiredSignatures:
+        1
      values.dacKeyset.membersCount:
+        1
    }
```

Generated with discovered.json: 0xa08f831bc81ba1e8dad6f27521784d8cb90e1c41

# Diff at Fri, 02 Feb 2024 11:06:01 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@d4d9bc19cc4a1e4baaadb947f4ad7e44e6c21ac9 block: 175360077
- current block number: 176692309

## Description

Discover the `dacKeyset`.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 175360077 (main branch discovery), not current.

```diff
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
      unverified:
-        true
      derivedName:
-        ""
+        "RollupProxy"
    }
```

```diff
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
      values.dacKeyset:
+        {"threshold":1,"keyCount":1}
      values.sequencerVersion:
+        "0x88"
    }
```

```diff
+   Status: CREATED
    contract L1GatewayRouter (0x2623C144B4d167f70893f6A8968B98c89a6C5F97) {
    }
```

```diff
+   Status: CREATED
    contract L1ERC20Gateway (0x46406c88285AD9BE2fB23D9aD96Cb578d824cAb6) {
    }
```

```diff
+   Status: CREATED
    contract L1CustomGateway (0x8bE956aB42274056ef4471BEb211b33e258b7324) {
    }
```

Generated with discovered.json: 0x051400056af9aa68473df479ec67cf59fdd332a9

# Diff at Mon, 29 Jan 2024 10:52:51 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 175360077

## Description

Add RARI chain config.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (0x003e70B041abb993006C03E56c8515622a02928C) {
    }
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0x0aE035b3aAFFd8419d043920635Fe9CAdf179615) {
    }
```

```diff
+   Status: CREATED
    contract ValidatorWalletCreator (0x0cB25fa1Bb1b12Ef908c09FD2d3C34f16F455DB3) {
    }
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x139C5A235632EDdad741ff380112B3161d31a21C) {
    }
```

```diff
+   Status: CREATED
    contract Bridge (0x255f80Ef2F09FCE0944faBb292b8510F01316Cf0) {
    }
```

```diff
+   Status: CREATED
    contract RollupProxy (0x2e988Ea0873C9d712628F0bf38DAFdE754927C89) {
    }
```

```diff
+   Status: CREATED
    contract Inbox (0x37e60F80d921dc5E7f501a7130F31f6548dBa564) {
    }
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0x3bC4894370dE0Aa304ed717c2e01866c46F1CEa6) {
    }
```

```diff
+   Status: CREATED
    contract  (0x492c6278fea6b249F3A03672Ea1242fd6295fedA) {
    }
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x8D90460169D34d34a441F765A246a3C7f54C77C1) {
    }
```

```diff
+   Status: CREATED
    contract Outbox (0x91591BB66075BCfF94AA128B003134165C3Ab83a) {
    }
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x9e83136d4B3AD04C766591EA51712F9aEa3194C0) {
    }
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xA436f1867adD490BF1530c636f2FB090758bB6B3) {
    }
```

```diff
+   Status: CREATED
    contract ChallengeManager (0xa9064FebD91E9Ab4c49C8989926Cada18bc9C8FF) {
    }
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xD16048EC58016FAbaC4d4E4C1203e49c0d9090E4) {
    }
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0xd49141eB2c63D210b70542D6CE8453b049aab03A) {
    }
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xF07A4a947E1ca7B9e46D99Dbe625C30f5b60C706) {
    }
```

