Generated with discovered.json: 0x0fb6015aeeafe22148550aea4617967fcd95105e

# Diff at Wed, 16 Dec 2026 09:51:53 GMT:

- id: adcbc260
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@31604b7973b7c4917eda64df96e5bc9d29e7e20a block: 1796886478
- current timestamp: 1797414617

## Description

PrivacyBoost runs a new implementation of the same source with a forced withdrawal delay of 3,024,000 blocks, 7 days at 200 ms blocks. The new gift claim verifier holds only the three-slot key (`g3`) of the round-three set, reusing its SSTORE2 contracts. Relay-settled gift epochs verify with it. `publicGiftExit` verifies with the single-gift key (`g1`), so public gift exits revert with `VerifyingKeyNotFound`.

## Watched changes

```diff
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$implementation:
-        "base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935"
+        "base:0x42337cb784D444AA16755a7b4b82b5480Fb77572"
      values.$pastUpgrades.3:
+        ["2026-12-15T05:07:25.000Z","0xe617a7ab098927cf279992761e8272390991b8bde07a8a867761b1266732cd21",["base:0x42337cb784D444AA16755a7b4b82b5480Fb77572"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Number of blocks between requesting and executing a forced withdrawal.
+++ severity: HIGH
      values.forcedWithdrawalDelay:
-        1296000
+        3024000
+++ description: Groth16 verifier for private gift settlement and public gift exit proofs.
+++ severity: HIGH
      values.giftClaimVerifier:
-        "base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05"
+        "base:0x1c53E76572Fa273EB8d13AC51960a7Fb63913FB3"
      implementationNames.base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935:
-        "PrivacyBoost"
      implementationNames.base:0x42337cb784D444AA16755a7b4b82b5480Fb77572:
+        "PrivacyBoost"
    }
```

```diff
    contract AdminMultisig (base:0x78DFf7F33E3d5edD68D13D6d1fE23078062866f7) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"base:0x1c53E76572Fa273EB8d13AC51960a7Fb63913FB3","description":"register and replace the Groth16 verification keys used to validate gift settlement and public gift exit proofs.","role":".owner"}
      receivedPermissions.7:
-        {"permission":"interact","from":"base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05","description":"register and replace the Groth16 verification keys used to validate gift settlement and public gift exit proofs.","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract Groth16GiftClaimVerifier (base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (base:0x1c53E76572Fa273EB8d13AC51960a7Fb63913FB3) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

Generated with discovered.json: 0x85ccaf946f581b85927c9721d7e9a2e6c24f1732

# Diff at Mon, 14 Dec 2026 17:53:12 GMT:

- id: 3df00679
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886478
- current timestamp: 1796886478

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886478 (main branch discovery), not current.

```diff
    contract TreasuryMultisig (base:0x04484B6065A43fa286e05E9C28a6c4Db77d917f8) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract TokenRegistry (base:0x3A0bea3a715881793cFD698dDEBcF03784f0bE03) [privacy-boost/TokenRegistry] {
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OperatorMultisig (base:0x420A8a682892bae85cba7fb0e5Cd806807C5Bf95) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AuthRegistry (base:0x4daC7dA2c8cA097B3e0FF42aBFCebd2833196eB3) [privacy-boost/AuthRegistry_v2] {
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract AdminMultisig (base:0x78DFf7F33E3d5edD68D13D6d1fE23078062866f7) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AuditGateway (base:0x7Bb891f7D7c78A8d6770cb273aBC603A148824b6) [privacy-boost/AuditGateway] {
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
      values.$adminProvenance:
+        "slot"
    }
```

Generated with discovered.json: 0xc759ec8995cd0b68b2a6cbc8d6f8e62406263af9

# Diff at Wed, 11 Nov 2026 08:53:11 GMT:

- id: 47651579
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e7f80c2eb530702e907f902d428416a31e27855 block: 1790852159
- current timestamp: 1794387097

## Description

Upgrade to an implementation with the same source. The four block-count delays grow tenfold, which restores their duration after Base moved to 200 ms blocks at block 53556130 (2026-11-05). Between the two dates each delay lasted a tenth as long.

## Watched changes

```diff
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$implementation:
-        "base:0x508798455053B0b8BF892454a2A73d88891d9fFd"
+        "base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935"
      values.$pastUpgrades.2:
+        ["2026-11-10T14:54:57.000Z","0x195f2ab9263ef05aa8e5a8bdf22e7f7d6ef8b9ccebd0d87ece220a0dc2bdf01c",["base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935"]]
      values.$upgradeCount:
-        2
+        3
+++ description: Number of blocks after which an unprocessed deposit request can be cancelled and refunded by the depositor.
+++ severity: HIGH
      values.cancelDelay:
-        10800
+        108000
+++ description: Number of blocks between requesting and executing a forced withdrawal.
+++ severity: HIGH
      values.forcedWithdrawalDelay:
-        129600
+        1296000
+++ description: Maximum age in blocks of a superseded auth root accepted for epoch and private gift settlement proofs.
+++ severity: HIGH
      values.maxEpochAuthStalenessBlocks:
-        300
+        3000
+++ description: Maximum age in blocks of a superseded auth root accepted for public gift exits. Despite its legacy name, this does not govern forced withdrawals, which check the live auth record at request time.
+++ severity: HIGH
      values.maxForcedWithdrawalAuthStalenessBlocks:
-        500
+        5000
      implementationNames.base:0x508798455053B0b8BF892454a2A73d88891d9fFd:
-        "PrivacyBoost"
      implementationNames.base:0xde12DDBAC342Aaa4494aB65304B3D7717C411935:
+        "PrivacyBoost"
    }
```

Generated with discovered.json: 0x362a7dc44795b95f722fd65f5082ea11197bb2bc

# Diff at Fri, 16 Oct 2026 05:36:52 GMT:

- id: e8e053be
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1790852159
- current timestamp: 1790852159

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790852159 (main branch discovery), not current.

```diff
    contract AuthRegistryProxyAdmin (base:0x321e0edAb1b628aEF03DBe19CC9C7dAB844f84bc) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract TokenRegistryProxyAdmin (base:0x32b0998c86d33b1b6898F486dC78D80FaA27095f) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AuditGatewayProxyAdmin (base:0xB32ef2884794999e1E260a3f68368A24CEF25b35) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (base:0xd4C0599a5d9A2CcA46Ee05a03405B3ad3407b15e) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xeda648711b466d011ecfd57ef7c1fd19ac9cc51c

# Diff at Thu, 01 Oct 2026 10:59:52 GMT:

- id: 4a45e933
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@439e959a60aefc09652830fedc7c4ed7dadc847a block: 1790604001
- current timestamp: 1790852159

## Description

Switched privacy boost discovery to base from op mainnet.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790604001 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract AuthPoseidon (oeth:0x09257a2B24C27586c2Db2C18c4b53bE459c7e870) [privacy-boost/AuthPoseidon]
    +++ description: Poseidon2 hashing helper used by AuthRegistry to compute account IDs, authorization leaves, spend approval commitments and Merkle tree nodes.
```

```diff
-   Status: DELETED
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin]
    +++ description: Admin contract of the TokenRegistry proxy.
```

```diff
-   Status: DELETED
    contract Groth16DepositVerifier (oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5) [privacy-boost/Groth16DepositVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract Groth16GiftClaimVerifier (oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract ExternalCallGateway (oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955) [privacy-boost/ExternalCallGateway]
    +++ description: Gateway executing pool-authorized external calls against an allowlist of target addresses and function selectors, with optional input/output token constraints. Enforces proof-bound settlement receipts and redeposits returned funds into the pool.
```

```diff
-   Status: DELETED
    contract AuthRegistry (oeth:0x54e87D7D0E420B24B9FdFE9cFcAe88162093A48f) [privacy-boost/AuthRegistry_v2]
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
```

```diff
-   Status: DELETED
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe]
    +++ description: None
```

```diff
-   Status: DELETED
    contract Groth16PortalDepositVerifier (oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6) [privacy-boost/Groth16PortalDepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost portal deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract OperatorMultisig (oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B) [GnosisSafe]
    +++ description: None
```

```diff
-   Status: DELETED
    contract TokenRegistry (oeth:0x867872f80b1e22D30C4b06FcB474aC10B9DAA2f6) [privacy-boost/TokenRegistry]
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
```

```diff
-   Status: DELETED
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin]
    +++ description: Admin contract of the AuditGateway proxy.
```

```diff
-   Status: DELETED
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin]
    +++ description: Admin contract of the PrivacyBoost proxy.
```

```diff
-   Status: DELETED
    contract Groth16ForcedVerifier (oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract Groth16EpochVerifier (oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

```diff
-   Status: DELETED
    contract AuditGateway (oeth:0xb328535aB3bCe578996AE9af5A7f44f175721118) [privacy-boost/AuditGateway]
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
```

```diff
-   Status: DELETED
    contract TreasuryMultisig (oeth:0xc82018cbC82A50064e3DdEF79EAdC319710Ffc5e) [GnosisSafe]
    +++ description: None
```

```diff
-   Status: DELETED
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost_v2]
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
```

```diff
-   Status: DELETED
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin]
    +++ description: Admin contract of the AuthRegistry proxy.
```

```diff
+   Status: CREATED
    contract ExternalCallGateway (base:0x02Eb6E5779f5780A5ABB354341962d9312b7ABe6) [privacy-boost/ExternalCallGateway]
    +++ description: Gateway executing pool-authorized external calls against an allowlist of target addresses and function selectors, with optional input/output token constraints. Enforces proof-bound settlement receipts and redeposits returned funds into the pool.
```

```diff
+   Status: CREATED
    contract TreasuryMultisig (base:0x04484B6065A43fa286e05E9C28a6c4Db77d917f8) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Groth16PortalDepositVerifier (base:0x0c8bb018a3d8DF4c5fC86518ca57F8E1445BCF63) [privacy-boost/Groth16PortalDepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost portal deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract AuthRegistryProxyAdmin (base:0x321e0edAb1b628aEF03DBe19CC9C7dAB844f84bc) [global/ProxyAdmin]
    +++ description: Admin contract of the AuthRegistry proxy.
```

```diff
+   Status: CREATED
    contract TokenRegistryProxyAdmin (base:0x32b0998c86d33b1b6898F486dC78D80FaA27095f) [global/ProxyAdmin]
    +++ description: Admin contract of the TokenRegistry proxy.
```

```diff
+   Status: CREATED
    contract TokenRegistry (base:0x3A0bea3a715881793cFD698dDEBcF03784f0bE03) [privacy-boost/TokenRegistry]
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (base:0x40e93d3357A5A3d249437717Da936f6141ba85cE) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract OperatorMultisig (base:0x420A8a682892bae85cba7fb0e5Cd806807C5Bf95) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AuthRegistry (base:0x4daC7dA2c8cA097B3e0FF42aBFCebd2833196eB3) [privacy-boost/AuthRegistry_v2]
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
```

```diff
+   Status: CREATED
    contract PrivacyBoost (base:0x71A0fD3C76E3E937d8275A3cb6a467b70123bD40) [privacy-boost/PrivacyBoost_v2]
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
```

```diff
+   Status: CREATED
    contract AdminMultisig (base:0x78DFf7F33E3d5edD68D13D6d1fE23078062866f7) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AuditGateway (base:0x7Bb891f7D7c78A8d6770cb273aBC603A148824b6) [privacy-boost/AuditGateway]
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
```

```diff
+   Status: CREATED
    contract AuthPoseidon (base:0x8b72188D4A15661E0a3D232ACecCA7A26757C42D) [privacy-boost/AuthPoseidon]
    +++ description: Poseidon2 hashing helper used by AuthRegistry to compute account IDs, authorization leaves, spend approval commitments and Merkle tree nodes.
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (base:0x8f394a08A7544daf39aF38FEA5B2E348180bDC05) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16DepositVerifier (base:0xac60252EF8dbC139e0da63cE7F2a13D25a5B627d) [privacy-boost/Groth16DepositVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (base:0xB144eb785E2CCe17681395Cd475093C01AEeb11e) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

```diff
+   Status: CREATED
    contract AuditGatewayProxyAdmin (base:0xB32ef2884794999e1E260a3f68368A24CEF25b35) [global/ProxyAdmin]
    +++ description: Admin contract of the AuditGateway proxy.
```

```diff
+   Status: CREATED
    contract PrivacyBoostProxyAdmin (base:0xd4C0599a5d9A2CcA46Ee05a03405B3ad3407b15e) [global/ProxyAdmin]
    +++ description: Admin contract of the PrivacyBoost proxy.
```

Generated with discovered.json: 0x463024279042887100045264ef97bfab9d92af87

# Diff at Mon, 28 Sep 2026 14:01:06 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fbb62178514657dac087ecb2d9e8937daa7f4e31 block: 1789464689
- current timestamp: 1790604001

## Description

Redeployed identical PrivacyBoost implementation (https://disco.l2beat.com/diff/oeth:0x9CB144D35748932EC44950d0837248fcF8747828/oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002) together with redeploying three verifiers (Groth16EpochVerifier, Groth16ForcedVerifier and Groth16GiftClaimVerifier).

These three verifiers have different verification keys because forced withdrawal and gift claim circuits were recompiled with gnark v0.16.3 after the EdDSA signature check was rewritten to a double-base scalar multiplication ([PR #10](https://github.com/sunnyside-io/privacy-boost-protocol/pull/10)) and some circuit shapes are no longer supported. New circuits also introduce a new trusted setup.

Trusted setup artifacts are not yet published so the verification keys could not be regenerated.

## Watched changes

```diff
-   Status: DELETED
    contract Groth16GiftClaimVerifier (oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1.from:
-        "oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4"
+        "oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670"
      receivedPermissions.5:
-        {"permission":"interact","from":"oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641","description":"register and replace the Groth16 verification keys used to validate forced withdrawal proofs.","role":".owner"}
      receivedPermissions.6:
+        {"permission":"interact","from":"oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE","description":"register and replace the Groth16 verification keys used to validate forced withdrawal proofs.","role":".owner"}
      receivedPermissions.7.from:
-        "oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6"
+        "oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B"
    }
```

```diff
-   Status: DELETED
    contract Groth16ForcedVerifier (oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
-   Status: DELETED
    contract Groth16EpochVerifier (oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

```diff
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      values.$implementation:
-        "oeth:0x9CB144D35748932EC44950d0837248fcF8747828"
+        "oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002"
      values.$pastUpgrades.2:
+        ["2026-09-23T22:24:33.000Z","0x5bca65b825c2f2679d0fbe2d3e0285218e9c988e3f0d6484a6baaa879b52ac0f",["oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002"]]
      values.$upgradeCount:
-        2
+        3
+++ description: Groth16 verifier used for private transfer / withdrawal epoch proofs.
+++ severity: HIGH
      values.epochVerifier:
-        "oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6"
+        "oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B"
+++ description: Groth16 verifier used for forced withdrawal proofs.
+++ severity: HIGH
      values.forcedVerifier:
-        "oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641"
+        "oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE"
+++ description: Groth16 verifier for private gift settlement and public gift exit proofs.
+++ severity: HIGH
      values.giftClaimVerifier:
-        "oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4"
+        "oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670"
      implementationNames.oeth:0x9CB144D35748932EC44950d0837248fcF8747828:
-        "PrivacyBoost"
      implementationNames.oeth:0x319785d27Bd9889248804FA803FAC3e58D9ca002:
+        "PrivacyBoost"
    }
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (oeth:0x3C0028300aA32e5B0069fc4731D367E40BCF4670) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (oeth:0xA307E5d45Dee6F1EF1F7ef67619a0aFE8DcdacFE) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (oeth:0xac23C35cBA4a6C60EccBef31bC59Eacc2868663B) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

Generated with discovered.json: 0xc6ebfe38b90e9e1a93a8c18723d631f47cbc7c66

# Diff at Wed, 23 Sep 2026 05:48:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789464689
- current timestamp: 1789464689

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464689 (main branch discovery), not current.

```diff
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xe5042ac536bd15f08966b8dde38ce2896df12977

# Diff at Mon, 21 Sep 2026 11:24:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789464689
- current timestamp: 1789464689

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464689 (main branch discovery), not current.

```diff
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9ac603c57ad91863c85292df4556b25601017d1b

# Diff at Fri, 18 Sep 2026 10:24:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1789464689
- current timestamp: 1789464689

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464689 (main branch discovery), not current.

```diff
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin] {
    +++ description: Admin contract of the TokenRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuditGateway proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin] {
    +++ description: Admin contract of the PrivacyBoost proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin] {
    +++ description: Admin contract of the AuthRegistry proxy.
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xb9af5c546d75b043689729ae7f53fcddf1770aee

# Diff at Tue, 15 Sep 2026 09:32:35 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@24f869586e8e8385e009b6c9ee143df521270ecb block: 1788787273
- current timestamp: 1789464689

## Description

Added a new member to the admin ms: 2/3 -> 3/4.

## Watched changes

```diff
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "oeth:0xcf01AB4fa0C5796811Ad939daB8dEd833cf90683"
      values.$members.1:
-        "oeth:0x90d3EbF1bbE3075F41772bB6f0A54e6038C84244"
+        "oeth:0xB30347E816B525453468cC95C17231Ab04a0C0A9"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "3 of 4 (75%)"
    }
```

Generated with discovered.json: 0xc76ccb0fee3a5b19ee4d7ec47ec000263a8103bb

# Diff at Mon, 07 Sep 2026 13:24:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@67fdb90ab08ace2a9b29f762ed2ddc4056f5d916 block: 1787302421
- current timestamp: 1788787273

## Description

Feature upgrade: replaces PrivacyBoost/AuthRegistry logic and all three verifiers, adds portal and gift features + verifiers, an external-call gateway, and expands the token registry to 11 assets. Auth snapshots are **removed**. New keys remain unverified because the trusted setup records are not yet published.

external call gateway: whitelisted defi interactions

portal: reusable recipient addresses

gift: claim to a custom address (private or public) using a 'gift note'

AuthRegistry: https://disco.l2beat.com/diff/oeth:0xcCdF755866c708A4a8D0002DC3f1a574226DF38b/oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a

TokenRegistry: https://disco.l2beat.com/diff/oeth:0x238e6ec4968c9b00b16293139951c23815Ca1134/oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19

AuditGateway: https://disco.l2beat.com/diff/oeth:0xfEfb6bD314680BDbc1B00FE2eA5A038655Bb4478/oeth:0x384D1460107D88b1a21CA202825583c19cb6A808

PrivacyBoost: https://disco.l2beat.com/diff/oeth:0x0b9B98d3B95D74487C481e7830ab440896aE62E5/oeth:0x9CB144D35748932EC44950d0837248fcF8747828

## Watched changes

```diff
    contract AuthRegistry (oeth:0x54e87D7D0E420B24B9FdFE9cFcAe88162093A48f) [privacy-boost/AuthRegistry_v2] {
    +++ description: Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly.
      template:
-        "privacy-boost/AuthRegistry"
+        "privacy-boost/AuthRegistry_v2"
      sourceHashes.1:
-        "0x6428f3cd5084b5378b6215a3d5732d338b7579e92f92b364ee6f1db1cd9c9f16"
+        "0x53a840fbb8f7f80637b9be2a5f960b7901c110d9a8e08d65befb06d6532b110a"
      description:
-        "Registry of account authorization keys for the PrivacyBoost pool. Accounts register BabyJubJub approval public keys into Merkle trees with EIP-712 owner signatures (submitted directly or through allowed relays), and can rotate or revoke them. PrivacyBoost snapshots the tree roots and epoch proofs validate spend authorization against them."
+        "Registry of PrivacyBoost account authorization keys and onchain spend approvals. Supports BabyJubJub keys authorized by account-owner signatures, approval-only accounts and revocable batches of spend approvals. Tracks current and recently superseded auth roots; forced withdrawals validate live auth records directly."
      values.$implementation:
-        "oeth:0xcCdF755866c708A4a8D0002DC3f1a574226DF38b"
+        "oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a"
      values.$pastUpgrades.2:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a"]]
      values.$upgradeCount:
-        2
+        3
      values.AUTH_ROOT_HISTORY_SIZE:
-        64
+++ description: External Poseidon2 helper for account IDs, authorization leaves and auth Merkle tree hashing.
+++ severity: HIGH
      values.authPoseidon:
+        "oeth:0x09257a2B24C27586c2Db2C18c4b53bE459c7e870"
+++ description: Maximum lifetime of an onchain spend approval, in seconds.
+++ severity: HIGH
      values.MAX_APPROVAL_LIFETIME:
+        2592000
      fieldMeta.authPoseidon:
+        {"severity":"HIGH","description":"External Poseidon2 helper for account IDs, authorization leaves and auth Merkle tree hashing."}
      fieldMeta.MAX_APPROVAL_LIFETIME:
+        {"severity":"HIGH","description":"Maximum lifetime of an onchain spend approval, in seconds."}
      implementationNames.oeth:0xcCdF755866c708A4a8D0002DC3f1a574226DF38b:
-        "AuthRegistry"
      implementationNames.oeth:0xA2072F7B4b261F997035f9522648c7c5bAF9370a:
+        "AuthRegistry"
    }
```

```diff
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5","description":"register and replace the Groth16 verification keys used to validate deposit epoch proofs.","role":".owner"}
      receivedPermissions.1:
+        {"permission":"interact","from":"oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4","description":"register and replace the Groth16 verification keys used to validate gift settlement and public gift exit proofs.","role":".owner"}
      receivedPermissions.2:
+        {"permission":"interact","from":"oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955","description":"set the guardian, install or remove external call policies, pause or unpause the gateway, and sweep stranded tokens back to the pool while paused.","role":".owner"}
      receivedPermissions.4:
+        {"permission":"interact","from":"oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6","description":"register and replace the Groth16 verification keys used to validate portal deposit epoch proofs.","role":".owner"}
      receivedPermissions.1.description:
-        "register and replace the Groth16 verification keys used to validate epoch proofs."
+        "register and replace the Groth16 verification keys used to validate forced withdrawal proofs."
      receivedPermissions.1.from:
-        "oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b"
+        "oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641"
      receivedPermissions.7:
+        {"permission":"interact","from":"oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6","description":"register and replace the Groth16 verification keys used to validate epoch proofs.","role":".owner"}
      receivedPermissions.4:
-        {"permission":"interact","from":"oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924","description":"register and replace the Groth16 verification keys used to validate deposit proofs.","role":".owner"}
      receivedPermissions.5:
-        {"permission":"interact","from":"oeth:0xca689828854a422CF1f778be03CA80549408F620","description":"replace the epoch, deposit and forced withdrawal proof verifiers, set the withdrawal fee (up to 10%), and set the treasury and operator addresses.","role":".owner"}
      receivedPermissions.6.description:
-        "register and replace the Groth16 verification keys used to validate forced withdrawal proofs."
+        "replace all five proof verifiers, set withdrawal and portal sweep fees (each up to 10%), set token-specific portal minimum sweeps, and change the treasury, operator and gateway route manager."
      receivedPermissions.6.from:
-        "oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67"
+        "oeth:0xca689828854a422CF1f778be03CA80549408F620"
    }
```

```diff
-   Status: DELETED
    contract Groth16EpochVerifier (oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b) [privacy-boost/Groth16EpochVerifier]
    +++ description: Groth16 verifier for PrivacyBoost private transfer / withdrawal epoch proofs. Verification keys are stored in SSTORE2 data contracts, keyed by circuit configuration (max transfers, inputs and outputs per transfer). Registered epoch keys are not enumerable on-chain.
```

```diff
    EOA (oeth:0x6Bd37032571F47e50f312542ae05D548B69DC9B0) {
    +++ description: None
      receivedPermissions.1.description:
-        "submit epochs of private transfers, withdrawals and deposits with validity proofs, and snapshot auth tree roots."
+        "submit private transfer, withdrawal, deposit, portal deposit and gift settlement epochs with validity proofs, and simulate gateway withdrawals."
    }
```

```diff
    contract OperatorMultisig (oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955","description":"pause the gateway and remove external call policies.","role":".guardian"}
      receivedPermissions.2:
+        {"permission":"interact","from":"oeth:0xca689828854a422CF1f778be03CA80549408F620","description":"approve or revoke external gateway routes used by proof-authorized withdrawals.","role":".gatewayRouteManager"}
      receivedPermissions.1.description:
-        "manage the relay allowlist and schedule changes of the auth snapshot interval."
+        "manage the allowlist of relays that submit epochs to the pool."
    }
```

```diff
    contract TokenRegistry (oeth:0x867872f80b1e22D30C4b06FcB474aC10B9DAA2f6) [privacy-boost/TokenRegistry] {
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
      values.$implementation:
-        "oeth:0x238e6ec4968c9b00b16293139951c23815Ca1134"
+        "oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19"
      values.$pastUpgrades.1:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19"]]
      values.$upgradeCount:
-        1
+        2
+++ description: Latest token ID assigned; tokens are registered with IDs 1..nextId.
      values.nextId:
-        4
+        11
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.4:
+        {"tokenType":0,"tokenAddress":"oeth:0x68f180fcCe6836688e9084f035309E29Bf0A2095","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.5:
+        {"tokenType":0,"tokenAddress":"oeth:0x1F32b1c2345538c0c6f582fCB022739c4A194Ebb","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.6:
+        {"tokenType":0,"tokenAddress":"oeth:0x9560e827aF36c94D2Ac33a39bCE1Fe78631088Db","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.7:
+        {"tokenType":0,"tokenAddress":"oeth:0xDCB612005417Dc906fF72c87DF732e5a90D49e11","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.8:
+        {"tokenType":0,"tokenAddress":"oeth:0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.9:
+        {"tokenType":0,"tokenAddress":"oeth:0xC30ce6A5758786e0F640cC5f881Dd96e9a1C5C59","tokenSubId":0}
+++ description: Registered tokens (token type, token address, sub-id) by token ID.
      values.tokens.10:
+        {"tokenType":0,"tokenAddress":"oeth:0x3d63934715b6D4c4DFbBC1a00Fe2A2145079DD76","tokenSubId":0}
      implementationNames.oeth:0x238e6ec4968c9b00b16293139951c23815Ca1134:
-        "TokenRegistry"
      implementationNames.oeth:0x86A891632594Ae26834275925Eb4Fde37F1eBb19:
+        "TokenRegistry"
    }
```

```diff
    contract AuditGateway (oeth:0xb328535aB3bCe578996AE9af5A7f44f175721118) [privacy-boost/AuditGateway] {
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
      values.$implementation:
-        "oeth:0xfEfb6bD314680BDbc1B00FE2eA5A038655Bb4478"
+        "oeth:0x384D1460107D88b1a21CA202825583c19cb6A808"
      values.$pastUpgrades.1:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0x384D1460107D88b1a21CA202825583c19cb6A808"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.oeth:0xfEfb6bD314680BDbc1B00FE2eA5A038655Bb4478:
-        "AuditGateway"
      implementationNames.oeth:0x384D1460107D88b1a21CA202825583c19cb6A808:
+        "AuditGateway"
    }
```

```diff
-   Status: DELETED
    contract Groth16DepositVerifier (oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924) [privacy-boost/Groth16DepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts, registered per supported batch size.
```

```diff
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost_v2] {
    +++ description: Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits.
      template:
-        "privacy-boost/PrivacyBoost"
+        "privacy-boost/PrivacyBoost_v2"
      sourceHashes.1:
-        "0x0969b8ba50a27e47a32264c554c7bb5f41f38b4371347f61b08d4d8ac55ce613"
+        "0xa93601acbe9c964bab9c061132f2a8b35338b4dfbacee9bf924163d745e04405"
      description:
-        "Main contract of the PrivacyBoost private transfer pool. It escrows registered ERC-20 tokens deposited against note commitments, and lets allowed relays batch private transfers and withdrawals into epochs that are verified with Groth16 proofs against a note Merkle tree. Users can exit without relay cooperation via a delayed forced withdrawal with their own proof."
+        "Main contract of the PrivacyBoost pool. Escrows ERC-20 tokens and verifies relay-submitted private transfer, withdrawal, deposit, portal deposit and gift settlement proofs. Supports approved external gateway calls and permissionless exits through delayed forced withdrawals or public gift exits."
      values.$implementation:
-        "oeth:0x0b9B98d3B95D74487C481e7830ab440896aE62E5"
+        "oeth:0x9CB144D35748932EC44950d0837248fcF8747828"
      values.$pastUpgrades.1:
+        ["2026-09-03T02:33:25.000Z","0xdb489f72d2b3e0cdab34535d416d81f14c6ca3d74d30c68e7f02cb2017fc035c",["oeth:0x9CB144D35748932EC44950d0837248fcF8747828"]]
      values.$upgradeCount:
-        1
+        2
      values.authSnapshotInterval:
-        30
      values.authSnapshotScheduleVersion:
-        0
      values.authSnapshotStartBlock:
-        0
      values.authSnapshotStartRound:
-        0
      values.currentAuthSnapshotInterval:
-        30
+++ description: Groth16 verifier used for deposit epoch proofs.
+++ severity: HIGH
      values.depositVerifier:
-        "oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924"
+        "oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5"
+++ description: Groth16 verifier used for private transfer / withdrawal epoch proofs.
+++ severity: HIGH
      values.epochVerifier:
-        "oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b"
+        "oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6"
+++ description: Groth16 verifier used for forced withdrawal proofs.
+++ severity: HIGH
      values.forcedVerifier:
-        "oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67"
+        "oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641"
      values.latestSnapshotRound:
-        5195055
      values.maxForcedInputs:
-        8
+        13
      values.maxOutputsPerTransfer:
-        11
+        201
      values.pendingAuthSnapshotEffectiveBlock:
-        0
      values.pendingAuthSnapshotInterval:
-        0
      values.pendingAuthSnapshotStartRound:
-        0
      values.gatewayRouteManager:
+        "oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B"
+++ description: Approved synchronous gateway routes for proof-authorized external calls.
+++ severity: HIGH
      values.gateways:
+        ["oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955"]
+++ description: Groth16 verifier for private gift settlement and public gift exit proofs.
+++ severity: HIGH
      values.giftClaimVerifier:
+        "oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4"
+++ description: Maximum age in blocks of a superseded auth root accepted for epoch and private gift settlement proofs.
+++ severity: HIGH
      values.maxEpochAuthStalenessBlocks:
+        300
+++ description: Maximum age in blocks of a superseded auth root accepted for public gift exits. Despite its legacy name, this does not govern forced withdrawals, which check the live auth record at request time.
+++ severity: HIGH
      values.maxForcedWithdrawalAuthStalenessBlocks:
+        500
+++ description: Groth16 verifier for portal deposit proofs.
+++ severity: HIGH
      values.portalDepositVerifier:
+        "oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6"
+++ description: Minimum gross amount per token ID required for a portal sweep, in token base units; defaults to zero.
      values.portalMinimumSweeps:
+        {"1":200000000000000,"2":"5000000000000000000","3":500000,"4":500000,"5":650,"6":170000000000000,"7":"25000000000000000000","8":400000,"9":"500000000000000000"}
+++ description: Portal sweep fee in basis points, paid to the sweeper and snapshotted when the deposit is requested.
      values.portalSweepFeeBps:
+        0
      fieldMeta.operator:
-        {"severity":"HIGH"}
      fieldMeta.allowedRelays.severity:
-        "HIGH"
      fieldMeta.authRegistry.description:
-        "Registry of account authorization keys whose tree roots are snapshotted and used to validate spend authorization in epoch proofs."
+        "Registry of account authorization keys and spend approvals used to validate spend authorization."
      fieldMeta.treasury.severity:
-        "HIGH"
      fieldMeta.cancelDelay.severity:
+        "HIGH"
      fieldMeta.forcedWithdrawalDelay.severity:
+        "HIGH"
      fieldMeta.authSnapshotInterval:
-        {"description":"Block interval between snapshots of auth tree roots."}
      fieldMeta.gateways:
+        {"severity":"HIGH","description":"Approved synchronous gateway routes for proof-authorized external calls."}
      fieldMeta.portalMinimumSweeps:
+        {"description":"Minimum gross amount per token ID required for a portal sweep, in token base units; defaults to zero."}
      fieldMeta.portalDepositVerifier:
+        {"severity":"HIGH","description":"Groth16 verifier for portal deposit proofs."}
      fieldMeta.giftClaimVerifier:
+        {"severity":"HIGH","description":"Groth16 verifier for private gift settlement and public gift exit proofs."}
      fieldMeta.maxEpochAuthStalenessBlocks:
+        {"severity":"HIGH","description":"Maximum age in blocks of a superseded auth root accepted for epoch and private gift settlement proofs."}
      fieldMeta.maxForcedWithdrawalAuthStalenessBlocks:
+        {"severity":"HIGH","description":"Maximum age in blocks of a superseded auth root accepted for public gift exits. Despite its legacy name, this does not govern forced withdrawals, which check the live auth record at request time."}
      fieldMeta.portalSweepFeeBps:
+        {"description":"Portal sweep fee in basis points, paid to the sweeper and snapshotted when the deposit is requested."}
      implementationNames.oeth:0x0b9B98d3B95D74487C481e7830ab440896aE62E5:
-        "PrivacyBoost"
      implementationNames.oeth:0x9CB144D35748932EC44950d0837248fcF8747828:
+        "PrivacyBoost"
    }
```

```diff
-   Status: DELETED
    contract Groth16ForcedVerifier (oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67) [privacy-boost/Groth16ForcedVerifier]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs, used by the permissionless exit path. Verification keys are stored in SSTORE2 data contracts, registered per supported input count.
```

```diff
+   Status: CREATED
    contract AuthPoseidon (oeth:0x09257a2B24C27586c2Db2C18c4b53bE459c7e870) [privacy-boost/AuthPoseidon]
    +++ description: Poseidon2 hashing helper used by AuthRegistry to compute account IDs, authorization leaves, spend approval commitments and Merkle tree nodes.
```

```diff
+   Status: CREATED
    contract Groth16DepositVerifier (oeth:0x16e1dE876dEB1C3251A1E923A206605D084F25C5) [privacy-boost/Groth16DepositVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16GiftClaimVerifier (oeth:0x249ae8887E15e3728187dd4E341a66cb0221B1B4) [privacy-boost/Groth16GiftClaimVerifier]
    +++ description: Groth16 verifier for PrivacyBoost gift settlement and public gift exit proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract ExternalCallGateway (oeth:0x54B576782d3CE325CAc9861E17bB5d7926e41955) [privacy-boost/ExternalCallGateway]
    +++ description: Gateway executing pool-authorized external calls against an allowlist of target addresses and function selectors, with optional input/output token constraints. Enforces proof-bound settlement receipts and redeposits returned funds into the pool.
```

```diff
+   Status: CREATED
    contract Groth16PortalDepositVerifier (oeth:0x6806eA551C3c8350Ab156eC5001D28705dCda2B6) [privacy-boost/Groth16PortalDepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost portal deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (oeth:0x78ff16aD4D38e560B81A7B33ae06607fe69D6641) [privacy-boost/Groth16ForcedVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs. Verification keys are stored in SSTORE2 data contracts.
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (oeth:0xab52453B02ca68cfbe7B264d3C4bBa566198C6B6) [privacy-boost/Groth16EpochVerifier_v2]
    +++ description: Groth16 verifier for PrivacyBoost private transfer and withdrawal epochs. Keys are indexed by (max transfers, inputs per transfer, outputs per transfer). The nested key registry is not enumerable and emits no registration events; discovery monitors the reviewed production circuit configurations.
```

## Source code changes

```diff
.../AuditGateway/AuditGateway.sol                  |    37 +
 .../projects/privacy-boost/.flat/AuthPoseidon.sol  |   482 +
 .../AuthRegistry/AuthRegistry.sol                  |  1260 ++-
 .../privacy-boost/.flat/ExternalCallGateway.sol    |  4803 ++++++++
 .../Groth16DepositVerifier.sol                     |     1 +
 .../Groth16EpochVerifier.sol                       |    34 +
 .../Groth16ForcedVerifier.sol                      |     1 +
 .../.flat/Groth16GiftClaimVerifier.sol             |   465 +
 .../.flat/Groth16PortalDepositVerifier.sol         |   451 +
 .../PrivacyBoost/PrivacyBoost.sol                  | 11332 +++++++++++++++----
 10 files changed, 16616 insertions(+), 2250 deletions(-)
```

Generated with discovered.json: 0x7214da74ad7f19593258c48f8c4590657cef22ea

# Diff at Fri, 21 Aug 2026 08:54:45 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current timestamp: 1787302421

## Description

Initial discovery of privacy boost.

## Initial discovery

```diff
+   Status: CREATED
    contract TokenRegistryProxyAdmin (oeth:0x11B75DE42f6107AE4D5C50e4e34af6E34F63C0dd) [global/ProxyAdmin]
    +++ description: Admin contract of the TokenRegistry proxy.
```

```diff
+   Status: CREATED
    contract AuthRegistry (oeth:0x54e87D7D0E420B24B9FdFE9cFcAe88162093A48f) [privacy-boost/AuthRegistry]
    +++ description: Registry of account authorization keys for the PrivacyBoost pool. Accounts register BabyJubJub approval public keys into Merkle trees with EIP-712 owner signatures (submitted directly or through allowed relays), and can rotate or revoke them. PrivacyBoost snapshots the tree roots and epoch proofs validate spend authorization against them.
```

```diff
+   Status: CREATED
    contract AdminMultisig (oeth:0x6476cBeBbce2673aeDAa464a4b9f31FD284aA0dC) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Groth16EpochVerifier (oeth:0x67b1bD839203223870fBF51e4CDf2104E3Ca966b) [privacy-boost/Groth16EpochVerifier]
    +++ description: Groth16 verifier for PrivacyBoost private transfer / withdrawal epoch proofs. Verification keys are stored in SSTORE2 data contracts, keyed by circuit configuration (max transfers, inputs and outputs per transfer). Registered epoch keys are not enumerable on-chain.
```

```diff
+   Status: CREATED
    contract OperatorMultisig (oeth:0x78a927114A20Fb34b9d8d9c6a9A75E65f918D52B) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TokenRegistry (oeth:0x867872f80b1e22D30C4b06FcB474aC10B9DAA2f6) [privacy-boost/TokenRegistry]
    +++ description: Registry mapping compact token IDs to the ERC-20 tokens accepted by the PrivacyBoost pool.
```

```diff
+   Status: CREATED
    contract AuditGatewayProxyAdmin (oeth:0x96f3E5551E1330f31974597217019812667544c8) [global/ProxyAdmin]
    +++ description: Admin contract of the AuditGateway proxy.
```

```diff
+   Status: CREATED
    contract PrivacyBoostProxyAdmin (oeth:0x9d3F3CcD3c7a084eE73C4584CE33e77CEdaEc7E2) [global/ProxyAdmin]
    +++ description: Admin contract of the PrivacyBoost proxy.
```

```diff
+   Status: CREATED
    contract AuditGateway (oeth:0xb328535aB3bCe578996AE9af5A7f44f175721118) [privacy-boost/AuditGateway]
    +++ description: Manages the list of auditors authorized to query private user data through the Audit API of the TEE, and stores an onchain log of every audit access so that users can publicly verify whether and when their private data was disclosed.
```

```diff
+   Status: CREATED
    contract TreasuryMultisig (oeth:0xc82018cbC82A50064e3DdEF79EAdC319710Ffc5e) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Groth16DepositVerifier (oeth:0xC829061276e95D11aF92E678DE2B767AcFB4e924) [privacy-boost/Groth16DepositVerifier]
    +++ description: Groth16 verifier for PrivacyBoost deposit epoch proofs. Verification keys are stored in SSTORE2 data contracts, registered per supported batch size.
```

```diff
+   Status: CREATED
    contract PrivacyBoost (oeth:0xca689828854a422CF1f778be03CA80549408F620) [privacy-boost/PrivacyBoost]
    +++ description: Main contract of the PrivacyBoost private transfer pool. It escrows registered ERC-20 tokens deposited against note commitments, and lets allowed relays batch private transfers and withdrawals into epochs that are verified with Groth16 proofs against a note Merkle tree. Users can exit without relay cooperation via a delayed forced withdrawal with their own proof.
```

```diff
+   Status: CREATED
    contract Groth16ForcedVerifier (oeth:0xF023c61C5c745Be40fd30B0d48C0929839Ec3C67) [privacy-boost/Groth16ForcedVerifier]
    +++ description: Groth16 verifier for PrivacyBoost forced withdrawal proofs, used by the permissionless exit path. Verification keys are stored in SSTORE2 data contracts, registered per supported input count.
```

```diff
+   Status: CREATED
    contract AuthRegistryProxyAdmin (oeth:0xfB66dfD80B9a96c2BF2bcfDC5E6715C48916eD6C) [global/ProxyAdmin]
    +++ description: Admin contract of the AuthRegistry proxy.
```
