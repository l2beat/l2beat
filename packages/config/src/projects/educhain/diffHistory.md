Generated with discovered.json: 0x1df0d8898a44b89451c6baf21b25d9098a27ae03

# Diff at Fri, 04 Dec 2026 11:27:42 GMT:

- id: 52117803
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1796161680
- current timestamp: 1796161680

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796161680 (main branch discovery), not current.

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      unknownControl:
+        {"unaccountedFields":["allowedDelayedInboxList","allowedOutboxList","inboxHistory","nativeToken","outboxHistory","rollup","sequencerInbox"]}
    }
```

```diff
    contract ERC20Gateway (arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","inbox","l2BeaconProxyFactory","router"]}
    }
```

```diff
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      unknownControl:
+        {"unaccountedFields":["bridge","sequencerInbox"]}
    }
```

```diff
    contract Outbox (arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract EdgeChallengeManager (arb1:0xaaEEAcf6bcCc50E46af95464696BB269848eaAfd) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      unknownControl:
+        {"unaccountedFields":["assertionChain","excessStakeReceiver","oneStepProofEntry","stakeToken"]}
    }
```

```diff
    contract RollupProxy (arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      unknownControl:
+        {"unaccountedFields":["bridge","challengeManager","inbox","loserStakeEscrow","outbox","rollupEventInbox","sequencerInbox","stakeToken","validatorWalletCreator"]}
    }
```

```diff
    contract RollupEventInbox (arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      unknownControl:
+        {"unaccountedFields":["bridge","rollup"]}
    }
```

```diff
    contract GatewayRouter (arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","defaultGateway","inbox","owner"]}
    }
```

```diff
    contract CustomGateway (arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) [orbitstack/CustomGateway] {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      unknownControl:
+        {"unaccountedFields":["counterpartGateway","inbox","owner","router"]}
    }
```

Generated with discovered.json: 0xee4bab612d99da5c7ab2b521e706cbae439dbda5

# Diff at Tue, 01 Dec 2026 21:50:54 GMT:

- id: 9c36655c
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6c708b9586d5375deff170e55b5f84951cadd4d block: 1794868398
- current timestamp: 1796161680

## Description

Conduit Multisig 2: member added; threshold 4/10 → 4/11.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "arb1:0x0653A0Cc6D1Bca2d33dC5278cFEfEE7Cb2d764e7"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x5b79179dc02a312bc4114625955ee22293c88b59

# Diff at Mon, 16 Nov 2026 22:35:04 GMT:

- id: f86ca5c5
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@33953ebfd29755f915c8500adce5cced0fbc9449 block: 1792490842
- current timestamp: 1794868398

## Description

Conduit Multisig 2: member removed; threshold 4/11 → 4/10.

## Watched changes

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      values.$members.9:
-        "arb1:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x4e38c35ac69ca2a33fd1c98accb0428ac9354831

# Diff at Tue, 20 Oct 2026 10:08:43 GMT:

- id: 6ad09a3e
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1789570509
- current timestamp: 1792490842

## Description

RollupProxy: ArbOS v51 → v61 wasm module root, executed by Conduit Multisig 2 through the UpgradeExecutor.

## Watched changes

```diff
    contract RollupProxy (arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D) [orbitstack/RollupProxyBoLD] {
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

Generated with discovered.json: 0xcf74f5328746d54591fa0bd0cbb8ac06e166b548

# Diff at Fri, 16 Oct 2026 09:37:46 GMT:

- id: 8647cdec
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1789570509
- current timestamp: 1789570509

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789570509 (main branch discovery), not current.

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) [orbitstack/Bridge] {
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
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Outbox (arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.rollup:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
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
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract EdgeChallengeManager (arb1:0xaaEEAcf6bcCc50E46af95464696BB269848eaAfd) [orbitstack/EdgeChallengeManager] {
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract RollupProxy (arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D) [orbitstack/RollupProxyBoLD] {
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
    contract RollupEventInbox (arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract GatewayRouter (arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) [orbitstack/GatewayRouter] {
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

Generated with discovered.json: 0x1244b6d6d32d6113c80a871794b45996fecb93e6

# Diff at Sun, 04 Oct 2026 05:55:32 GMT:

- id: 20214140
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1789570509
- current timestamp: 1789570509

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789570509 (main branch discovery), not current.

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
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
    contract RollupProxy (arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D) [orbitstack/RollupProxyBoLD] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
      fieldMeta.confirmPeriodBlocks.severity:
+        "HIGH"
    }
```

Generated with discovered.json: 0xa74592ef2f948321d15cedd9a3374158d3301b91

# Diff at Tue, 29 Sep 2026 17:49:55 GMT:

- id: 4872ff16
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1788816897
- current timestamp: 1789570509

## Description

Upgrade to the BoLD dispute protocol (nitro-contracts v3.1.0) and ArbOS v51 "Dia", executed by Conduit Multisig 2 via the UpgradeExecutor.

RollupProxy replaced by a BoLD rollup (`isPostBoLD: true`). Validator whitelist stays enabled; validators 2 → 1: EduFastConfirmerMultisig removed as validator, kept as `anyTrustFastConfirmer`. Stake token ETH → WETH. `minimumAssertionPeriod` 10 → 75. `validatorAfkBlocks` 45818 → 2^50. `challengeGracePeriodBlocks` set to 14400.

ChallengeManager replaced by EdgeChallengeManager: 1 big-step level, 0.01 WETH stake on big-step and small-step edges.

Bridge, Inbox, Outbox, RollupEventInbox and SequencerInbox upgraded. SequencerInbox: `isDelayBufferable: true` with buffer at max.

OneStepProvers and OneStepProofEntry replaced. ValidatorUtils removed.

## Watched changes

```diff
-   Status: DELETED
    contract ChallengeManager (arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb) [orbitstack/ChallengeManager]
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x44eab8a1244ce0ae33674b88b4211d02a3f4d060cf9a7791854f3263c039813a"
+        "0xcf23a1556783b1256851289ed1e962cbab0633dca95bc20654f016b52c1d4fae"
      values.$implementation:
-        "arb1:0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
+        "arb1:0x31127A9c0308d8E3F6db5158a14aD674f22946d7"
      values.$pastUpgrades.2:
+        ["2026-09-08T12:29:04.000Z","0x82bbd98ed358f383b6808a90279593027627aeb61fce7a842fe67898f2c7b658",["arb1:0x31127A9c0308d8E3F6db5158a14aD674f22946d7"]]
      values.$upgradeCount:
-        2
+        3
      values.rollup:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      implementationNames.arb1:0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd:
-        "ERC20Bridge"
      implementationNames.arb1:0x31127A9c0308d8E3F6db5158a14aD674f22946d7:
+        "ERC20Bridge"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverHostIo (arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4) [orbitstack/OneStepProverHostIo]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProver0 (arb1:0x54E0923782b701044444De5d8c3A45aC890b0881) [orbitstack/OneStepProver0]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0xb33f29d585cf178f81b64440ee9a3c598cd398ad18d2b3c6dc6c711eaf63d5e4"
+        "0x03939c3cbd6c108ea9a077f61bb7ec6c3254fe21911bf5dfdb3c0efcb636e796"
      values.$implementation:
-        "arb1:0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"
+        "arb1:0x08b1395a2Ee51073d6B9ebF9E97FBeb09dcAcAf1"
      values.$pastUpgrades.2:
+        ["2026-09-08T12:29:04.000Z","0x82bbd98ed358f383b6808a90279593027627aeb61fce7a842fe67898f2c7b658",["arb1:0x08b1395a2Ee51073d6B9ebF9E97FBeb09dcAcAf1"]]
      values.$upgradeCount:
-        2
+        3
      implementationNames.arb1:0xD87f160f8c414d834cBDd9477c3D8c3ad1802255:
-        "ERC20Inbox"
      implementationNames.arb1:0x08b1395a2Ee51073d6B9ebF9E97FBeb09dcAcAf1:
+        "ERC20Inbox"
    }
```

```diff
    contract Outbox (arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sourceHashes.1:
-        "0x3073f29910dee50069a001fb20e58cca3dcc1b3c8da4b91809af2dd356ef0c8c"
+        "0xb9f7bc73978fab23b0df754fac230d706fee0d774d97b8533b62b3014d5561a8"
      values.$implementation:
-        "arb1:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
+        "arb1:0x99761fAc22FcE23498F8004ac4025F822fEdce95"
      values.$pastUpgrades.1:
+        ["2026-09-08T12:29:04.000Z","0x82bbd98ed358f383b6808a90279593027627aeb61fce7a842fe67898f2c7b658",["arb1:0x99761fAc22FcE23498F8004ac4025F822fEdce95"]]
      values.$upgradeCount:
-        1
+        2
      values.rollup:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      implementationNames.arb1:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0:
-        "ERC20Outbox"
      implementationNames.arb1:0x99761fAc22FcE23498F8004ac4025F822fEdce95:
+        "ERC20Outbox"
    }
```

```diff
-   Status: DELETED
    contract ValidatorUtils (arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b) [orbitstack/ValidatorUtils]
    +++ description: This contract implements view only utilities for validators.
```

```diff
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","role":".owner","via":[{"address":"arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}]}
      receivedPermissions.1.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.1.via.0:
-        {"address":"arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}
      receivedPermissions.1.role:
-        "admin"
+        ".owner"
      receivedPermissions.1.from:
-        "arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.7:
+        {"permission":"upgrade","from":"arb1:0xaaEEAcf6bcCc50E46af95464696BB269848eaAfd","role":"admin","via":[{"address":"arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"},{"address":"arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}]}
      receivedPermissions.8.from:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
    }
```

```diff
    contract ProxyAdmin (arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.0:
-        {"permission":"upgrade","from":"arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb","role":"admin"}
      directlyReceivedPermissions.6:
+        {"permission":"upgrade","from":"arb1:0xaaEEAcf6bcCc50E46af95464696BB269848eaAfd","role":"admin"}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.from:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      directlyReceivedPermissions.2.from:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
    }
```

```diff
    EOA (arb1:0x92D81CCc020E18C748f17178a71A7300d60c8816) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer","via":[{"address":"arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      receivedPermissions.1.role:
-        ".validators"
+        ".anyTrustFastConfirmer"
      receivedPermissions.1.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      receivedPermissions.1.from:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      receivedPermissions.2.role:
-        ".validators"
+        ".getValidators"
      receivedPermissions.2.from:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x38fab1c44903c11839e1113e339b7268b07f99808721133182f57fdd891be63a"
+        "0xd9d7945b3c909d8777cc1798e1b56051640a57595cc65064235a913104f4e9e9"
      values.$implementation:
-        "arb1:0x7be08B013de2b23a6329De51C4994f841dcE1a10"
+        "arb1:0xC08A4543b011fd4f1EfC9e26521F4e157433b3b1"
      values.$pastUpgrades.2:
+        ["2026-09-08T12:29:04.000Z","0x82bbd98ed358f383b6808a90279593027627aeb61fce7a842fe67898f2c7b658",["arb1:0xC08A4543b011fd4f1EfC9e26521F4e157433b3b1"]]
      values.$upgradeCount:
-        2
+        3
+++ severity: HIGH
      values.rollup:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      values.feeTokenPricer:
+        "arb1:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.isDelayBufferable:
+        true
      implementationNames.arb1:0x7be08B013de2b23a6329De51C4994f841dcE1a10:
-        "SequencerInbox"
      implementationNames.arb1:0xC08A4543b011fd4f1EfC9e26521F4e157433b3b1:
+        "SequencerInbox"
    }
```

```diff
-   Status: DELETED
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm]
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
    contract RollupEventInbox (arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sourceHashes.1:
-        "0x88c3a2fa81cad2f98a156402c78de0fc804b2a1866ea4f449aa90ae92ceabc6c"
+        "0x30d86d66b2eba9a29c67fd3a446f636d4d7835b6d679dab61a2cfc6e10b97b23"
      values.$implementation:
-        "arb1:0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb"
+        "arb1:0x9fD20D42Cf52B1A0dEf8e95AD8d2E92B58ECa51B"
      values.$pastUpgrades.1:
+        ["2026-09-08T12:29:04.000Z","0x82bbd98ed358f383b6808a90279593027627aeb61fce7a842fe67898f2c7b658",["arb1:0x9fD20D42Cf52B1A0dEf8e95AD8d2E92B58ECa51B"]]
      values.$upgradeCount:
-        1
+        2
+++ severity: HIGH
      values.rollup:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
      implementationNames.arb1:0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb:
-        "ERC20RollupEventInbox"
      implementationNames.arb1:0x9fD20D42Cf52B1A0dEf8e95AD8d2E92B58ECa51B:
+        "ERC20RollupEventInbox"
    }
```

```diff
-   Status: DELETED
    contract OneStepProofEntry (arb1:0xD89d54007079071cBA859127318b9F34eeB78049) [orbitstack/OneStepProofEntry]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
-   Status: DELETED
    contract OneStepProverMath (arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4) [orbitstack/OneStepProverMath]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
    contract EduFastConfirmerMultisig (arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0:
-        {"permission":"interact","from":"arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer"}
      directlyReceivedPermissions.1.role:
-        ".validators"
+        ".anyTrustFastConfirmer"
      directlyReceivedPermissions.1.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      directlyReceivedPermissions.1.from:
-        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D"
    }
```

```diff
-   Status: DELETED
    contract OneStepProverMemory (arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) [orbitstack/OneStepProverMemory]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (arb1:0x18Cc27B3a95a6FdEf9EAA391eff28F48F42fFe3F) [orbitstack/OneStepProverHostIo]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (arb1:0x583F8BA007580c83EFB4B02C66694096cD5c56d1) [orbitstack/OneStepProverMemory]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (arb1:0x61006c8566fac9a3315F646dA4624C00BbCF15E4) [orbitstack/OneStepProofEntry]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (arb1:0x78B101eC9736c4Ab06b0833f01Fd4c011f7CA612) [orbitstack/OneStepProver0]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EdgeChallengeManager (arb1:0xaaEEAcf6bcCc50E46af95464696BB269848eaAfd) [orbitstack/EdgeChallengeManager]
    +++ description: Contract that implements the main challenge protocol logic of the fraud proof system.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (arb1:0xB08Ca18499389ABfDF7b14b09BD2Bd4d56D7fbbb) [orbitstack/OneStepProverMath]
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract RollupProxy (arb1:0xC92793985e0026583Dc70aBDFBa167b1932b834D) [orbitstack/RollupProxyBoLD]
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new assertions (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both called Validators).
```

## Source code changes

```diff
.../Bridge/ERC20Bridge.sol                         |  423 +-
 .../ChallengeManager.sol => /dev/null              | 1389 ------
 .../EdgeChallengeManager/EdgeChallengeManager.sol  | 3859 +++++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              |   18 +-
 .../Inbox/ERC20Inbox.sol                           |  816 +++-
 .../OneStepProofEntry.sol                          |  679 +--
 .../{.flat@1788816897 => .flat}/OneStepProver0.sol |  553 +--
 .../OneStepProverHostIo.sol                        |  696 +--
 .../OneStepProverMath.sol                          |  152 +-
 .../OneStepProverMemory.sol                        |  472 ++-
 .../Outbox/ERC20Outbox.sol                         |  252 +-
 .../RollupEventInbox/ERC20RollupEventInbox.sol     |  832 +++-
 .../RollupProxy/RollupAdminLogic.1.sol             | 4192 ++++++++++--------
 .../RollupProxy/RollupProxy.p.sol                  | 1844 +++++---
 .../RollupProxy/RollupUserLogic.2.sol              | 4432 +++++++++++---------
 .../SequencerInbox/SequencerInbox.sol              | 1227 ++++--
 .../ValidatorUtils.sol => /dev/null                | 1464 -------
 17 files changed, 13747 insertions(+), 9553 deletions(-)
```

Generated with discovered.json: 0xb25aa212df5151ce93257e4e3fd23891f4f86015

# Diff at Wed, 23 Sep 2026 05:46:13 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1788816897
- current timestamp: 1788816897

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816897 (main branch discovery), not current.

```diff
    contract ProxyAdmin (arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x8712975866be72fadf38eeb8e1afef6ebf77b41f

# Diff at Mon, 21 Sep 2026 11:23:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1788816897
- current timestamp: 1788816897

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816897 (main branch discovery), not current.

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      fieldMeta.sequencerInbox:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"allowListEnabled":{"severity":"HIGH"},"sequencerInbox":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract Outbox (arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      fieldMeta:
+        {"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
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
    contract RollupEventInbox (arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      fieldMeta:
+        {"rollup":{"severity":"HIGH"},"bridge":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OneStepProofEntry (arb1:0xD89d54007079071cBA859127318b9F34eeB78049) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      fieldMeta:
+        {"proverMem":{"severity":"HIGH"},"proverMath":{"severity":"HIGH"},"proverHostIo":{"severity":"HIGH"},"prover0":{"severity":"HIGH"}}
    }
```

```diff
    contract GatewayRouter (arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      fieldMeta:
+        {"whitelist":{"severity":"HIGH"},"router":{"severity":"HIGH"},"inbox":{"severity":"HIGH"},"counterpartGateway":{"severity":"HIGH"},"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xc6d2175acdae3759098f49878f302a69eb5d0c1e

# Diff at Fri, 18 Sep 2026 10:24:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1788816897
- current timestamp: 1788816897

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816897 (main branch discovery), not current.

```diff
    contract ChallengeManager (arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      critical:
+        true
    }
```

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract ERC20Gateway (arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      critical:
+        true
    }
```

```diff
    contract OneStepProver0 (arb1:0x54E0923782b701044444De5d8c3A45aC890b0881) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      critical:
+        true
    }
```

```diff
    contract Outbox (arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) [orbitstack/Outbox] {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      critical:
+        true
      fieldMeta:
+        {"executors":{"severity":"LOW"}}
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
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
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm] {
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
    contract RollupEventInbox (arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) [orbitstack/RollupEventInbox] {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      critical:
+        true
    }
```

```diff
    contract OneStepProofEntry (arb1:0xD89d54007079071cBA859127318b9F34eeB78049) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract GatewayRouter (arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMath (arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

```diff
    contract OneStepProverMemory (arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      critical:
+        true
    }
```

Generated with discovered.json: 0xba1117cda824f26801315e7df423379f71fea5dd

# Diff at Mon, 07 Sep 2026 21:36:03 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e97c778bc0927037cecd6f24f2fb42b7a1703e60 block: 1787668968
- current timestamp: 1788816897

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

Generated with discovered.json: 0x02f6dea1eb9662a788fa4f8f23830d11ac64c8b7

# Diff at Tue, 25 Aug 2026 14:43:55 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bba6c9e66ca2dd99590b6f233fe8f6509dc767a0 block: 1785409703
- current timestamp: 1787668968

## Description

Config-related: the shared wasmModuleRoot type map gained the ArbOS v61 label. No onchain changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785409703 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc10cd7ec6acaf1c441a3f6bd0900ad20f15855ba775a96f1939118cbc629dc97:
+        "ArbOS v61 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x75727a3746cf348ff89d5b69bf0d32373eb2da48

# Diff at Thu, 30 Jul 2026 11:09:28 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fb0b50e4a7f7900d17e186f908b2b3ca3e977527 block: 1777390972
- current timestamp: 1785409703

## Description

Upgrade control moved from Gelato Multisig to Conduit Multisig 2. Sequencer/batch posting and fast-confirming validator keys rotated, the DAC keyset changed to 1 member, and `minimumAssertionPeriod` dropped 75 -> 10 blocks.

## Watched changes

```diff
-   Status: DELETED
    EOA  (arb1:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682)
    +++ description: None
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
      values.executors.0:
-        "arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56"
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      values.batchPosters.0:
-        "arb1:0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
+        "arb1:0xfB61f6Dff37F794eE56D9A1Cf4BB73f189E92399"
      values.dacKeyset.membersCount:
-        2
+        1
      values.dacKeyset.blsSignatures.0:
-        "YApRbu7H+AjeSIWZR9hor58IOyQQpMegfJZMOkxC/gdFNlGHiA4TuWZJYSlrme4dRgwze1tWGj/6gCBnmAEVAK0NU/BhNU7icU7/75If8uRz90tDlvo8xS4PGprjMRxQQANowPGZeGzeJY2sm8M2hsy5dwSQ095tox9dejriKW4+VyKlQa/CuqcbBk88EDQ64xTizu+wv9bf7pN3ZJ4Unz8A3AhLG5vEni2d4XsL2m53+HbMvrNAqa0PJWL9b1GPbQSlrbx+L3FdlX2XAwhTUoko1CnXGEqlGRBK16PXLlpGbNi45PV3wH4DMI6Rw9hWYhPH3d6eBuBc0CdNr037/NbzhPlP4zewn9RevvTPw2j0xMjdMpxCneOjo1d9vOsgJg=="
      values.dacKeyset.blsSignatures.1:
-        "YBGnBBd06sp05xER/T35yyrDaoydq8Gb5cLoQ7gy01PJGaHWLOTLep9G7RsKOuuxPRAwq7EkQhsNOOQcPgCVgWOzF/JlQ3h0z4LKDEiDyneNzNwECNb6XL/l0rNEtmY4IgHHu79wVCFsMTlhUOQjJfMyPvS4MC5K+ApoqaVJ1rtyXHy5Oh7Czs7HeEn/iXs1mRX1Q5LCs83IuUjsPTY6E/IO/3UsQFWiSNkEDzrbwoeNds0y/aAFII1Qij0AALumkBafe1hE+wuMxoEnIZmQKlR3Whxg8t4xl80QyHyYnNr2RPXq7ma7kDhX2mN/XBgyBAaf8U8qICxq/DVjMaS3dpjpwqjoXf/eFKKTRsG8x1WZRQsriPAXy1nN7QkjDKpbYQ=="
+        "YBhPN6Tq6nXoJS041bPwKYcDeU1Y84s1URBM4MJHKup49TzNB/23scWwhETSvpAl1RnMwh0S/Z+LZ8UGFWlLYmquyJi5weYTsMF6rChTnuZnqY4I1zQZPemy5hK0sIJDlQaqb/llv/8ujT5q3p4DhBLXZ3eIUMcXs4j7F+QMNZyO87mbTnrulLiPfZbAno1SKg8k2Q76fbNPQs76GK4aseCPeA5hPguvjijDIqDVK5Ffz/PhQ6nap8K6UlApBm+CMBIOmAP9IdMyAVs+wirhgMvR88+JVhoMW9kU3F90bWks78tHYqASrw/lXBFI8TgiGhlvvsmUJAC3dyzjccjMyO0M05JjmM1i8bkAdYuCWRF0KV63rABVXUAFGtKAzrLPpw=="
      values.keySetUpdates:
-        2
+        3
      values.setIsBatchPosterCount:
-        3
+        5
    }
```

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Minimum time delta between newly created nodes (stateUpdates). This is checked on `stakeOnNewNode()`. Format is number of ETHEREUM blocks, even for L3s.
      values.minimumAssertionPeriod:
-        75
+        10
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        9
+        11
      values.validators.0:
+        "arb1:0x92D81CCc020E18C748f17178a71A7300d60c8816"
      values.validators.1:
-        "arb1:0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
    }
```

```diff
-   Status: DELETED
    contract Gelato Multisig (arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) [GnosisSafe]
    +++ description: None
```

```diff
    contract EduFastConfirmerMultisig (arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "arb1:0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+        "arb1:0x92D81CCc020E18C748f17178a71A7300d60c8816"
    }
```

```diff
+   Status: CREATED
    contract Conduit Multisig 2 (arb1:0x79C2abE3eBA9dc119318FdAaA48118e1CDB53F56) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../Gelato Multisig => .flat/Conduit Multisig 2}/GnosisSafeL2.sol         | 0
 .../Gelato Multisig => .flat/Conduit Multisig 2}/GnosisSafeProxy.p.sol    | 0
 2 files changed, 0 insertions(+), 0 deletions(-)
```

Generated with discovered.json: 0xa7f32fbb430fe06e71fc227ac7eafd04d924b507

# Diff at Tue, 09 Jun 2026 12:43:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1777390972
- current timestamp: 1777390972

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390972 (main branch discovery), not current.

```diff
    EOA  (arb1:0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635) {
    +++ description: None
      receivedPermissions.0.permission:
-        "fastconfirm"
+        "interact"
      receivedPermissions.1.permission:
-        "validate"
+        "interact"
      receivedPermissions.2.permission:
-        "validate"
+        "interact"
    }
```

```diff
    EOA  (arb1:0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647) {
    +++ description: None
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract EduFastConfirmerMultisig (arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) [GnosisSafe] {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "fastconfirm"
+        "interact"
      directlyReceivedPermissions.1.permission:
-        "validate"
+        "interact"
    }
```

Generated with discovered.json: 0xa188b920478b0ca759a3ef96347a5e12bbe51587

# Diff at Fri, 22 May 2026 15:42:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1b7024bc804124af9b25421eca5fac952454cb09 block: 1777390972
- current timestamp: 1777390972

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390972 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xc2c02df561d4afaf9a1d6785f70098ec3874765c638e3cb6dbe8d3c83333e14c:
+        "ArbOS v51.1 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xfd6c002d1d2cbf165c321f4919b6a8d408d17937

# Diff at Fri, 15 May 2026 12:35:51 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1777390972
- current timestamp: 1777390972

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390972 (main branch discovery), not current.

```diff
    contract ChallengeManager (arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
+        "0x1eba00857f5477dbcd075b48ce8af9c74d5cb4f93a5e714dd27b3df498737e54"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
+        "0x081875b93df655e91ec23245390ad21db0990c12125dad497f1cbf118501ccc2"
    }
```

```diff
    contract OneStepProver0 (arb1:0x54E0923782b701044444De5d8c3A45aC890b0881) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
+        "0x063a1b3c4451e69f827acd833c42e986c2c617bfaabb13884fb438185b192407"
    }
```

```diff
    EOA  (arb1:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682) {
    +++ description: None
      sourceHashes.0:
-        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
+        "0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"
    }
```

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm] {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sourceHashes.1:
-        "0x689a6510e734cb5e6032f5fca6ce6cb72b6e3af01d74b228d9d2cfd926a25b66"
+        "0x6639f412df425cd0592b0ca4cf5e4ad9d39436f0e7255e83726bb7ac6a9e37b4"
    }
```

```diff
    contract OneStepProofEntry (arb1:0xD89d54007079071cBA859127318b9F34eeB78049) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
+        "0x294155e99018f1d390be420f29ef940f9843f3ce54ed4e515d998653e2ce4293"
    }
```

```diff
    contract OneStepProverMemory (arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
+        "0x9e22e05e7953684e6f00507684bb902908d6d4383b2e82ecdce789027bebc33a"
    }
```

Generated with discovered.json: 0x93b5a185e84cf63367b77e6234e5e58cb325d3a2

# Diff at Fri, 08 May 2026 07:51:16 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777390972
- current timestamp: 1777390972

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390972 (main branch discovery), not current.

```diff
    contract ChallengeManager (arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb) [orbitstack/ChallengeManager] {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sourceHashes.1:
-        "0x1a095768302d7d1c3d02375eaa3341833b4f1aaac707e1c608bce478c87cbf27"
+        "0x8a2753d8b3f1ce86250bd4a4e7e502d04dd36a5a670b519b7510af6b33618693"
    }
```

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) [orbitstack/Bridge] {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x32c73666d391a33c17183e4ab20bcb0f2b925d8a99da436d2ff99c13f403e289"
+        "0x44eab8a1244ce0ae33674b88b4211d02a3f4d060cf9a7791854f3263c039813a"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4) [orbitstack/OneStepProverHostIo] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x2e969e0e83aea53307795f6826413e39bb416a64bc6da18f3a339ffeef444d32"
+        "0xd64745a0edbb2ada69b81d849f2737d7c082d18ca14a715c23c4165e4eecc637"
    }
```

```diff
    contract ERC20Gateway (arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) [orbitstack/ERC20Gateway] {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sourceHashes.1:
-        "0x17c9d8bf5017982cb88ab1d4f22a085c097ab9c7a910fa109fe9e7204840bef8"
+        "0xe51bf51c986c2124e5af39cc6e16ee63de27ee0cfa9b73dc4b10c49a4d994d2f"
    }
```

```diff
    contract OneStepProver0 (arb1:0x54E0923782b701044444De5d8c3A45aC890b0881) [orbitstack/OneStepProver0] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x642d283934aef1189cf62e1bcd34a5081762b33fdd3ec8e823f304f874e48748"
+        "0xdec29538ea8b9a7f83edc119a9fbd3761ab24c5e0b512ecfdecc46dcdefccdc1"
    }
```

```diff
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) [orbitstack/Inbox] {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.1:
-        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
+        "0xb33f29d585cf178f81b64440ee9a3c598cd398ad18d2b3c6dc6c711eaf63d5e4"
    }
```

```diff
    EOA  (arb1:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682) {
    +++ description: None
      sourceHashes.0:
-        "0x41c6ce964a4ef3e910f9ddf78152734dae8d1b1094ffc8334c50249a3b112bbf"
+        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
    }
```

```diff
    contract ValidatorUtils (arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b) [orbitstack/ValidatorUtils] {
    +++ description: This contract implements view only utilities for validators.
      sourceHashes.0:
-        "0xd9b36ec321be937cc727b5bdb0afa0e1a0a28448ef1a202d4f181a01ce57bdc8"
+        "0xebcd95194086ae9c3b9095578172a3192d9d209e5b159956f1d266910d248334"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) [orbitstack/UpgradeExecutor] {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sourceHashes.1:
-        "0xa7ff878cfd433a428d567d3b90fe1df400a048a1af5298f22cd4cd4fc25bdecd"
+        "0x11607080f3c3b6b77778e75183e140bfe8604333e71de324adebee0f02b9dbcc"
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) [orbitstack/SequencerInbox] {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.1:
-        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
+        "0x38fab1c44903c11839e1113e339b7268b07f99808721133182f57fdd891be63a"
    }
```

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) [orbitstack/RollupProxy_fastConfirm] {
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
    contract Gelato Multisig (arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract OneStepProofEntry (arb1:0xD89d54007079071cBA859127318b9F34eeB78049) [orbitstack/OneStepProofEntry] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x96f85480073b58d0e985cd6c68956f4a52f5ed8b2ce751b18868e2e830be3678"
+        "0xb926f057e4fad7ff5b169aeec58691133fd46de25932d8356d3dc28e4e793d3a"
    }
```

```diff
    contract GatewayRouter (arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) [orbitstack/GatewayRouter] {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sourceHashes.1:
-        "0x33422e0ac90902db5dad442b006c9df60e262556d8ad286808d133b5429a3eb0"
+        "0xf536eecfe8b70bf9ba1ea603efcc5ee20c36b0413e4e5258494893cbde454898"
    }
```

```diff
    contract CustomGateway (arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) [orbitstack/CustomGateway] {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      sourceHashes.1:
-        "0xee0b7e8945470e5da2cfe232d3703b0ec005472afd2eb66e4b2534c19f0100d0"
+        "0x533d2e631d62dc72c526e13aab73ccd293f75cc4c136d14fbaefc29709305ad7"
    }
```

```diff
    contract OneStepProverMath (arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4) [orbitstack/OneStepProverMath] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3de1ddc210fe283d7298c5f06879df577c6a475329a206b1928c74d10db656d5"
+        "0xd38b92884347e76d4ce463bc343cbf508eefb150146ed51cb80c2aee8c565122"
    }
```

```diff
    contract EduFastConfirmerMultisig (arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract OneStepProverMemory (arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) [orbitstack/OneStepProverMemory] {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sourceHashes.0:
-        "0x3955092d1dbd80f0910d7782a25da1e3da45533c7890928a1c6c63cbf5def5bf"
+        "0xa163417851e926098130f55736a5b43084164e0070f9647198131e57b45a947d"
    }
```

Generated with discovered.json: 0xbef9c47a9f083e8e9e63f8e8c551dd258d34b3d4

# Diff at Tue, 05 May 2026 10:22:08 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777390972
- current timestamp: 1777390972

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390972 (main branch discovery), not current.

```diff
    contract ChallengeManager (arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract Bridge (arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract OneStepProverHostIo (arb1:0x33c1514Bf90e202d242C299b37C60f908aa206D4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract ERC20Gateway (arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract OneStepProver0 (arb1:0x54E0923782b701044444De5d8c3A45aC890b0881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract Inbox (arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract Outbox (arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract ValidatorUtils (arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b) {
    +++ description: This contract implements view only utilities for validators.
      deployerAddress:
+        "arb1:0x7A9D9dAdDd745897c06e8664E1DC2702B6E6f341"
    }
```

```diff
    contract ProxyAdmin (arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) {
    +++ description: None
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract UpgradeExecutor (arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract SequencerInbox (arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract Gelato Multisig (arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      deployerAddress:
+        "arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
    }
```

```diff
    contract RollupEventInbox (arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract OneStepProofEntry (arb1:0xD89d54007079071cBA859127318b9F34eeB78049) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract GatewayRouter (arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract CustomGateway (arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract OneStepProverMath (arb1:0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

```diff
    contract EduFastConfirmerMultisig (arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      deployerAddress:
+        "arb1:0x3c83a8F0cB2Df6790B1828979e2e181C82e8968E"
    }
```

```diff
    contract OneStepProverMemory (arb1:0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      deployerAddress:
+        "arb1:0xa4b1cd457E5635b64eBc8c5be3a1cA7543F7984D"
    }
```

Generated with discovered.json: 0x44d85802277d5c27659b56c4f620ff8297da31af

# Diff at Tue, 28 Apr 2026 15:45:05 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0695512a70f7175257fb7756eb2008702d3f0dc5 block: 1772118697
- current timestamp: 1777390972

## Description

Gelato Multisig (`arb1:0xBeA2Bc85...`) member rotation on Arbitrum: 4 signers removed (`0x28bB9385`, `0x349f3839`, `0xB65540bB`, `0x5bE3E96C`), 1 added (`0x6a0A93Cd`). Threshold dropped 4→3 and total signers 8→5 (50% → 60%). Same shared multisig as on Ethereum mainnet — see also `ethernity`, `ink`, `lisk`, `everclear`, `reya`.

## Watched changes

```diff
-   Status: DELETED
    EOA  (arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259)
    +++ description: None
```

```diff
    contract Gelato Multisig (arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      values.$members.0:
-        "arb1:0x28bB9385A588EF4747264D19B9A9F1603591680c"
      values.$members.2:
-        "arb1:0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "arb1:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682"
      values.$members.4:
-        "arb1:0x349f3839012DB2271e1BeC68F1668471D175Adb9"
      values.$members.6:
-        "arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
      values.$threshold:
-        4
+        3
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "3 of 5 (60%)"
    }
```

```diff
+   Status: CREATED
    EOA  (arb1:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682)
    +++ description: None
```

Generated with discovered.json: 0x878cfdfa2daa383c1557f6cffa2e5fd2d70b3072

# Diff at Thu, 26 Feb 2026 15:12:41 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@17ff9ba367ef55b34e16f082bde7902f4760911e block: 1756118260
- current timestamp: 1772118697

## Description

An EOA (0xB65540bB) used in educhain's discovery was upgraded to an EIP-7702 EOA with a GelatoDelegation smart account implementation (0x5aF42746). This enables ERC-4337 account abstraction features (validator management, user operations) via Gelato's delegation framework. The entryPoint is set to 0x4337084D (ERC-4337 EntryPoint).

## Watched changes

```diff
    EOA  (arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0xa02612e698cdf0f165e76377b7aefb72b855bf88be73017b1ec214669fc409cf"]
      values:
+        {"$implementation":"arb1:0x5aF42746a8Af42d8a4708dF238C53F1F71abF0E0","eip712Domain":{"fields":"0x0f","name":"GelatoDelegation","version":"0.0.1","chainId":42161,"verifyingContract":"arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"arb1:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108"}
    }
```

Generated with discovered.json: 0x38538752237e291d3edd558ffa4938a30f07528a

# Diff at Mon, 05 Jan 2026 17:44:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c679543996c33dd4145a38ea0d7fccd3b24d8951 block: 1756118260
- current timestamp: 1756118260

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756118260 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x8a7513bf7bb3e3db04b0d982d0e973bcf57bf8b88aef7c6d03dba3a81a56a499:
+        "ArbOS v51 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xa38d77c12cc1deba87e8e7bc3f0b8a616eab27d5

# Diff at Fri, 26 Sep 2025 12:45:18 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec4b16fd723bf2a8625a616c4b3a1119ce79fb29 block: 1756118260
- current timestamp: 1756118260

## Description

add new celestia nitro wasmmoduleroot

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756118260 (main branch discovery), not current.

```diff
    contract RollupProxy (arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0x597de35fc2ee60e5b2840157370d037542d6a4bc587af7f88202636c54e6bd8d:
+        "Celestia Nitro ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0xdac6bd86e006979e78f4278594e83398fe4292ff

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x6e5e16b2f39fd2f2bf6ec9b7da61afe6fce28719

# Diff at Mon, 25 Aug 2025 14:08:42 GMT:

- chain: arbitrum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@ad220cb66b2845d84a69889aeb34f71bc5a0a6b0 block: 1750836613
- current timestamp: 1756118260

## Description

Upgrade to ArbOS v40 wasmModuleRoot.

## Watched changes

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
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

Generated with discovered.json: 0xc95b4beccc75d2264a934a7e9660e970c8b8f65f

# Diff at Mon, 14 Jul 2025 13:11:49 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 350981738
- current block number: 350981738

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 350981738 (main branch discovery), not current.

```diff
    EOA  (0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e) {
    +++ description: None
      address:
-        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
+        "arb1:0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
    }
```

```diff
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      address:
-        "0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
+        "arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
+        "arb1:0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
      values.$pastUpgrades.0.2.0:
-        "0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
+        "arb1:0x5cA988F213EfbCB86ED7e2AACB0C15c91e648f8d"
      values.$pastUpgrades.1.2.0:
-        "0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
+        "arb1:0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED"
      values.bridge:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.osp:
-        "0xD89d54007079071cBA859127318b9F34eeB78049"
+        "arb1:0xD89d54007079071cBA859127318b9F34eeB78049"
      values.resultReceiver:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      values.sequencerInbox:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      implementationNames.0x14dBe58192B60b5207b86c751255B34550Bd12Fb:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED:
-        "ChallengeManager"
      implementationNames.arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x5AA806015FEC88669bF7DAd746BB4ADC1E79BcED:
+        "ChallengeManager"
    }
```

```diff
    EOA  (0x28bB9385A588EF4747264D19B9A9F1603591680c) {
    +++ description: None
      address:
-        "0x28bB9385A588EF4747264D19B9A9F1603591680c"
+        "arb1:0x28bB9385A588EF4747264D19B9A9F1603591680c"
    }
```

```diff
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      address:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
+        "arb1:0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
      values.$pastUpgrades.0.2.0:
-        "0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
+        "arb1:0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
      values.$pastUpgrades.1.2.0:
-        "0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
+        "arb1:0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
      values.activeOutbox:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.0:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+++ description: Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge.
+++ severity: HIGH
      values.allowedDelayedInboxList.1:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+++ description: Can make calls as the bridge, steal all funds.
+++ severity: HIGH
      values.allowedOutboxList.0:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.0:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory.1:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      values.nativeToken:
-        "0xf8173a39c56a554837C4C7f104153A005D284D11"
+        "arb1:0xf8173a39c56a554837C4C7f104153A005D284D11"
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory.0:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      values.rollup:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      values.sequencerInbox:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      implementationNames.0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8:
-        "TransparentUpgradeableProxy"
      implementationNames.0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd:
-        "ERC20Bridge"
      implementationNames.arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd:
+        "ERC20Bridge"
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
    EOA  (0x349f3839012DB2271e1BeC68F1668471D175Adb9) {
    +++ description: None
      address:
-        "0x349f3839012DB2271e1BeC68F1668471D175Adb9"
+        "arb1:0x349f3839012DB2271e1BeC68F1668471D175Adb9"
    }
```

```diff
    contract ERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      address:
-        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
+        "arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x8b73Ef238ADaB31EBC7c05423d243c345241a22f"
+        "arb1:0x8b73Ef238ADaB31EBC7c05423d243c345241a22f"
      values.$pastUpgrades.0.2.0:
-        "0x8b73Ef238ADaB31EBC7c05423d243c345241a22f"
+        "arb1:0x8b73Ef238ADaB31EBC7c05423d243c345241a22f"
      values.counterpartGateway:
-        "0x9E8f79EE5177aBDd76EDfC7D72c8Dc0F16955ae3"
+        "arb1:0x9E8f79EE5177aBDd76EDfC7D72c8Dc0F16955ae3"
      values.inbox:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      values.l2BeaconProxyFactory:
-        "0x44c0da87e4443F275503aB429bEE40fe265b59AF"
+        "arb1:0x44c0da87e4443F275503aB429bEE40fe265b59AF"
      values.router:
-        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
+        "arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0x419e439e5c0B839d6e31d7C438939EEE1A4f4184:
-        "TransparentUpgradeableProxy"
      implementationNames.0x8b73Ef238ADaB31EBC7c05423d243c345241a22f:
-        "L1OrbitERC20Gateway"
      implementationNames.arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x8b73Ef238ADaB31EBC7c05423d243c345241a22f:
+        "L1OrbitERC20Gateway"
    }
```

```diff
    EOA  (0x44c0da87e4443F275503aB429bEE40fe265b59AF) {
    +++ description: None
      address:
-        "0x44c0da87e4443F275503aB429bEE40fe265b59AF"
+        "arb1:0x44c0da87e4443F275503aB429bEE40fe265b59AF"
    }
```

```diff
    EOA  (0x547D0F472309e4239b296D01e03bEDc101241a26) {
    +++ description: None
      address:
-        "0x547D0F472309e4239b296D01e03bEDc101241a26"
+        "arb1:0x547D0F472309e4239b296D01e03bEDc101241a26"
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
    contract Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      address:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"
+        "arb1:0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"
      values.$pastUpgrades.0.2.0:
-        "0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
+        "arb1:0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
      values.$pastUpgrades.1.2.0:
-        "0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"
+        "arb1:0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"
      values.bridge:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.getProxyAdmin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.sequencerInbox:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      implementationNames.0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8:
-        "TransparentUpgradeableProxy"
      implementationNames.0xD87f160f8c414d834cBDd9477c3D8c3ad1802255:
-        "ERC20Inbox"
      implementationNames.arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xD87f160f8c414d834cBDd9477c3D8c3ad1802255:
+        "ERC20Inbox"
    }
```

```diff
    EOA  (0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d) {
    +++ description: None
      address:
-        "0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "arb1:0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
    }
```

```diff
    contract Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      address:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
+        "arb1:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
      values.$pastUpgrades.0.2.0:
-        "0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
+        "arb1:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0"
      values.bridge:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.l2ToL1Sender:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      implementationNames.0x6339965Cb3002f5c746895e4eD895bd775dbfdf9:
-        "TransparentUpgradeableProxy"
      implementationNames.0x302275067251F5FcdB9359Bda735fD8f7A4A54c0:
-        "ERC20Outbox"
      implementationNames.arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x302275067251F5FcdB9359Bda735fD8f7A4A54c0:
+        "ERC20Outbox"
    }
```

```diff
    EOA  (0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2) {
    +++ description: None
      address:
-        "0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
+        "arb1:0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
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
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) {
    +++ description: None
      address:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.owner:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      implementationNames.0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A:
-        "ProxyAdmin"
      implementationNames.arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52) {
    +++ description: None
      address:
-        "0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
+        "arb1:0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      address:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.$pastUpgrades.0.2.0:
-        "0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
+        "arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1"
      values.accessControl.ADMIN_ROLE.members.0:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.executors.0:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      implementationNames.0x9132151475ACCf0662C545Bc81FbC1741d978EE0:
-        "TransparentUpgradeableProxy"
      implementationNames.0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1:
-        "UpgradeExecutor"
      implementationNames.arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x660ea1675F7323dC3Ba0c8dDFB593225Eb01E3C1:
+        "UpgradeExecutor"
    }
```

```diff
    EOA  (0x9E8f79EE5177aBDd76EDfC7D72c8Dc0F16955ae3) {
    +++ description: None
      address:
-        "0x9E8f79EE5177aBDd76EDfC7D72c8Dc0F16955ae3"
+        "arb1:0x9E8f79EE5177aBDd76EDfC7D72c8Dc0F16955ae3"
    }
```

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      address:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x7be08B013de2b23a6329De51C4994f841dcE1a10"
+        "arb1:0x7be08B013de2b23a6329De51C4994f841dcE1a10"
      values.$pastUpgrades.0.2.0:
-        "0x7a299aD29499736994Aa3a9aFa3f476445FAEB2c"
+        "arb1:0x7a299aD29499736994Aa3a9aFa3f476445FAEB2c"
      values.$pastUpgrades.1.2.0:
-        "0x7be08B013de2b23a6329De51C4994f841dcE1a10"
+        "arb1:0x7be08B013de2b23a6329De51C4994f841dcE1a10"
      values.batchPosterManager:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.batchPosters.0:
-        "0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
+        "arb1:0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
      values.bridge:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.reader4844:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.rollup:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      implementationNames.0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631:
-        "TransparentUpgradeableProxy"
      implementationNames.0x7be08B013de2b23a6329De51C4994f841dcE1a10:
-        "SequencerInbox"
      implementationNames.arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x7be08B013de2b23a6329De51C4994f841dcE1a10:
+        "SequencerInbox"
    }
```

```diff
    EOA  (0xA9f18587F6dE8B1c89a4AdD2c953AB66eD532015) {
    +++ description: None
      address:
-        "0xA9f18587F6dE8B1c89a4AdD2c953AB66eD532015"
+        "arb1:0xA9f18587F6dE8B1c89a4AdD2c953AB66eD532015"
    }
```

```diff
    EOA  (0xB65540bBA534E88EB4a5062D0E6519C07063b259) {
    +++ description: None
      address:
-        "0xB65540bBA534E88EB4a5062D0E6519C07063b259"
+        "arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      address:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      values.$admin:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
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
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.bridge:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.challengeManager:
-        "0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
+        "arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      values.inbox:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      values.loserStakeEscrow:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.outbox:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      values.owner:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      values.rollupEventInbox:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      values.sequencerInbox:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      values.stakeToken:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.validators.0:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.validators.1:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+        "arb1:0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.validatorUtils:
-        "0x6c21303F5986180B1394d2C89f3e883890E2867b"
+        "arb1:0x6c21303F5986180B1394d2C89f3e883890E2867b"
      values.validatorWalletCreator:
-        "0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
+        "arb1:0x2b0E04Dc90e3fA58165CB41E2834B44A56E766aF"
      implementationNames.0xBaE3B462a2A7fb758F66D91170514C10B14Ce914:
-        "RollupProxy"
      implementationNames.0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446:
-        "RollupAdminLogic"
      implementationNames.0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77:
-        "RollupUserLogic"
      implementationNames.arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914:
+        "RollupProxy"
      implementationNames.arb1:0xdD91f6e88576fEc4A38A518DA39C92e13CBB6446:
+        "RollupAdminLogic"
      implementationNames.arb1:0x1BeD37FeDFE8B2721a69A559313D2b58d16Ecd77:
+        "RollupUserLogic"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      address:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0x28bB9385A588EF4747264D19B9A9F1603591680c"
+        "arb1:0x28bB9385A588EF4747264D19B9A9F1603591680c"
      values.$members.1:
-        "0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
+        "arb1:0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
      values.$members.2:
-        "0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "arb1:0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
      values.$members.3:
-        "0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
+        "arb1:0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
      values.$members.4:
-        "0x349f3839012DB2271e1BeC68F1668471D175Adb9"
+        "arb1:0x349f3839012DB2271e1BeC68F1668471D175Adb9"
      values.$members.5:
-        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
+        "arb1:0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
      values.$members.6:
-        "0xB65540bBA534E88EB4a5062D0E6519C07063b259"
+        "arb1:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
      values.$members.7:
-        "0x547D0F472309e4239b296D01e03bEDc101241a26"
+        "arb1:0x547D0F472309e4239b296D01e03bEDc101241a26"
      implementationNames.0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.arb1:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb:
+        "GnosisSafeProxy"
      implementationNames.arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    contract RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      address:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb"
+        "arb1:0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb"
      values.$pastUpgrades.0.2.0:
-        "0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb"
+        "arb1:0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb"
      values.bridge:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      values.rollup:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      implementationNames.0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251:
-        "TransparentUpgradeableProxy"
      implementationNames.0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb:
-        "ERC20RollupEventInbox"
      implementationNames.arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x18FD37A4FB9E1F06d9383958aFd236771F15A8cb:
+        "ERC20RollupEventInbox"
    }
```

```diff
    EOA  (0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635) {
    +++ description: None
      address:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+        "arb1:0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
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
    contract GatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      address:
-        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
+        "arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0xd106EC93D2c1adaA65C4B17ffc7bB166Ce30DDAe"
+        "arb1:0xd106EC93D2c1adaA65C4B17ffc7bB166Ce30DDAe"
      values.$pastUpgrades.0.2.0:
-        "0xd106EC93D2c1adaA65C4B17ffc7bB166Ce30DDAe"
+        "arb1:0xd106EC93D2c1adaA65C4B17ffc7bB166Ce30DDAe"
      values.counterpartGateway:
-        "0xFd25B25576cC0d510F62C88A166F84b3e25208C7"
+        "arb1:0xFd25B25576cC0d510F62C88A166F84b3e25208C7"
      values.defaultGateway:
-        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
+        "arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      values.inbox:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      values.owner:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      values.router:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6:
-        "TransparentUpgradeableProxy"
      implementationNames.0xd106EC93D2c1adaA65C4B17ffc7bB166Ce30DDAe:
-        "L1OrbitGatewayRouter"
      implementationNames.arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0xd106EC93D2c1adaA65C4B17ffc7bB166Ce30DDAe:
+        "L1OrbitGatewayRouter"
    }
```

```diff
    contract CustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      address:
-        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
+        "arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      values.$admin:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      values.$implementation:
-        "0x17e7F68ce50A77e55C7834ddF31AEf86403B8010"
+        "arb1:0x17e7F68ce50A77e55C7834ddF31AEf86403B8010"
      values.$pastUpgrades.0.2.0:
-        "0x17e7F68ce50A77e55C7834ddF31AEf86403B8010"
+        "arb1:0x17e7F68ce50A77e55C7834ddF31AEf86403B8010"
      values.counterpartGateway:
-        "0xA9f18587F6dE8B1c89a4AdD2c953AB66eD532015"
+        "arb1:0xA9f18587F6dE8B1c89a4AdD2c953AB66eD532015"
      values.inbox:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      values.owner:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      values.router:
-        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
+        "arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      values.whitelist:
-        "0x0000000000000000000000000000000000000000"
+        "arb1:0x0000000000000000000000000000000000000000"
      implementationNames.0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759:
-        "TransparentUpgradeableProxy"
      implementationNames.0x17e7F68ce50A77e55C7834ddF31AEf86403B8010:
-        "L1OrbitCustomGateway"
      implementationNames.arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x17e7F68ce50A77e55C7834ddF31AEf86403B8010:
+        "L1OrbitCustomGateway"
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
    EOA  (0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647) {
    +++ description: None
      address:
-        "0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
+        "arb1:0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      address:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+        "arb1:0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      implementationNames.0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b:
+        "GnosisSafeProxy"
      implementationNames.arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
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
    EOA  (0xFd25B25576cC0d510F62C88A166F84b3e25208C7) {
    +++ description: None
      address:
-        "0xFd25B25576cC0d510F62C88A166F84b3e25208C7"
+        "arb1:0xFd25B25576cC0d510F62C88A166F84b3e25208C7"
    }
```

```diff
+   Status: CREATED
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract GatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract CustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759)
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

Generated with discovered.json: 0x67a5ab671cb8e308b039fa361da8c6895996598d

# Diff at Fri, 04 Jul 2025 12:18:59 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 350981738
- current block number: 350981738

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 350981738 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
+        "arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
+        "arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      directlyReceivedPermissions.3.from:
-        "arbitrum:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      directlyReceivedPermissions.4.from:
-        "arbitrum:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      directlyReceivedPermissions.5.from:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      directlyReceivedPermissions.6.from:
-        "arbitrum:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      directlyReceivedPermissions.7.from:
-        "arbitrum:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      directlyReceivedPermissions.8.from:
-        "arbitrum:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
+        "arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      directlyReceivedPermissions.9.from:
-        "arbitrum:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
+        "arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.2.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.0.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.1.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.1.from:
-        "arbitrum:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
+        "arb1:0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      receivedPermissions.2.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.2.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.2.from:
-        "arbitrum:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "arb1:0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      receivedPermissions.3.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.3.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.3.from:
-        "arbitrum:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
+        "arb1:0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      receivedPermissions.4.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.4.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.4.from:
-        "arbitrum:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "arb1:0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      receivedPermissions.5.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.5.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.5.from:
-        "arbitrum:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "arb1:0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      receivedPermissions.6.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.6.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.6.from:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.7.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.7.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.7.from:
-        "arbitrum:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      receivedPermissions.8.via.0.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.8.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.9.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.9.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.9.from:
-        "arbitrum:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "arb1:0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      receivedPermissions.10.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.10.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.10.from:
-        "arbitrum:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
+        "arb1:0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      receivedPermissions.11.via.1.address:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.11.via.0.address:
-        "arbitrum:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "arb1:0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.11.from:
-        "arbitrum:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
+        "arb1:0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "arb1:0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
    }
```

```diff
    EOA  (0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "arbitrum:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      receivedPermissions.0.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "arb1:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      receivedPermissions.1.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.2.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
    }
```

```diff
    EOA  (0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
+        "arb1:0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.1.from:
-        "arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "arb1:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
    }
```

Generated with discovered.json: 0xa22333f487a831eb1f862ee46f504a04ff6dabb3

# Diff at Wed, 25 Jun 2025 07:30:44 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4bade41aedf0f9269688f2c05f04d2992bb2ca38 block: 319332430
- current block number: 350981738

## Description

operator changes.

## Watched changes

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        8
+        9
      values.validators.5:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.validators.4:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.validators.3:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      values.validators.2:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.validators.1:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.validators.0:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
    }
```

```diff
    EOA  (0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"validate","from":"arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","role":".validators"}
      receivedPermissions.1:
+        {"permission":"fastconfirm","from":"arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer","via":[{"address":"arbitrum:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      receivedPermissions.0.via:
+        [{"address":"arbitrum:0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      values.$members.4:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.$members.3:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      values.$members.2:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.$members.1:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      values.$members.0:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.$threshold:
-        3
+        1
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "1 of 1 (100%)"
      receivedPermissions:
-        [{"permission":"fastconfirm","from":"arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer"},{"permission":"validate","from":"arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","role":".validators"}]
      directlyReceivedPermissions:
+        [{"permission":"fastconfirm","from":"arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","role":".anyTrustFastConfirmer"},{"permission":"validate","from":"arbitrum:0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","role":".validators"}]
    }
```

Generated with discovered.json: 0xa1358fde346168a0c90a5469a4da37a8541c1096

# Diff at Wed, 18 Jun 2025 12:22:01 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 319332430
- current block number: 319332430

## Description

config: wasmmoduleroot map updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 319332430 (main branch discovery), not current.

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xdb698a2576298f25448bc092e52cf13b1e24141c997135d70f217d674bbeb69a:
+        "ArbOS v40 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x1084ae6af721d531aecfe3b9327076badfc0f3f5

# Diff at Tue, 27 May 2025 08:31:04 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 319332430
- current block number: 319332430

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 319332430 (main branch discovery), not current.

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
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

Generated with discovered.json: 0x6851c4f9be2bbfcb60d029f563d428478c01158b

# Diff at Fri, 23 May 2025 09:41:12 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 319332430
- current block number: 319332430

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 319332430 (main branch discovery), not current.

```diff
    EOA  (0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) {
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
    EOA  (0x834999E1D729Ead48Ae1Db1dAa11463102EccB77) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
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
    EOA  (0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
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
      receivedPermissions.6.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
+        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      receivedPermissions.6.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.6.via.1:
+        {"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}
      receivedPermissions.6.via.0.address:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
+        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.from:
-        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
+        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.from:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
+        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
+        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.from:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
+        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.0.via.1:
-        {"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}
      receivedPermissions.0.via.0.address:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".executors"
    }
```

```diff
    EOA  (0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    EOA  (0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batchPosters"
    }
```

```diff
    EOA  (0xedbFE5493367F8fBc340276503D3c18D2C02E9AE) {
    +++ description: None
      receivedPermissions.0.role:
+        ".validators"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      receivedPermissions.1.permission:
-        "validate"
+        "fastconfirm"
      receivedPermissions.1.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      receivedPermissions.1.role:
+        ".anyTrustFastConfirmer"
      receivedPermissions.0.permission:
-        "fastconfirm"
+        "validate"
      receivedPermissions.0.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      receivedPermissions.0.role:
+        ".validators"
    }
```

Generated with discovered.json: 0xc811fe07a966272382cff28bb6c259cea2fae409

# Diff at Fri, 02 May 2025 17:25:17 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 319332430
- current block number: 319332430

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 319332430 (main branch discovery), not current.

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      usedTypes.0.arg.0xaf1dbdfceb871c00bfbb1675983133df04f0ed04e89647812513c091e3a982b3:
+        "Celestia Nitro 3.3.2 wasmModuleRoot"
    }
```

Generated with discovered.json: 0x757ea8de44ba6245b5b94688e391b1f136057e21

# Diff at Tue, 29 Apr 2025 08:19:20 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 319332430
- current block number: 319332430

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 319332430 (main branch discovery), not current.

```diff
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract ERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions:
-        [{"permission":"sequence","to":"0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647","description":"Can submit transaction batches or commitments to the SequencerInbox contract on the host chain.","via":[]},{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions:
-        [{"permission":"fastconfirm","to":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root.","via":[]},{"permission":"interact","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}]},{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}]},{"permission":"validate","to":"0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]},{"permission":"validate","to":"0x834999E1D729Ead48Ae1Db1dAa11463102EccB77","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]},{"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]},{"permission":"validate","to":"0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]},{"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]},{"permission":"validate","to":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}]
    }
```

```diff
    contract RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract GatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

```diff
    contract CustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"},{"address":"0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"}]}]
    }
```

Generated with discovered.json: 0xed1a894a16d8d5ca783c2ba49c81c223bf24923b

# Diff at Tue, 25 Mar 2025 08:43:34 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b4a04714c0219993c2a83e7714e82e32f8a106ba block: 314868001
- current block number: 319332430

## Description

Minor upgrade of Bridge, Inbox and SequencerInbox:
- logic for tokens with custom decimals
- 7702 adjustments
- SequencerInbox upgraded to known implementation

## Watched changes

```diff
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sourceHashes.1:
-        "0x057de68a7007d55f4394ba6eafb2c802efcaf13583ff9342ea4d0ee3924d9be1"
+        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
      sourceHashes.0:
-        "0xa7e3f6c355703ed46fcb2156862c4f01792b87beb10a87a81ce3bd5beee79b67"
+        "0x32c73666d391a33c17183e4ab20bcb0f2b925d8a99da436d2ff99c13f403e289"
      values.$implementation:
-        "0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
+        "0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
      values.$pastUpgrades.1:
+        ["2024-07-26T09:58:55.000Z","0x24734f0052e358b32f5c628be733754d6d852d5c22c114d07dbfea9d99d8670e",["0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"]]
      values.$pastUpgrades.0.2.0:
-        "0x2a6DD4433ffa96dc1755814FC0d9cc83A5F68DeC"
+        "0xdF0eaCC3F37356DF320e5B5db16C7eD7A6b596dd"
      values.$pastUpgrades.0.1:
-        "2024-07-26T09:58:55.000Z"
+        "0x1e6e3cb414d9098a4d0cc7791ca3c91da1152941b65b09e3cd925df0a78a276b"
      values.$pastUpgrades.0.0:
-        "0x24734f0052e358b32f5c628be733754d6d852d5c22c114d07dbfea9d99d8670e"
+        "2025-03-24T11:48:05.000Z"
      values.$upgradeCount:
-        1
+        2
      values.nativeTokenDecimals:
+        18
    }
```

```diff
    contract Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sourceHashes.0:
-        "0xcb390b491549387c8fcc09fb22fbea7adf54cc74b7247a0c738369ddd7049b92"
+        "0x25984fdfffb8141859c99299fb29e7a7460732d77111e5fe23792baa99f336a3"
      values.$implementation:
-        "0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"
+        "0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"
      values.$pastUpgrades.1:
+        ["2024-07-26T09:58:55.000Z","0x24734f0052e358b32f5c628be733754d6d852d5c22c114d07dbfea9d99d8670e",["0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"]]
      values.$pastUpgrades.0.2:
-        ["0x7EfcB76D0e2E776A298aAa603d433336e5F8b6ab"]
+        "0x0c2b46c93025ed6c2500f99e813d57f91bbdb89f4cb884f122948ab6ddbe135e"
      values.$pastUpgrades.0.1:
-        "2024-07-26T09:58:55.000Z"
+        ["0xD87f160f8c414d834cBDd9477c3D8c3ad1802255"]
      values.$pastUpgrades.0.0:
-        "0x24734f0052e358b32f5c628be733754d6d852d5c22c114d07dbfea9d99d8670e"
+        "2025-03-24T15:50:19.000Z"
      values.$upgradeCount:
-        1
+        2
    }
```

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sourceHashes.0:
-        "0x50cf57b01499408fa99da27cf0fee96ec30f0d40667d1aa090c442bc80f0636b"
+        "0x6bb86ac4bd0d31e049f543fcf0a8f94c952252222f115246ef9d5b8104d803cc"
      values.$implementation:
-        "0x7a299aD29499736994Aa3a9aFa3f476445FAEB2c"
+        "0x7be08B013de2b23a6329De51C4994f841dcE1a10"
      values.$pastUpgrades.1:
+        ["2024-07-26T09:58:55.000Z","0x24734f0052e358b32f5c628be733754d6d852d5c22c114d07dbfea9d99d8670e",["0x7a299aD29499736994Aa3a9aFa3f476445FAEB2c"]]
      values.$pastUpgrades.0.2:
-        "2024-07-26T09:58:55.000Z"
+        ["0x7be08B013de2b23a6329De51C4994f841dcE1a10"]
      values.$pastUpgrades.0.1:
-        ["0x7a299aD29499736994Aa3a9aFa3f476445FAEB2c"]
+        "0x0c2b46c93025ed6c2500f99e813d57f91bbdb89f4cb884f122948ab6ddbe135e"
      values.$pastUpgrades.0.0:
-        "0x24734f0052e358b32f5c628be733754d6d852d5c22c114d07dbfea9d99d8670e"
+        "2025-03-24T15:50:19.000Z"
      values.$upgradeCount:
-        1
+        2
    }
```

## Source code changes

```diff
.../Bridge/ERC20Bridge.sol                         | 54 +++++++++++++
 .../Inbox/ERC20Inbox.sol                           | 92 +++++++++++++++++++---
 .../SequencerInbox/SequencerInbox.sol              | 24 ++++--
 3 files changed, 152 insertions(+), 18 deletions(-)
```

Generated with discovered.json: 0x9d0a5b080f8e06e421d5b13ccf2eb16a9df54661

# Diff at Tue, 18 Mar 2025 08:14:52 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 314868001
- current block number: 314868001

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314868001 (main branch discovery), not current.

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      name:
-        "GelatoMultisig"
+        "Gelato Multisig"
    }
```

Generated with discovered.json: 0x17e183ffb97b8baf6ce23bcd432bec4a38c17402

# Diff at Tue, 11 Mar 2025 12:02:34 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a75ac906056abb236c14b626853813f468099f57 block: 314282927
- current block number: 314559498

## Description

2 more validators are staking (all are staking now).

## Watched changes

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.stakerCount:
-        4
+        6
    }
```

Generated with discovered.json: 0x3c949608d77cd1795ed6fb02b6993faa3f98eb98

# Diff at Mon, 10 Mar 2025 16:48:04 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 313221510
- current block number: 314282927

## Description

Add 4 validators.

## Watched changes

```diff
    contract undefined (0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"validate","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain."}]
    }
```

```diff
    contract undefined (0x834999E1D729Ead48Ae1Db1dAa11463102EccB77) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"validate","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain."}]
    }
```

```diff
    contract undefined (0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"validate","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain."}]
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.8:
+        {"permission":"validate","to":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.7:
+        {"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.6:
+        {"permission":"validate","to":"0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.5:
+        {"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.4.to:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      issuedPermissions.3.to:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        7
+        8
      values.stakerCount:
-        2
+        4
      values.validators.5:
+        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      values.validators.4:
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.validators.3:
+        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.validators.2:
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.validators.1:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      values.validators.0:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
    }
```

```diff
    contract undefined (0xedbFE5493367F8fBc340276503D3c18D2C02E9AE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"validate","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain."}]
    }
```

Generated with discovered.json: 0xff58ecc47c1ba0e7fa37a7fd5e33f296766f40cc

# Diff at Fri, 07 Mar 2025 14:52:25 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c5dbe2ef6b8273c834507deba40dda8a1affce55 block: 308396879
- current block number: 313221510

## Description

Validators removed, fastConfirmer MS threshold raised.

## Watched changes

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.16:
-        {"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.15:
-        {"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.14:
-        {"permission":"validate","to":"0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.13:
-        {"permission":"validate","to":"0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.12:
-        {"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.11:
-        {"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.10:
-        {"permission":"validate","to":"0x834999E1D729Ead48Ae1Db1dAa11463102EccB77","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.9:
-        {"permission":"validate","to":"0x834999E1D729Ead48Ae1Db1dAa11463102EccB77","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.8:
-        {"permission":"validate","to":"0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.7:
-        {"permission":"validate","to":"0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.6:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}]}
      issuedPermissions.5:
-        {"permission":"interact","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes.","via":[{"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}]}
      issuedPermissions.4.permission:
-        "fastconfirm"
+        "validate"
      issuedPermissions.4.to:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      issuedPermissions.4.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.4.via.0:
-        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.3.permission:
-        "fastconfirm"
+        "validate"
      issuedPermissions.3.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.3.via.0:
-        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.2.permission:
-        "fastconfirm"
+        "upgrade"
      issuedPermissions.2.to:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.2.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.2.via.0.address:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      issuedPermissions.1.permission:
-        "fastconfirm"
+        "interact"
      issuedPermissions.1.to:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.1.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.1.via.0.address:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      issuedPermissions.0.to:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      issuedPermissions.0.via.0:
-        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      values.baseStake:
-        "100000000000000000"
+        "10000000000000000"
      values.currentRequiredStake:
-        "100000000000000000"
+        "10000000000000000"
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        6
+        7
      values.validators.5:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      values.validators.4:
-        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.validators.3:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.validators.2:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.validators.1:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      values.validators.0:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"fastconfirm","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."},{"permission":"validate","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain."}]
      values.$threshold:
-        1
+        3
      values.multisigThreshold:
-        "1 of 5 (20%)"
+        "3 of 5 (60%)"
      receivedPermissions:
+        [{"permission":"fastconfirm","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."},{"permission":"validate","from":"0xBaE3B462a2A7fb758F66D91170514C10B14Ce914","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain."}]
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 308396879 (main branch discovery), not current.

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      values.isPostBoLD:
+        false
    }
```

Generated with discovered.json: 0x35525af947c23011943a96d4641b176dcc0298a3

# Diff at Thu, 06 Mar 2025 09:39:10 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7119c715545bc86a4194761f42815f811ac6307a block: 308396879
- current block number: 308396879

## Description

Config related: set severity for arbitrum inbox/outbox changes to high and add historical In- and Outboxes via events.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 308396879 (main branch discovery), not current.

```diff
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
+++ description: All Inboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.inboxHistory:
+        ["0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8","0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"]
+++ description: All Outboxes that were ever set as allowed in the bridge.
+++ severity: HIGH
      values.outboxHistory:
+        ["0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"]
      fieldMeta:
+        {"allowedOutboxList":{"severity":"HIGH","description":"Can make calls as the bridge, steal all funds."},"outboxHistory":{"severity":"HIGH","description":"All Outboxes that were ever set as allowed in the bridge."},"allowedDelayedInboxList":{"severity":"HIGH","description":"Allowed to mint the gastoken on L2 and call `enqueueDelayedMessage()` on the bridge."},"inboxHistory":{"severity":"HIGH","description":"All Inboxes that were ever set as allowed in the bridge."}}
    }
```

Generated with discovered.json: 0xd1a44cf8edcfdf75242ee12076500562e96bac72

# Diff at Tue, 04 Mar 2025 10:40:24 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 308396879
- current block number: 308396879

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 308396879 (main branch discovery), not current.

```diff
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      sinceBlock:
+        236209349
    }
```

```diff
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      sinceBlock:
+        236209349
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
    contract ERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      sinceBlock:
+        236229324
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
    contract Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      sinceBlock:
+        236209349
    }
```

```diff
    contract Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      sinceBlock:
+        236209349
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
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) {
    +++ description: None
      sinceBlock:
+        236209349
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      sinceBlock:
+        236209349
    }
```

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      sinceBlock:
+        236209349
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      sinceBlock:
+        236209349
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      sinceBlock:
+        279126022
    }
```

```diff
    contract RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      sinceBlock:
+        236209349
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
    contract GatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      sinceBlock:
+        236229324
    }
```

```diff
    contract CustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      sinceBlock:
+        236229324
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
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      sinceBlock:
+        268815651
    }
```

```diff
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881) {
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
      sinceBlock:
+        244802890
    }
```

Generated with discovered.json: 0x0b4250d886fd9f9aad39263ad3958c0a968673b0

# Diff at Thu, 27 Feb 2025 11:47:24 GMT:

- chain: arbitrum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 308396879
- current block number: 308396879

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 308396879 (main branch discovery), not current.

```diff
    contract Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      name:
-        "ERC20Bridge"
+        "Bridge"
      displayName:
-        "Bridge"
    }
```

```diff
    contract ERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      name:
-        "L1OrbitERC20Gateway"
+        "ERC20Gateway"
      displayName:
-        "ERC20Gateway"
    }
```

```diff
    contract Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      name:
-        "ERC20Inbox"
+        "Inbox"
      displayName:
-        "Inbox"
    }
```

```diff
    contract Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      name:
-        "ERC20Outbox"
+        "Outbox"
      displayName:
-        "Outbox"
    }
```

```diff
    contract RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      name:
-        "ERC20RollupEventInbox"
+        "RollupEventInbox"
      displayName:
-        "RollupEventInbox"
    }
```

```diff
    contract GatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      name:
-        "L1OrbitGatewayRouter"
+        "GatewayRouter"
      displayName:
-        "GatewayRouter"
    }
```

```diff
    contract CustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      name:
-        "L1OrbitCustomGateway"
+        "CustomGateway"
      displayName:
-        "CustomGateway"
    }
```

Generated with discovered.json: 0x67b02364fb5be6bf1fe5fe539d253c9f4f89eb76

# Diff at Fri, 21 Feb 2025 13:51:36 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 298084261
- current block number: 308396879

## Description

Add operator addresses.
Config related: Set orbit stack contract categories.

## Watched changes

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.0.to:
-        "0x0816e1EeE08C701001e5a846f5ae2ee93FABb608"
+        "0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
      values.batchPosters.0:
-        "0x0816e1EeE08C701001e5a846f5ae2ee93FABb608"
+        "0xeA64C25e6Ea873D5cffb045b80BEc605ABE06647"
      values.setIsBatchPosterCount:
-        1
+        3
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.14.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      issuedPermissions.13.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
      issuedPermissions.3.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        4
+        6
      values.stakerCount:
-        1
+        2
      values.validators.4:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      values.$members.4:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.$members.3:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      values.$members.2:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      values.$members.1:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      values.$members.0:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
+        "0xd5950958024F46FcBe7C8D7Bb6815Ce35F654635"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 298084261 (main branch discovery), not current.

```diff
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ERC20Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1OrbitERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ERC20Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract ERC20Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1OrbitGatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract L1OrbitCustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      category:
+        {"name":"External Bridges","priority":1}
    }
```

Generated with discovered.json: 0x37e0fd5ea85e1b1e4048aef731bef96bd1162051

# Diff at Tue, 04 Feb 2025 12:33:54 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 298084261
- current block number: 298084261

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 298084261 (main branch discovery), not current.

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      directlyReceivedPermissions.1.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.5.permission:
-        "fastconfirm"
+        "interact"
      issuedPermissions.5.to:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.5.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.5.via.0.address:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      issuedPermissions.4.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      issuedPermissions.3.to:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.2.to:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      issuedPermissions.1.to:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      issuedPermissions.0.permission:
-        "configure"
+        "fastconfirm"
      issuedPermissions.0.to:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      issuedPermissions.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.0.via.0.address:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x31e70c52bbd57ad0aad8c4f23108d655605da244

# Diff at Wed, 22 Jan 2025 12:13:06 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae0363af45e5c1f3ac9d68ef4ce62fdaada6de1c block: 297394465
- current block number: 298084261

## Description

New validators added to Fastconfirmer MS.

## Watched changes

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.16:
+        {"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.15:
+        {"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.14:
+        {"permission":"validate","to":"0xbdA6d4ecbb176e12314361DF779bdB428f368163","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.13:
+        {"permission":"validate","to":"0xbdA6d4ecbb176e12314361DF779bdB428f368163","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.12:
+        {"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.11:
+        {"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.10:
+        {"permission":"validate","to":"0x834999E1D729Ead48Ae1Db1dAa11463102EccB77","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.9:
+        {"permission":"validate","to":"0x834999E1D729Ead48Ae1Db1dAa11463102EccB77","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.8.to:
-        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      issuedPermissions.8.via.0:
+        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.7.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      issuedPermissions.7.via.0:
-        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.6.permission:
-        "validate"
+        "upgrade"
      issuedPermissions.6.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.6.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.6.via.0:
+        {"address":"0x9132151475ACCf0662C545Bc81FbC1741d978EE0"}
      issuedPermissions.5.permission:
-        "validate"
+        "fastconfirm"
      issuedPermissions.5.to:
-        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
+        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      issuedPermissions.5.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.5.via.0:
+        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.4.permission:
-        "validate"
+        "fastconfirm"
      issuedPermissions.4.to:
-        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.4.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.4.via.0:
+        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.3.permission:
-        "validate"
+        "fastconfirm"
      issuedPermissions.3.to:
-        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      issuedPermissions.3.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.3.via.0:
+        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.2.permission:
-        "upgrade"
+        "fastconfirm"
      issuedPermissions.2.to:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      issuedPermissions.2.via.0.address:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      issuedPermissions.2.description:
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.1.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      values.$members.4:
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      values.$members.3:
+        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.$members.2:
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
      values.$members.1:
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      values.$members.0:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      values.multisigThreshold:
-        "1 of 1 (100%)"
+        "1 of 5 (20%)"
    }
```

Generated with discovered.json: 0x27008dde2974308c46fa9e75232eff449d34e271

# Diff at Mon, 20 Jan 2025 12:08:57 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@658eb33e9afd98eac45a3037d195357115d19a86 block: 296310685
- current block number: 297394465

## Description

GelatoMS signer changes + add validators.

## Watched changes

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.8:
+        {"permission":"validate","to":"0xedbFE5493367F8fBc340276503D3c18D2C02E9AE","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.7:
+        {"permission":"validate","to":"0xbdA6d4ecbb176e12314361DF779bdB428f368163","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[{"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}]}
      issuedPermissions.6:
+        {"permission":"validate","to":"0xbdA6d4ecbb176e12314361DF779bdB428f368163","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.5:
+        {"permission":"validate","to":"0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD","description":"Can propose new state roots (called nodes) and challenge state roots on the host chain.","via":[]}
      issuedPermissions.4.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      issuedPermissions.4.via.0:
-        {"address":"0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"}
      issuedPermissions.3.to:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
+++ description: Increments on each Validator change.
      values.setValidatorCount:
-        2
+        4
      values.validators.5:
+        "0xedbFE5493367F8fBc340276503D3c18D2C02E9AE"
      values.validators.4:
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      values.validators.3:
+        "0xa7F450595Db1e14E70570a1AdFA15678fbC7bceD"
      values.validators.2:
+        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
      values.validators.1:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
+        "0x834999E1D729Ead48Ae1Db1dAa11463102EccB77"
      values.validators.0:
-        "0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b"
+        "0x62A5cE01D91fEe98678D4346890c8E7ABB4695A6"
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      values.$members.7:
-        "0xebD4919C075417a86F19713dADe101852867A04F"
+        "0x547D0F472309e4239b296D01e03bEDc101241a26"
      values.$members.6:
-        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
+        "0xB65540bBA534E88EB4a5062D0E6519C07063b259"
      values.$members.4:
-        "0xc85aC6d2fdC376F335455D4cCA30c45ED1080849"
+        "0x349f3839012DB2271e1BeC68F1668471D175Adb9"
      values.$members.3:
-        "0xBc0ca6865d6883a83D4aDDD6b862aE042d855E0d"
+        "0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
    }
```

Generated with discovered.json: 0x1755885958825a674390ad712febe94130859227

# Diff at Mon, 20 Jan 2025 11:10:29 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 296310685
- current block number: 296310685

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 296310685 (main branch discovery), not current.

```diff
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb) {
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract ERC20Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8) {
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract L1OrbitERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184) {
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract ERC20Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8) {
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract ERC20Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9) {
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A) {
    +++ description: None
      directlyReceivedPermissions.9.target:
-        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      directlyReceivedPermissions.9.from:
+        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      directlyReceivedPermissions.8.target:
-        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      directlyReceivedPermissions.8.from:
+        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      directlyReceivedPermissions.7.target:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      directlyReceivedPermissions.7.from:
+        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      directlyReceivedPermissions.6.target:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      directlyReceivedPermissions.6.from:
+        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      directlyReceivedPermissions.5.target:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      directlyReceivedPermissions.5.from:
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      directlyReceivedPermissions.4.target:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      directlyReceivedPermissions.4.from:
+        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      directlyReceivedPermissions.3.target:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      directlyReceivedPermissions.3.from:
+        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      directlyReceivedPermissions.2.target:
-        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      directlyReceivedPermissions.2.from:
+        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      directlyReceivedPermissions.1.target:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      directlyReceivedPermissions.1.from:
+        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      directlyReceivedPermissions.0.target:
-        "0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      directlyReceivedPermissions.0.from:
+        "0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
    }
```

```diff
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0) {
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      directlyReceivedPermissions.2.target:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.2.from:
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.1.target:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.1.from:
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.0.target:
-        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
      directlyReceivedPermissions.0.from:
+        "0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A"
    }
```

```diff
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631) {
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
      issuedPermissions.1.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.target:
-        "0x0816e1EeE08C701001e5a846f5ae2ee93FABb608"
      issuedPermissions.0.to:
+        "0x0816e1EeE08C701001e5a846f5ae2ee93FABb608"
      issuedPermissions.0.description:
+        "Can submit transaction batches or commitments to the SequencerInbox contract on the host chain."
    }
```

```diff
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914) {
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
      issuedPermissions.4.target:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.4.via.0.delay:
-        0
      issuedPermissions.4.via.0.description:
-        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.4.to:
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.4.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.3.target:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.3.to:
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.3.description:
+        "Can propose new state roots (called nodes) and challenge state roots on the host chain."
      issuedPermissions.2.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.1.target:
-        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.via.0.description:
-        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.1.to:
+        "0xbdA6d4ecbb176e12314361DF779bdB428f368163"
      issuedPermissions.1.description:
+        "Can finalize a state root before the challenge period has passed. This allows withdrawing from the bridge based on the state root."
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.description:
+        "Pause and unpause and set important roles and parameters in the system contracts: Can delegate Sequencer management to a BatchPosterManager address, manage data availability, DACs and the fastConfirmer role, set the Sequencer-only window, introduce an allowList to the bridge and whitelist Inboxes/Outboxes."
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.11.target:
-        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      receivedPermissions.11.from:
+        "0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759"
      receivedPermissions.10.target:
-        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      receivedPermissions.10.from:
+        "0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6"
      receivedPermissions.9.target:
-        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      receivedPermissions.9.from:
+        "0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251"
      receivedPermissions.8.target:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.8.from:
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.7.target:
-        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      receivedPermissions.7.from:
+        "0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631"
      receivedPermissions.6.target:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.6.from:
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      receivedPermissions.5.target:
-        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      receivedPermissions.5.from:
+        "0x6339965Cb3002f5c746895e4eD895bd775dbfdf9"
      receivedPermissions.4.target:
-        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      receivedPermissions.4.from:
+        "0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8"
      receivedPermissions.3.target:
-        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      receivedPermissions.3.from:
+        "0x419e439e5c0B839d6e31d7C438939EEE1A4f4184"
      receivedPermissions.2.target:
-        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      receivedPermissions.2.from:
+        "0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8"
      receivedPermissions.1.target:
-        "0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      receivedPermissions.1.from:
+        "0x14dBe58192B60b5207b86c751255B34550Bd12Fb"
      receivedPermissions.0.target:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      receivedPermissions.0.from:
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.0.target:
-        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
      directlyReceivedPermissions.0.from:
+        "0x9132151475ACCf0662C545Bc81FbC1741d978EE0"
    }
```

```diff
    contract ERC20RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251) {
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract L1OrbitGatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6) {
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract L1OrbitCustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759) {
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b) {
    +++ description: None
      directlyReceivedPermissions.1.target:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.1.from:
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.0.target:
-        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
      directlyReceivedPermissions.0.from:
+        "0xBaE3B462a2A7fb758F66D91170514C10B14Ce914"
    }
```

Generated with discovered.json: 0x9d198cba0c9a7541420c09f47ac33dc0c03d55eb

# Diff at Fri, 17 Jan 2025 08:36:40 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@684bb8793c10fca3b27baef551e527bab3fa9d01 block: 296064838
- current block number: 296310685

## Description

Gelato MS upgraded to known shape, 1 signer removed, threshold decreased to 4.

## Watched changes

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.8:
-        "0xebD4919C075417a86F19713dADe101852867A04F"
      values.$members.7:
-        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
+        "0xebD4919C075417a86F19713dADe101852867A04F"
      values.$members.6:
-        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
+        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
      values.$members.5:
-        "0x27b1682E9C5Cb0E58Ff474F3a13EeCC36E708ad3"
+        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
      values.$threshold:
-        5
+        4
      values.multisigThreshold:
-        "5 of 9 (56%)"
+        "4 of 8 (50%)"
      derivedName:
-        "GnosisSafe"
+        "GnosisSafeL2"
    }
```

## Source code changes

```diff
.../GelatoMultisig/GnosisSafeL2.sol}               | 759 ++++++++++++---------
 1 file changed, 419 insertions(+), 340 deletions(-)
```

Generated with discovered.json: 0x00f4759f35e96750a0526be09c27e1a730c8a0d5

# Diff at Thu, 16 Jan 2025 15:20:55 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 296064838

## Description

Standard orbit stack L3 with native token EDU and admin EOA, launch on Dec 2nd (Gelato). Postponed to Jan 2025.

## Initial discovery

```diff
+   Status: CREATED
    contract ChallengeManager (0x14dBe58192B60b5207b86c751255B34550Bd12Fb)
    +++ description: Contract that allows challenging state roots. Can be called through the RollupProxy by Validators or the UpgradeExecutor.
```

```diff
+   Status: CREATED
    contract ERC20Bridge (0x2F12c50b46adB01a4961AdDa5038c0974C7C78e8)
    +++ description: Escrow contract for the project's gas token (can be different from ETH). Keeps a list of allowed Inboxes and Outboxes for canonical bridge messaging.
```

```diff
+   Status: CREATED
    contract OneStepProverHostIo (0x33c1514Bf90e202d242C299b37C60f908aa206D4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract L1OrbitERC20Gateway (0x419e439e5c0B839d6e31d7C438939EEE1A4f4184)
    +++ description: Escrows deposited ERC-20 assets for the canonical Bridge. Upon depositing, a generic token representation will be minted at the destination. Withdrawals are initiated by the Outbox contract.
```

```diff
+   Status: CREATED
    contract OneStepProver0 (0x54E0923782b701044444De5d8c3A45aC890b0881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract ERC20Inbox (0x590044e628ea1B9C10a86738Cf7a7eeF52D031B8)
    +++ description: Facilitates sending L1 to L2 messages like depositing ETH, but does not escrow funds.
```

```diff
+   Status: CREATED
    contract ERC20Outbox (0x6339965Cb3002f5c746895e4eD895bd775dbfdf9)
    +++ description: Facilitates L2 to L1 contract calls: Messages initiated from L2 (for example withdrawal messages) eventually resolve in execution on L1.
```

```diff
+   Status: CREATED
    contract ValidatorUtils (0x6c21303F5986180B1394d2C89f3e883890E2867b)
    +++ description: This contract implements view only utilities for validators.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x79daC9c2deC3E4411a2cB2b0ecf654D27a4AFf0A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeExecutor (0x9132151475ACCf0662C545Bc81FbC1741d978EE0)
    +++ description: Central contract defining the access control permissions for upgrading the system contract implementations.
```

```diff
+   Status: CREATED
    contract SequencerInbox (0xA3464bf0ed52cFe6676D3e34ab1F4DF53f193631)
    +++ description: A sequencer (registered in this contract) can submit transaction batches or commitments here.
```

```diff
+   Status: CREATED
    contract RollupProxy (0xBaE3B462a2A7fb758F66D91170514C10B14Ce914)
    +++ description: Central contract for the project's configuration like its execution logic hash (`wasmModuleRoot`) and addresses of the other system contracts. Entry point for Proposers creating new Rollup Nodes (state commitments) and Challengers submitting fraud proofs (In the Orbit stack, these two roles are both held by the Validators).
```

```diff
+   Status: CREATED
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20RollupEventInbox (0xD36cd2624a7187ED41ec30FC1d6E6B7b3abAf251)
    +++ description: Helper contract sending configuration data over the bridge during the systems initialization.
```

```diff
+   Status: CREATED
    contract OneStepProofEntry (0xD89d54007079071cBA859127318b9F34eeB78049)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract L1OrbitGatewayRouter (0xDa4ac9E9cB8Af8afBB2Df1ffe7b82efEA17ba0f6)
    +++ description: This routing contract maps tokens to the correct escrow (gateway) to be then bridged with canonical messaging.
```

```diff
+   Status: CREATED
    contract L1OrbitCustomGateway (0xDd7A9dEcBB0b16B37fE6777e245b18fC0aC63759)
    +++ description: Escrows deposited assets for the canonical bridge that are externally governed or need custom token contracts with e.g. minting rights or upgradeability.
```

```diff
+   Status: CREATED
    contract OneStepProverMath (0xE58a2dEb5718F9aAF2C1DdD0E366ED076D204cc4)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

```diff
+   Status: CREATED
    contract EduFastConfirmerMultisig (0xF4620078b10CDfD0Dc8E4BCec4250642fa5B517b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OneStepProverMemory (0xf8E5e5562c2c12d8690786f5C9FA65F20F6bD881)
    +++ description: One of the modular contracts used for the last step of a fraud proof, which is simulated inside a WASM virtual machine.
```

