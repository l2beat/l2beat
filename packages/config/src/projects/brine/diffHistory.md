Generated with discovered.json: 0xa14995db74a2ca53d4fe3682a4507742d4694020

# Diff at Mon, 14 Dec 2026 17:52:44 GMT:

- id: 6ca13b3a
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1777891418
- current timestamp: 1777891418

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    contract StarkExchange (eth:0x1390f521A79BaBE99b69B37154D63D431da27A07) [starkex/StarkExchange] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      values.$bytecodeAddresses:
+        ["eth:0x105111149154d4D7D393d517d0d3d395149050D5","eth:0x11115413d4D25517d393D517D0D05390d1531151","eth:0x11115413d4d25517D25394D551919250D2515395","eth:0x115395149657D113D154d7D393d517D1561254d5","eth:0x13D491115497d493D3d517D25390d3D4949150d5","eth:0x24b7383abA1037bABa1037B3103137BAB7323997","eth:0x2e7075626C6963496E70757420646F6573206e6F","eth:0x454e5452595f414C52454144595f455849535453","eth:0x474f5645524E4f525f53454C465f52454d4f5645","eth:0x494E56414c49445f41535345545f535452494E47","eth:0x494e53554646494349454E545f42414C414e4345","eth:0x4e4F545f45524332305F41535345545f54595045","eth:0x616374696f6E2062617463682E496e76616c6964","eth:0x6d736748617368206f7574206F662072616E6765","eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"]
    }
```

```diff
    contract DACommittee (eth:0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) [starkex/Committee] {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) [starkex/GpsFactRegistryAdapter] {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OrderRegistry (eth:0x806d435a82B0381bD884540c2235147c13B97fe6) [starkex/OrderRegistry] {
    +++ description: Helper contract for registering limit orders from L1.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x63de1a9a3662161fc770d1625c28213ef3c13621

# Diff at Fri, 16 Oct 2026 05:36:47 GMT:

- id: fb628732
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1777891418
- current timestamp: 1777891418

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    contract StarkExchange (eth:0x1390f521A79BaBE99b69B37154D63D431da27A07) [starkex/StarkExchange] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x8965de73f89697f4529c3dea79bf6254dba1efb2

# Diff at Mon, 07 Sep 2026 08:37:42 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1777891418
- current timestamp: 1777891418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    external contract (eth:0x21F9eC47b19d95b5C2DDFB6Ae5D4F92fAdacAEc4) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Administer the CallProxy's `GOVERNANCE_ADMIN` and role-admin hierarchy. This AccessControl role is separate from the outer proxy governor that schedules implementation upgrades.","role":".governanceAdminAC"},{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Grant and revoke application roles, including the `APP_GOVERNOR` role that controls caller-specific fallback routes.","role":".appRoleAdminAC"},{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Route fallback calls from specific callers to a still-active registry in the default verifier's reference chain. This principally determines which verifier and bootloader configuration processes their proof submissions; the proxy's explicit `isValid` entry point always queries the default target.","role":".appGovernorAC"},{"permission":"upgrade","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","delay":691200,"role":".$admin"}]
    }
```

Generated with discovered.json: 0xe2b1ef6a89173aeae91df3b5426689eb631c1d6d

# Diff at Fri, 12 Jun 2026 12:07:44 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@77f62933d564f65f6ab803a9850a637ea4a77091 block: 1777891418
- current timestamp: 1777891418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    EOA  (eth:0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      receivedPermissions.1.description:
-        "Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract."
+        "Permissioned to appoint and remove the Operator, register additional verifier and availability verifier contracts (removals are delayed), set the default vault withdrawal lock, unfreeze the exchange and manage the governor set."
    }
```

Generated with discovered.json: 0x87d3a1e15d8b329e0032ae4fef49660f313eac2a

# Diff at Fri, 12 Jun 2026 10:18:42 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1777891418
- current timestamp: 1777891418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    EOA  (eth:0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x7774fb8b7f26189407a6d213e1b02b1988128d23

# Diff at Tue, 09 Jun 2026 12:43:32 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1777891418
- current timestamp: 1777891418

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    EOA  (eth:0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"governStarknet","from":"eth:0x1390f521A79BaBE99b69B37154D63D431da27A07","role":".$admin"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x1390f521A79BaBE99b69B37154D63D431da27A07","description":"Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract.","role":".$admin"}
    }
```

```diff
    EOA  (eth:0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25) {
    +++ description: None
      receivedPermissions.0.description:
+        "Permissioned to regularly update the state roots of the L2 on L1. Each state update must have been proven via the SHARP verifier and contains commitments to the data that is itself kept offchain."
      receivedPermissions.0.permission:
-        "operateStarkEx"
+        "interact"
    }
```

Generated with discovered.json: 0x0cf520744f3226ae1a186e2d96844709d0d5eb1f

# Diff at Fri, 08 May 2026 07:51:10 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777891418
- current timestamp: 1777891418

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    contract StarkExchange (eth:0x1390f521A79BaBE99b69B37154D63D431da27A07) [starkex/StarkExchange] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.0:
-        "0x2c95972415c771f5ef6d71449bae168597b6c35245fbe8769425e5c9c753e918"
+        "0xa2b51d5024b872eb502c2abfec88397c41c32d42494dd19905514a69d38abfec"
      sourceHashes.1:
-        "0xfb3c0545e8c9aeebaa6547f71087a1ad7d93e3344e0dfdb1051e1a18fd44a18b"
+        "0x9b28596a715350d61f719241f35d6ee159c111c93c05da1d4804157142ee790c"
    }
```

```diff
    contract DACommittee (eth:0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) [starkex/Committee] {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      sourceHashes.0:
-        "0xb7173602faa329abf6af13a2dca4512d58504df7a9a3beace2a8a0470b416b02"
+        "0x3d6dc38f062f4e182e3747ac0f40d99d53cc28b9da249e406ca3f44f77154b29"
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) [starkex/GpsFactRegistryAdapter] {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      sourceHashes.0:
-        "0x3c0fff412189244728e9be021e2c7a1084326cc80e71f930221094909caafec0"
+        "0x1bb1677263f0cad4764f3620f45cf353df37fb489e3404889126f7897afcdffd"
    }
```

Generated with discovered.json: 0xe6d07ef9eaeb0a5f0ccc1c0d20a1676ba926b77a

# Diff at Tue, 05 May 2026 10:22:01 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777891418
- current timestamp: 1777891418

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891418 (main branch discovery), not current.

```diff
    contract StarkExchange (eth:0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

```diff
    contract DACommittee (eth:0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

```diff
    contract OrderRegistry (eth:0x806d435a82B0381bD884540c2235147c13B97fe6) {
    +++ description: Helper contract for registering limit orders from L1.
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

Generated with discovered.json: 0x71a2a83ea4dc893703cbd80434860d2c50af4d60

# Diff at Mon, 04 May 2026 10:44:41 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@49e04c9893b7bab5ccd06ae4d7a23fa1d10918a8 block: 1777546397
- current timestamp: 1777891418

## Description

Verifier upgrade finalized, it is now actively used.

## Watched changes

```diff
    contract GpsFactRegistryAdapter (eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      values.hasRegisteredFact:
-        false
+        true
    }
```

Generated with discovered.json: 0xda7aa6b6b512512eff6343c3be20ab039b47b63d

# Diff at Thu, 30 Apr 2026 10:54:20 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@48c82436aca63abdd2a1dd0798daa7eaa9ef5e58 block: 1741185671
- current timestamp: 1777546397

## Description

Verifier automatically changed hasRegisteredFact flag, indicating that verifier upgrade is not finalized yet.

## Watched changes

```diff
    contract GpsFactRegistryAdapter (eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      values.hasRegisteredFact:
-        true
+        false
    }
```

Generated with discovered.json: 0x3f48bb36d2b087c972e9172dc228556809dee41b

# Diff at Wed, 03 Sep 2025 15:52:10 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1741185671
- current timestamp: 1741185671

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1741185671 (main branch discovery), not current.

```diff
+   Status: CREATED
    reference SHARPVerifierCallProxy (eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60)
    +++ description: None
```

Generated with discovered.json: 0xa4ab618498c81228a582d6e84d28204c315236e7

# Diff at Tue, 02 Sep 2025 14:22:36 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ac83bbe73046e5a2b78d713bc6fc2c43f9d130e9 block: 1741185671
- current timestamp: 1741185671

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1741185671 (main branch discovery), not current.

```diff
    contract GpsFactRegistryAdapter (eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      usedTypes.0.arg.760308386675154762009993173725077399730170358078020153308029499928875469870:
+        "Starknet Aggregator (since v0.14.0)"
      usedTypes.0.arg.793595346346724189681221050719974054861327641387231526786912662354259445535:
+        "StarkNet OS (since v0.14.0)"
    }
```

Generated with discovered.json: 0x1ae3e43051c0334ecc5f36dd0817331e76e3754b

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xdb0ca0a29fb1ec4caaf487c02b2f0a3a35a7e2d9

# Diff at Mon, 14 Jul 2025 12:44:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21981345
- current block number: 21981345

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      address:
-        "0x1390f521A79BaBE99b69B37154D63D431da27A07"
+        "eth:0x1390f521A79BaBE99b69B37154D63D431da27A07"
+++ description: Permissioned to upgrade the proxy implementations and access all `onlyGovernance` restricted functions in the various implementation contracts.
+++ severity: HIGH
      values.$admin:
-        "0x303775491494a08b07365938787274F742a81F63"
+        "eth:0x303775491494a08b07365938787274F742a81F63"
      values.$implementation.0:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.$implementation.1:
-        "0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
      values.$implementation.2:
-        "0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
      values.$implementation.3:
-        "0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
+        "eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
      values.$implementation.4:
-        "0x613ee54C54D5548627064B4D648942bF3648f376"
+        "eth:0x613ee54C54D5548627064B4D648942bF3648f376"
      values.$implementation.5:
-        "0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
+        "eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
      values.$implementation.6:
-        "0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
+        "eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
      values.$pastUpgrades.0.2.0:
-        "0xe6785C3AfF4292C9d7c6b039f649672C45CAfFee"
+        "eth:0xe6785C3AfF4292C9d7c6b039f649672C45CAfFee"
      values.$pastUpgrades.0.2.1:
-        "0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
      values.$pastUpgrades.0.2.2:
-        "0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
      values.$pastUpgrades.0.2.3:
-        "0x4b9b30e6E135d5e39345a03F381D9c704b2Af010"
+        "eth:0x4b9b30e6E135d5e39345a03F381D9c704b2Af010"
      values.$pastUpgrades.0.2.4:
-        "0x07228f73AA048f67893F4b966D1D09783EdD8764"
+        "eth:0x07228f73AA048f67893F4b966D1D09783EdD8764"
      values.$pastUpgrades.0.2.5:
-        "0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
+        "eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
      values.$pastUpgrades.0.2.6:
-        "0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
+        "eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
      values.$pastUpgrades.1.2.0:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.$pastUpgrades.1.2.1:
-        "0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
      values.$pastUpgrades.1.2.2:
-        "0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
      values.$pastUpgrades.1.2.3:
-        "0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
+        "eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
      values.$pastUpgrades.1.2.4:
-        "0x613ee54C54D5548627064B4D648942bF3648f376"
+        "eth:0x613ee54C54D5548627064B4D648942bF3648f376"
      values.$pastUpgrades.1.2.5:
-        "0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
+        "eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
      values.$pastUpgrades.1.2.6:
-        "0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
+        "eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
      values.getRegisteredAvailabilityVerifiers.0:
-        "0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"
+        "eth:0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"
      values.getRegisteredVerifiers.0:
-        "0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"
+        "eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"
      values.implementation:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.operators.0:
-        "0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25"
+        "eth:0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25"
      values.orderRegistryAddress:
-        "0x806d435a82B0381bD884540c2235147c13B97fe6"
+        "eth:0x806d435a82B0381bD884540c2235147c13B97fe6"
      values.tokenAdmins.0:
-        "0x4a5e124201c38bf7a618388A8185D3f5C8E9133f"
+        "eth:0x4a5e124201c38bf7a618388A8185D3f5C8E9133f"
      implementationNames.0x1390f521A79BaBE99b69B37154D63D431da27A07:
-        "Proxy"
      implementationNames.0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583:
-        "StarkExchange"
      implementationNames.0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12:
-        "AllVerifiers"
      implementationNames.0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb:
-        "TokensAndRamping"
      implementationNames.0x67e198743BC19fa4757720eDd0e769f8291e1F1D:
-        "StarkExState"
      implementationNames.0x613ee54C54D5548627064B4D648942bF3648f376:
-        "ForcedActions"
      implementationNames.0xb2ED005D0278179001a49a9969BB22BA8e98f31F:
-        "OnchainVaults"
      implementationNames.0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db:
-        "ProxyUtils"
      implementationNames.eth:0x1390f521A79BaBE99b69B37154D63D431da27A07:
+        "Proxy"
      implementationNames.eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583:
+        "StarkExchange"
      implementationNames.eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12:
+        "AllVerifiers"
      implementationNames.eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb:
+        "TokensAndRamping"
      implementationNames.eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D:
+        "StarkExState"
      implementationNames.eth:0x613ee54C54D5548627064B4D648942bF3648f376:
+        "ForcedActions"
      implementationNames.eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F:
+        "OnchainVaults"
      implementationNames.eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db:
+        "ProxyUtils"
    }
```

```diff
    EOA  (0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      address:
-        "0x303775491494a08b07365938787274F742a81F63"
+        "eth:0x303775491494a08b07365938787274F742a81F63"
    }
```

```diff
    EOA  (0x4a5e124201c38bf7a618388A8185D3f5C8E9133f) {
    +++ description: None
      address:
-        "0x4a5e124201c38bf7a618388A8185D3f5C8E9133f"
+        "eth:0x4a5e124201c38bf7a618388A8185D3f5C8E9133f"
    }
```

```diff
    contract DACommittee (0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      address:
-        "0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"
+        "eth:0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.3:
-        "0xFE4913D959064ee0b026ba0cE3Faccc1c5834a00"
+        "eth:0xFE4913D959064ee0b026ba0cE3Faccc1c5834a00"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.2:
-        "0xfceC0b967e4390Eb7Cd4f2318c247eD193fE78E9"
+        "eth:0xfceC0b967e4390Eb7Cd4f2318c247eD193fE78E9"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.1:
-        "0xC37a598468A59D5d6DCeb889847B5824aD61697e"
+        "eth:0xC37a598468A59D5d6DCeb889847B5824aD61697e"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.0:
-        "0x502FffBcdcaA61f19deFBb9b60e799F74FB48Bc1"
+        "eth:0x502FffBcdcaA61f19deFBb9b60e799F74FB48Bc1"
      implementationNames.0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446:
-        "FinalizableCommittee"
      implementationNames.eth:0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446:
+        "FinalizableCommittee"
    }
```

```diff
    EOA  (0x502FffBcdcaA61f19deFBb9b60e799F74FB48Bc1) {
    +++ description: None
      address:
-        "0x502FffBcdcaA61f19deFBb9b60e799F74FB48Bc1"
+        "eth:0x502FffBcdcaA61f19deFBb9b60e799F74FB48Bc1"
    }
```

```diff
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      address:
-        "0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"
+        "eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"
      description:
-        "Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`)."
+        "Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`)."
      values.gpsContract:
-        "0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60"
+        "eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60"
      implementationNames.0x5339AB7557b3152b91A57D10B0Caf5da88Db5143:
-        "GpsFactRegistryAdapter"
      implementationNames.eth:0x5339AB7557b3152b91A57D10B0Caf5da88Db5143:
+        "GpsFactRegistryAdapter"
    }
```

```diff
    contract OrderRegistry (0x806d435a82B0381bD884540c2235147c13B97fe6) {
    +++ description: Helper contract for registering limit orders from L1.
      address:
-        "0x806d435a82B0381bD884540c2235147c13B97fe6"
+        "eth:0x806d435a82B0381bD884540c2235147c13B97fe6"
      implementationNames.0x806d435a82B0381bD884540c2235147c13B97fe6:
-        "OrderRegistry"
      implementationNames.eth:0x806d435a82B0381bD884540c2235147c13B97fe6:
+        "OrderRegistry"
    }
```

```diff
    EOA  (0xC37a598468A59D5d6DCeb889847B5824aD61697e) {
    +++ description: None
      address:
-        "0xC37a598468A59D5d6DCeb889847B5824aD61697e"
+        "eth:0xC37a598468A59D5d6DCeb889847B5824aD61697e"
    }
```

```diff
    EOA  (0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25) {
    +++ description: None
      address:
-        "0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25"
+        "eth:0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25"
    }
```

```diff
    EOA  (0xfceC0b967e4390Eb7Cd4f2318c247eD193fE78E9) {
    +++ description: None
      address:
-        "0xfceC0b967e4390Eb7Cd4f2318c247eD193fE78E9"
+        "eth:0xfceC0b967e4390Eb7Cd4f2318c247eD193fE78E9"
    }
```

```diff
    EOA  (0xFE4913D959064ee0b026ba0cE3Faccc1c5834a00) {
    +++ description: None
      address:
-        "0xFE4913D959064ee0b026ba0cE3Faccc1c5834a00"
+        "eth:0xFE4913D959064ee0b026ba0cE3Faccc1c5834a00"
    }
```

```diff
+   Status: CREATED
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07)
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
```

```diff
+   Status: CREATED
    contract DACommittee (0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446)
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
```

```diff
+   Status: CREATED
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143)
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
```

```diff
+   Status: CREATED
    contract OrderRegistry (0x806d435a82B0381bD884540c2235147c13B97fe6)
    +++ description: Helper contract for registering limit orders from L1.
```

Generated with discovered.json: 0x29ec00e42077d946f5815e0af06d2445e73e927c

# Diff at Fri, 04 Jul 2025 12:18:55 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21981345
- current block number: 21981345

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    EOA  (0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1390f521A79BaBE99b69B37154D63D431da27A07"
+        "eth:0x1390f521A79BaBE99b69B37154D63D431da27A07"
      receivedPermissions.1.from:
-        "ethereum:0x1390f521A79BaBE99b69B37154D63D431da27A07"
+        "eth:0x1390f521A79BaBE99b69B37154D63D431da27A07"
      receivedPermissions.2.from:
-        "ethereum:0x1390f521A79BaBE99b69B37154D63D431da27A07"
+        "eth:0x1390f521A79BaBE99b69B37154D63D431da27A07"
    }
```

```diff
    EOA  (0x4a5e124201c38bf7a618388A8185D3f5C8E9133f) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1390f521A79BaBE99b69B37154D63D431da27A07"
+        "eth:0x1390f521A79BaBE99b69B37154D63D431da27A07"
    }
```

```diff
    EOA  (0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1390f521A79BaBE99b69B37154D63D431da27A07"
+        "eth:0x1390f521A79BaBE99b69B37154D63D431da27A07"
    }
```

Generated with discovered.json: 0x5b8deecdd08e5a8efa3f3af36b835f9bf8a8c0c0

# Diff at Tue, 27 May 2025 08:26:34 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 21981345
- current block number: 21981345

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.7:
-        "0xadae235d029868dddc287e823167705942660a99a9154a4e487f5dfb4ddd01c9"
      sourceHashes.6:
-        "0x2c95972415c771f5ef6d71449bae168597b6c35245fbe8769425e5c9c753e918"
      sourceHashes.5:
-        "0x0e101cfdb791ca1a86402273377c7da5e67225cf5799ac2f51d9a940227ee6be"
      sourceHashes.4:
-        "0x7d557870276c694154e12790f8c0c09930c8c75320f470c47b67968bffd536a6"
      sourceHashes.3:
-        "0xd5b06286e3bf5dccd0bb360c8cc876aec0a2ce288120d9f83dec45fa47c1aabc"
      sourceHashes.2:
-        "0x2a703c051ff2524868f044282fc50b01913736a92f794b64b31bd31363cd3fca"
      sourceHashes.1:
-        "0x75d386d73767f57d5f11c11f7bf837a48cd417754eea559931fc98a96ef34152"
+        "0x2c95972415c771f5ef6d71449bae168597b6c35245fbe8769425e5c9c753e918"
      sourceHashes.0:
-        "0x70e4767336d4a44ecedb78b7cef6dc2810f5d8bc87a46c360083e65af451cb97"
+        "0xfb3c0545e8c9aeebaa6547f71087a1ad7d93e3344e0dfdb1051e1a18fd44a18b"
    }
```

Generated with discovered.json: 0xde89159d184078e4cd96eb6468df172772f199b0

# Diff at Fri, 23 May 2025 09:40:54 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21981345
- current block number: 21981345

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    EOA  (0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    EOA  (0x4a5e124201c38bf7a618388A8185D3f5C8E9133f) {
    +++ description: None
      receivedPermissions.0.role:
+        ".tokenAdmins"
    }
```

```diff
    EOA  (0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25) {
    +++ description: None
      receivedPermissions.0.role:
+        ".operators"
    }
```

Generated with discovered.json: 0x1b5e1ceb1958024005e9cee6b4b9167ee6fbcd38

# Diff at Tue, 06 May 2025 10:56:47 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 21981345
- current block number: 21981345

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    EOA  (0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x78137e4de2c7ac4cb96bcaa49e70d4cc7b46e729

# Diff at Tue, 29 Apr 2025 08:19:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21981345
- current block number: 21981345

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions:
-        [{"permission":"governStarknet","to":"0x303775491494a08b07365938787274F742a81F63","via":[]},{"permission":"interact","to":"0x303775491494a08b07365938787274F742a81F63","description":"manage the token admin role.","via":[]},{"permission":"interact","to":"0x4a5e124201c38bf7a618388A8185D3f5C8E9133f","description":"Can register new tokens for deposits and withdrawals.","via":[]},{"permission":"operateStarkEx","to":"0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25","via":[]},{"permission":"upgrade","to":"0x303775491494a08b07365938787274F742a81F63","via":[]}]
    }
```

Generated with discovered.json: 0xa34ed00432a98fcbab2c51599710a975bd27e82a

# Diff at Thu, 27 Mar 2025 11:14:04 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21981345
- current block number: 21981345

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      usedTypes.0.arg.2397984267054479079853548842566103781972463965746662494980785692480538410509:
-        "StarkNet OS (Starknet)"
+        "StarkNet OS (since v0.13.3)"
      usedTypes.0.arg.273279642033703284306509103355536170486431195329675679055627933497997642494:
+        "Starknet Aggregator (since v0.13.4)"
      usedTypes.0.arg.2231644845387633655859130162745748394456578773184260372693322394988769337368:
+        "StarkNet OS (since v0.13.4)"
    }
```

Generated with discovered.json: 0xea9fbe5907561aaddd156961bde82cd39dcd8c5d

# Diff at Wed, 19 Mar 2025 13:04:29 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21981345
- current block number: 21981345

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract undefined (0x303775491494a08b07365938787274F742a81F63) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xf605943197f102976643589b49cf766f7901aa0b

# Diff at Tue, 11 Mar 2025 16:09:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4b567159bfa1d1fb03ba2dbc6915b5acc47e00c0 block: 21981345
- current block number: 21981345

## Description

config: starknet/ex operator role description updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.3.permission:
-        "operateStarknet"
+        "operateStarkEx"
    }
```

```diff
    contract undefined (0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25) {
    +++ description: None
      receivedPermissions.0.permission:
-        "operateStarknet"
+        "operateStarkEx"
    }
```

Generated with discovered.json: 0x929bd1440f3e60e1f0acdd71002862922e3e3b67

# Diff at Thu, 06 Mar 2025 15:18:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@64eed24a033030dd2d128180f3ee3f87c3c39f7c block: 21981345
- current block number: 21981345

## Description

config: updates timelock templates, added starknet proghashes to global config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981345 (main branch discovery), not current.

```diff
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      values.programHashMapped:
-        "16830627573509542901909952446321116535677491650708854009406762893086223513"
+        "StarkEx Spot v4.5 (Brine, Canvasconnect, Myria, ReddioEX)"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"15787695375210609250491147414005894154890873413229882671403677761527504080":"Starknet Aggregator (since v0.13.3)","2397984267054479079853548842566103781972463965746662494980785692480538410509":"StarkNet OS (Starknet)","853638403225561750106379562222782223909906501242604214771127703946595519856":"StarkNet OS (Paradex)","3383082961563516565935611087683915026448707331436034043529592588079494402084":"StarkNet OS (old Paradex, old StarkNet)","3485280386001712778192330279103973322645241679001461923469191557000342180556":"StarkEx Spot v3.0 (ImutableX, Layer2FinanceZK)","770346231394331402493200980986217737662224545740427952627288191358999988146":"ApeX-USDT","3174901404014912024702042974619036870715605532092680335571201877913899936957":"StarkEx Spot v4.0 (RhinoFi, Sorare)","16830627573509542901909952446321116535677491650708854009406762893086223513":"StarkEx Spot v4.5 (Brine, Canvasconnect, Myria, ReddioEX)","2530337539466159944237001094809327283009177793361359619481044346150483328860":"ApeX-USDC 20250130","3114724292040200590153042023978438629733352741898912919152162079752811928849":"StarkEx Perp v2.0 ApeX-USDC","217719352201300445998518619904782191262194843262573339166404641663770051805":"StarkNet (old)","3003515909324298587247571665454372831319437787162989623104387385306791861180":"StarkNet (old)","1161178844461337253856226043908368523817098764221830529880464854589141231910":"StarkNet Aggregator (old)","1921772108187713503530008849184725638117898887391063185252422808224349294626":"StarkNet (old)","3258367057337572248818716706664617507069572185152472699066582725377748079373":"StarkNet (old)","407700941260678649793204927710478760533239334662847444187959202896452163393":"StarkNet (old)","1865367024509426979036104162713508294334262484507712987283009063059134893433":"StarkNet (old)","54878256403880350656938046611252303365750679698042371543935159963667935317":"StarkNet (old)","2479841346739966073527450029179698923866252973805981504232089731754042431018":"StarkNet (old)","109586309220455887239200613090920758778188956576212125550190099009305121410":"StarkNet (old)"}}]
    }
```

Generated with discovered.json: 0x097769a31c7e6f6f27670be45218e46fd7ebf208

# Diff at Wed, 05 Mar 2025 14:55:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e85261cbf7cfc5afeac755b44f9df82c8a3c4ba block: 19825361
- current block number: 21981345

## Description

discodrive sn stack and starkex chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.4:
+        {"permission":"upgrade","to":"0x303775491494a08b07365938787274F742a81F63","via":[]}
      issuedPermissions.3:
+        {"permission":"operateStarknet","to":"0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25","via":[]}
      issuedPermissions.2:
+        {"permission":"interact","to":"0x4a5e124201c38bf7a618388A8185D3f5C8E9133f","description":"Can register new tokens for deposits and withdrawals.","via":[]}
      issuedPermissions.1:
+        {"permission":"interact","to":"0x303775491494a08b07365938787274F742a81F63","description":"manage the token admin role.","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "governStarknet"
      values.getActionCount:
-        6
      values.getAssetInfo:
-        []
      values.initializerSize:
-        0
      values.OPERATORS:
-        ["0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25"]
      values.operators:
+        ["0xc3a27F45015E2c36ce3cC78c662c5f259c26Cf25"]
      values.tokenAdmins:
+        ["0x4a5e124201c38bf7a618388A8185D3f5C8E9133f"]
      template:
+        "starkex/StarkExchange"
      description:
+        "Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles."
      fieldMeta:
+        {"$admin":{"severity":"HIGH","description":"Permissioned to upgrade the proxy implementations and access all `onlyGovernance` restricted functions in the various implementation contracts."},"isFinalized":{"severity":"HIGH","description":"Finalizes most of the configuration of the contract, which cannot be changed afterwards (only thorugh an upgrade)."},"DEPOSIT_CANCEL_DELAY":{"description":"The time delay required before canceled deposits to the L2 can be reclaimed."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract DACommittee (0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      name:
-        "Committee"
+        "DACommittee"
      template:
+        "starkex/Committee"
      description:
+        "Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2."
      fieldMeta:
+        {"constructorArgs":{"description":"Includes DAC members and threshold."}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`).
      values.programHashMapped:
+        "16830627573509542901909952446321116535677491650708854009406762893086223513"
      template:
+        "starkex/GpsFactRegistryAdapter"
      description:
+        "Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`16830627573509542901909952446321116535677491650708854009406762893086223513`)."
    }
```

```diff
    contract OrderRegistry (0x806d435a82B0381bD884540c2235147c13B97fe6) {
    +++ description: Helper contract for registering limit orders from L1.
      template:
+        "starkex/OrderRegistry"
      description:
+        "Helper contract for registering limit orders from L1."
    }
```

Generated with discovered.json: 0x37a91c5fcd7430c1e72cc1bc1ad58deae4c53a22

# Diff at Tue, 04 Mar 2025 10:39:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 19825361
- current block number: 19825361

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      sinceBlock:
+        15114701
    }
```

```diff
    contract Committee (0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) {
    +++ description: None
      sinceBlock:
+        15121893
    }
```

```diff
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: None
      sinceBlock:
+        15114702
    }
```

```diff
    contract OrderRegistry (0x806d435a82B0381bD884540c2235147c13B97fe6) {
    +++ description: None
      sinceBlock:
+        15114702
    }
```

Generated with discovered.json: 0xb689c8f0cff8ccccc7fe454d166177d8a5e5b75f

# Diff at Mon, 20 Jan 2025 11:09:21 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 19825361
- current block number: 19825361

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x303775491494a08b07365938787274F742a81F63"
      issuedPermissions.0.to:
+        "0x303775491494a08b07365938787274F742a81F63"
    }
```

Generated with discovered.json: 0x6a5c488540d21df3c349e3b326ae65c77a6354fe

# Diff at Mon, 21 Oct 2024 11:04:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 19825361
- current block number: 19825361

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
      values.$pastUpgrades.1.1:
-        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
+        "0x0ba3606ba4b0ec058a8fe2dfe68bd4f35a321771db1494d350192b5e3025dfb8"
      values.$pastUpgrades.0.2:
+        ["0xe6785C3AfF4292C9d7c6b039f649672C45CAfFee","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x4b9b30e6E135d5e39345a03F381D9c704b2Af010","0x07228f73AA048f67893F4b966D1D09783EdD8764","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
      values.$pastUpgrades.0.1:
-        ["0xe6785C3AfF4292C9d7c6b039f649672C45CAfFee","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x4b9b30e6E135d5e39345a03F381D9c704b2Af010","0x07228f73AA048f67893F4b966D1D09783EdD8764","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
+        "0xbb2c1a2af8cd1610e653c265b6e395bbea1bcea66006673a094a3d7e966a190c"
    }
```

Generated with discovered.json: 0x87900c833381285086b631152b970e673c2a54d5

# Diff at Mon, 14 Oct 2024 10:50:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 19825361
- current block number: 19825361

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      sourceHashes:
+        ["0x2c95972415c771f5ef6d71449bae168597b6c35245fbe8769425e5c9c753e918","0xadae235d029868dddc287e823167705942660a99a9154a4e487f5dfb4ddd01c9","0x70e4767336d4a44ecedb78b7cef6dc2810f5d8bc87a46c360083e65af451cb97","0x75d386d73767f57d5f11c11f7bf837a48cd417754eea559931fc98a96ef34152","0x0e101cfdb791ca1a86402273377c7da5e67225cf5799ac2f51d9a940227ee6be","0x7d557870276c694154e12790f8c0c09930c8c75320f470c47b67968bffd536a6","0x2a703c051ff2524868f044282fc50b01913736a92f794b64b31bd31363cd3fca","0xd5b06286e3bf5dccd0bb360c8cc876aec0a2ce288120d9f83dec45fa47c1aabc"]
    }
```

```diff
    contract Committee (0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) {
    +++ description: None
      sourceHashes:
+        ["0xb7173602faa329abf6af13a2dca4512d58504df7a9a3beace2a8a0470b416b02"]
    }
```

```diff
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    +++ description: None
      sourceHashes:
+        ["0x3c0fff412189244728e9be021e2c7a1084326cc80e71f930221094909caafec0"]
    }
```

```diff
    contract OrderRegistry (0x806d435a82B0381bD884540c2235147c13B97fe6) {
    +++ description: None
      sourceHashes:
+        ["0x1e28fda3c245bc1fc13d0ddc7b108be510d1e0220fc67552921c87724bb45a4c"]
    }
```

Generated with discovered.json: 0x441862f1677fe5a1358fc0a21c1e038d22ae088b

# Diff at Tue, 01 Oct 2024 10:50:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 19825361
- current block number: 19825361

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      values.$pastUpgrades:
+        [["2022-07-10T11:43:26.000Z",["0xe6785C3AfF4292C9d7c6b039f649672C45CAfFee","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x4b9b30e6E135d5e39345a03F381D9c704b2Af010","0x07228f73AA048f67893F4b966D1D09783EdD8764","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]],["2022-09-01T15:17:55.000Z",["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]]]
      values.$upgradeCount:
+        2
    }
```

Generated with discovered.json: 0xba8ebbc521de98ddec0177eb0e97b0f968d4f095

# Diff at Wed, 21 Aug 2024 10:02:21 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 19825361
- current block number: 19825361

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825361 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x303775491494a08b07365938787274F742a81F63","via":[]}]
    }
```

Generated with discovered.json: 0xfc7f9a53cff53777cd8c3d6de98e1616a725c704

# Diff at Wed, 08 May 2024 12:32:37 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@7eb116053a3dfe1dcff4cde0b8b45a07198fbab8 block: 19624845
- current block number: 19825361

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19624845 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      values.getRegisteredAvailabilityVerifiers:
-        "0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"
+        ["0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"]
      values.getRegisteredVerifiers:
-        "0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"
+        ["0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"]
    }
```

Generated with discovered.json: 0xbad77bab912db96aa0e8e1ba2bd66b2579a0d2af

# Diff at Wed, 10 Apr 2024 11:11:20 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@ee07d1cb2dc09651ee4b52c49bb3ad20765aa9f3 block: 19531506
- current block number: 19624845

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531506 (main branch discovery), not current.

```diff
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    +++ description: None
      values.getRegisteredAvailabilityVerifiers:
-        ["0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"]
+        "0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446"
      values.getRegisteredVerifiers:
-        ["0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"]
+        "0x5339AB7557b3152b91A57D10B0Caf5da88Db5143"
    }
```

Generated with discovered.json: 0xb5850ddd61b2f05649c4fc15cdc1a99a42517d3d

# Diff at Wed, 06 Mar 2024 14:41:28 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@cea88c5f3ff85fed5d72dadc72ae50315d0808d6 block: 18983727
- current block number: 19376792

## Description

Added the SHARP shared module.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 18983727 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract SHARPVerifierGovernorMultisig (0x21F9eC47b19d95b5C2DDFB6Ae5D4F92fAdacAEc4)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SHARPVerifierProxy (0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SHARPVerifier (0x6cB3EE90C50a38A0e4662bB7e7E6e40B91361BF6)
    +++ description: None
```

Generated with discovered.json: 0x0cd8c4cfa2d1f43c4656c004415ecaf6cdd32409

# Diff at Thu, 11 Jan 2024 12:36:15 GMT:

- chain: ethereum
- author: torztomasz (<tomasz.torz@l2beat.com>)
- current block number: 18983651

## Description

Update discovery to include the multisig threshold.

## Initial discovery

```diff
+   Status: CREATED
    contract StarkExchange (0x1390f521A79BaBE99b69B37154D63D431da27A07) {
    }
```

```diff
+   Status: CREATED
    contract SHARPVerifierGovernorMultisig (0x21F9eC47b19d95b5C2DDFB6Ae5D4F92fAdacAEc4) {
    }
```

```diff
+   Status: CREATED
    contract SHARPVerifierProxy (0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60) {
    }
```

```diff
+   Status: CREATED
    contract Committee (0x4F8B2dd49D958b6ac3e5f4705Bf1a9aDA5Bc4446) {
    }
```

```diff
+   Status: CREATED
    contract GpsFactRegistryAdapter (0x5339AB7557b3152b91A57D10B0Caf5da88Db5143) {
    }
```

```diff
+   Status: CREATED
    contract SHARPVerifier (0x6cB3EE90C50a38A0e4662bB7e7E6e40B91361BF6) {
    }
```

```diff
+   Status: CREATED
    contract OrderRegistry (0x806d435a82B0381bD884540c2235147c13B97fe6) {
    }
```

