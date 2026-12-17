Generated with discovered.json: 0xf7846428e1d504069acdb50a45ddeced0fee422a

# Diff at Mon, 14 Dec 2026 17:53:19 GMT:

- id: 4e71e412
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1780646255
- current timestamp: 1780646255

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    contract DACommittee (eth:0x879cD57975d596004863D30c59d579ef78BBbe32) [starkex/Committee] {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) [starkex/GpsFactRegistryAdapter] {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract StarkExchange (eth:0xF5C9F957705bea56a7e806943f98F7777B995826) [starkex/StarkExchange_Frozen] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      values.$bytecodeAddresses:
+        ["eth:0x105111149154d4D7D393d517d0d3d395149050D5","eth:0x11115413d4D25517d113d154d39517D1561254D5","eth:0x11115413d4D25517d393D517D0D05390d1531151","eth:0x11115413d4d25517D25394D551919250D2515395","eth:0x115395149657D113D154d7D393d517D1561254d5","eth:0x13D491115497d493D3d517D25390d3D4949150d5","eth:0x24A72B20A624a22FA618Afa6a2a9A9A2A723A2a9","eth:0x24b7383abA1037bABa1037B3103137BAB7323997","eth:0x2e7075626C6963496E70757420646F6573206e6F","eth:0x454e5452595f414C52454144595f455849535453","eth:0x474f5645524E4f525f53454C465f52454d4f5645","eth:0x494e53554646494349454E545f42414C414e4345","eth:0x4e4F545f45524332305F41535345545f54595045","eth:0x616374696f6E2062617463682E496e76616c6964","eth:0x6d736748617368206f7574206F662072616E6765","eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"]
    }
```

Generated with discovered.json: 0xab71907eeac13e820073d100b71403ca6a5d503c

# Diff at Fri, 16 Oct 2026 05:36:53 GMT:

- id: 43c6654a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1780646255
- current timestamp: 1780646255

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    contract StarkExchange (eth:0xF5C9F957705bea56a7e806943f98F7777B995826) [starkex/StarkExchange_Frozen] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x3319edf3a2e6993f9486545dcae09e5ede1dd13d

# Diff at Mon, 07 Sep 2026 08:38:00 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1780646255
- current timestamp: 1780646255

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    external contract (eth:0x21F9eC47b19d95b5C2DDFB6Ae5D4F92fAdacAEc4) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Administer the CallProxy's `GOVERNANCE_ADMIN` and role-admin hierarchy. This AccessControl role is separate from the outer proxy governor that schedules implementation upgrades.","role":".governanceAdminAC"},{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Grant and revoke application roles, including the `APP_GOVERNOR` role that controls caller-specific fallback routes.","role":".appRoleAdminAC"},{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Route fallback calls from specific callers to a still-active registry in the default verifier's reference chain. This principally determines which verifier and bootloader configuration processes their proof submissions; the proxy's explicit `isValid` entry point always queries the default target.","role":".appGovernorAC"},{"permission":"upgrade","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","delay":691200,"role":".$admin"}]
    }
```

Generated with discovered.json: 0x349b7e51183c02db16a2d1890bd4892f1afa8089

# Diff at Mon, 27 Jul 2026 10:16:47 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@4683097a102db212f2168de1647931e7c0ef98e8 block: 1780646255
- current timestamp: 1780646255

## Description

shared-sharp-verifier changes rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    EOA  (eth:0x0405107a60391Eb51821be373ff978115Ee58488) {
    +++ description: None
      type:
-        "Reference"
+        "EOA"
      targetType:
-        "EOA"
      targetProject:
-        "shared-sharp-verifier"
      proxyType:
+        "EOA"
    }
```

```diff
    EOA  (eth:0x59232aC80E6d403b6381393e52f4665ECA328558) {
    +++ description: None
      type:
-        "Reference"
+        "EOA"
      targetType:
-        "EOA"
      targetProject:
-        "shared-sharp-verifier"
      proxyType:
+        "EOA"
    }
```

Generated with discovered.json: 0xc6d846c81d9db0374e0cd5811740ff7d039977ed

# Diff at Fri, 12 Jun 2026 12:07:50 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@77f62933d564f65f6ab803a9850a637ea4a77091 block: 1780646255
- current timestamp: 1780646255

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    EOA  (eth:0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      receivedPermissions.1.description:
-        "Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract."
+        "Permissioned to appoint and remove the Operator, register additional verifier and availability verifier contracts (removals are delayed), set the default vault withdrawal lock, unfreeze the exchange and manage the governor set."
    }
```

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1.description:
-        "Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract."
+        "Permissioned to appoint and remove the Operator, register additional verifier and availability verifier contracts (removals are delayed), set the default vault withdrawal lock, unfreeze the exchange and manage the governor set."
    }
```

Generated with discovered.json: 0xa4031c50e8ac1851ca25f997de0a0f5ca13673c2

# Diff at Fri, 12 Jun 2026 10:19:04 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1780646255
- current timestamp: 1780646255

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    EOA  (eth:0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xd3f9c7f7452bc788b767e56a0f8a103b5731bab9

# Diff at Tue, 09 Jun 2026 12:43:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780646255
- current timestamp: 1780646255

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780646255 (main branch discovery), not current.

```diff
    EOA  (eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6) {
    +++ description: None
      receivedPermissions.0.description:
+        "Permissioned to regularly update the state roots of the L2 on L1. Each state update must have been proven via the SHARP verifier and contains commitments to the data that is itself kept offchain."
      receivedPermissions.0.permission:
-        "operateStarkEx"
+        "interact"
    }
```

```diff
    EOA  (eth:0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"governStarknet","from":"eth:0xF5C9F957705bea56a7e806943f98F7777B995826","role":".$admin"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xF5C9F957705bea56a7e806943f98F7777B995826","description":"Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract.","role":".$admin"}
    }
```

```diff
    EOA  (eth:0x63881ac44293E22F3c3183a0C4113586ABb3e653) {
    +++ description: None
      receivedPermissions.0.description:
+        "Permissioned to regularly update the state roots of the L2 on L1. Each state update must have been proven via the SHARP verifier and contains commitments to the data that is itself kept offchain."
      receivedPermissions.0.permission:
-        "operateStarkEx"
+        "interact"
    }
```

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"governStarknet","from":"eth:0xF5C9F957705bea56a7e806943f98F7777B995826","role":".$admin"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xF5C9F957705bea56a7e806943f98F7777B995826","description":"Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract.","role":".$admin"}
    }
```

Generated with discovered.json: 0xb11f4c7d1881a27af923edffba53ca9e22f3741b

# Diff at Fri, 05 Jun 2026 09:44:19 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b3061d13527867199a7f8470f738f778234b8a4e block: 1777891517
- current timestamp: 1780646255

## Description

Froze Sorare rollup contract.

Upgraded Sorare diamond facets.

Verifiers facet: https://disco.l2beat.com/diff/eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12/eth:0xA67821bC089B4374e8D62475526E7e84f09Da086:

- Refactored governance 
- Reduced `UNFREEZE_DELAY` (the time after which the rollup may be unfrozen after it froze) from 1 year to 1 day
- Added `adminFreeze_9994` function that allows governor to freeze the rollup

TokensAndRamping facet: https://disco.l2beat.com/diff/eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb/eth:0xb97394B55b4807a835619EDbCC6aF6b1d3C71e98:

- Added support for mintable ERC 1155
- Added `withdrawWithFee_10` function that allows withdrawing ETH even when rollup is frozen. User authorizes a withdrawal with a signature passed in calldata, and pays a withdrawal fee.
- Added `withdrawWithFeeToBaseBank` function that allows withdrawing ETH directly to Base L2, otherwise works similarly to the previous function.

## Watched changes

```diff
-   Status: DELETED
    contract OrderRegistry (eth:0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8) [starkex/OrderRegistry]
    +++ description: Helper contract for registering limit orders from L1.
```

```diff
    contract StarkExchange (eth:0xF5C9F957705bea56a7e806943f98F7777B995826) [starkex/StarkExchange_Frozen] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      template:
-        "starkex/StarkExchange"
+        "starkex/StarkExchange_Frozen"
      sourceHashes.1:
-        "0x9b28596a715350d61f719241f35d6ee159c111c93c05da1d4804157142ee790c"
+        "0x0843c70dcca99b2fde3a18013b0af9af358e90066af9d8a2d3754785eb0ff2a0"
      values.$implementation.1:
-        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xA67821bC089B4374e8D62475526E7e84f09Da086"
      values.$implementation.2:
-        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0xb97394B55b4807a835619EDbCC6aF6b1d3C71e98"
      values.$pastUpgrades.12:
+        ["2026-05-31T10:22:59.000Z","0xfd3455fd60677c360679dc601a13283ad26f7f618c9c67db9a52b9d7d42d5014",["eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","eth:0xA67821bC089B4374e8D62475526E7e84f09Da086","eth:0xb97394B55b4807a835619EDbCC6aF6b1d3C71e98","eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D","eth:0x613ee54C54D5548627064B4D648942bF3648f376","eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F","eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]]
      values.$upgradeCount:
-        12
+        13
      values.defaultVaultWithdrawalLock:
-        0
      values.isFrozen:
-        false
+        true
      values.orderRegistryAddress:
-        "eth:0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8"
      values.tokenAdmins:
-        ["eth:0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815","eth:0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19"]
      values.UNFREEZE_DELAY:
-        31536000
+        3600
      implementationNames.eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12:
-        "AllVerifiers"
      implementationNames.eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb:
-        "TokensAndRamping"
      implementationNames.eth:0xA67821bC089B4374e8D62475526E7e84f09Da086:
+        "AllVerifiers"
      implementationNames.eth:0xb97394B55b4807a835619EDbCC6aF6b1d3C71e98:
+        "TokensAndRamping"
    }
```

## Source code changes

```diff
.../OrderRegistry.sol => /dev/null                 | 245 ------
 .../StarkExchange/AllVerifiers.2.sol               | 206 ++---
 .../StarkExchange/TokensAndRamping.3.sol           | 871 ++++++++++-----------
 3 files changed, 501 insertions(+), 821 deletions(-)
```

Generated with discovered.json: 0xbcddc22c7c7a964c7e735cdc8058429133443c3c

# Diff at Fri, 08 May 2026 07:52:24 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777891517
- current timestamp: 1777891517

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891517 (main branch discovery), not current.

```diff
    contract DACommittee (eth:0x879cD57975d596004863D30c59d579ef78BBbe32) [starkex/Committee] {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      sourceHashes.0:
-        "0xbd4b616703456361720d7aaaa8a8d995f0efbd262e650ecd109f807107476380"
+        "0x5e0e881a698c9b45cde9f411e7a6bd51140bfc24fef11ead24a6d565f7eb8160"
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) [starkex/GpsFactRegistryAdapter] {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      sourceHashes.0:
-        "0x3c0fff412189244728e9be021e2c7a1084326cc80e71f930221094909caafec0"
+        "0x1bb1677263f0cad4764f3620f45cf353df37fb489e3404889126f7897afcdffd"
    }
```

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract StarkExchange (eth:0xF5C9F957705bea56a7e806943f98F7777B995826) [starkex/StarkExchange] {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.0:
-        "0x945d79fba7fe6f3e3e40f582b69b67983dbd63977e2fce47328aa12e16175fd7"
+        "0xc5f57a922733a74b99146d3702f466aaffd6150b739c70a54551b7060653f0c4"
      sourceHashes.1:
-        "0xfb3c0545e8c9aeebaa6547f71087a1ad7d93e3344e0dfdb1051e1a18fd44a18b"
+        "0x9b28596a715350d61f719241f35d6ee159c111c93c05da1d4804157142ee790c"
    }
```

Generated with discovered.json: 0xec583901d00644255b7e25a1e8268ce1aeaf8cbd

# Diff at Tue, 05 May 2026 10:23:09 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777891517
- current timestamp: 1777891517

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891517 (main branch discovery), not current.

```diff
    contract OrderRegistry (eth:0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8) {
    +++ description: Helper contract for registering limit orders from L1.
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

```diff
    contract DACommittee (eth:0x879cD57975d596004863D30c59d579ef78BBbe32) {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      deployerAddress:
+        "eth:0x5751a83170BeA11fE7CdA5D599B04153C021f21A"
    }
```

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      deployerAddress:
+        "eth:0x59232aC80E6d403b6381393e52f4665ECA328558"
    }
```

```diff
    contract StarkExchange (eth:0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      deployerAddress:
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

Generated with discovered.json: 0x08099fc57063d3635e4057df740a25fd43af126b

# Diff at Mon, 04 May 2026 10:46:21 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@49e04c9893b7bab5ccd06ae4d7a23fa1d10918a8 block: 1777546409
- current timestamp: 1777891517

## Description

Verifier upgrade finalized, it is now actively used.

## Watched changes

```diff
    contract GpsFactRegistryAdapter (eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      values.hasRegisteredFact:
-        false
+        true
    }
```

Generated with discovered.json: 0x1fc91b136941379b5b28a7b4917a2fe3c0deae1e

# Diff at Thu, 30 Apr 2026 10:54:32 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@48c82436aca63abdd2a1dd0798daa7eaa9ef5e58 block: 1756816898
- current timestamp: 1777546409

## Description

Reduced upgrade delay to zero. Verifier automatically changed hasRegisteredFact flag, indicating that verifier upgrade is not finalized yet.

## Watched changes

```diff
    EOA  (eth:0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      receivedPermissions.2.delay:
-        1209600
    }
```

```diff
    contract GpsFactRegistryAdapter (eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      values.hasRegisteredFact:
-        true
+        false
    }
```

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      receivedPermissions.2.delay:
-        1209600
    }
```

```diff
    contract StarkExchange (eth:0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      values.$pastUpgrades.11:
+        ["2026-04-28T11:42:11.000Z","0x8133c660c29139f3afcfa0d694829a8e16d5473e74704be6b0aa06869cf329d8",["eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D","eth:0x613ee54C54D5548627064B4D648942bF3648f376","eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F","eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]]
      values.$upgradeCount:
-        11
+        12
      values.getUpgradeActivationDelay:
-        1209600
+        0
      values.StarkWareDiamond_upgradeDelay:
-        1209600
+        0
    }
```

Generated with discovered.json: 0x419f4b728a4a8d795bcd27213dfb9fa33013d484

# Diff at Wed, 03 Sep 2025 15:51:54 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1756816898
- current timestamp: 1756816898

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756816898 (main branch discovery), not current.

```diff
+   Status: CREATED
    reference  (eth:0x0405107a60391Eb51821be373ff978115Ee58488)
    +++ description: None
```

```diff
+   Status: CREATED
    reference SHARPVerifierCallProxy (eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60)
    +++ description: None
```

```diff
+   Status: CREATED
    reference  (eth:0x59232aC80E6d403b6381393e52f4665ECA328558)
    +++ description: None
```

Generated with discovered.json: 0x24ca010e9553c97fa48e943e5b5cd8f18b37d400

# Diff at Tue, 02 Sep 2025 12:42:53 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@5c76cd9f009fe74629d27e4a1456e2856a34b3d4 block: 1741183403
- current timestamp: 1756816898

## Description

Changed admin multisig. Added mapping from Starknet.

## Watched changes

```diff
    contract SorareAdminMultisig (eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      values.$members.1:
-        "eth:0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8"
+        "eth:0xaDB26E60FA6e326B9Ee444D886B4B62EC7FA38fc"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1741183403 (main branch discovery), not current.

```diff
    contract GpsFactRegistryAdapter (eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      usedTypes.0.arg.760308386675154762009993173725077399730170358078020153308029499928875469870:
+        "Starknet Aggregator (since v0.14.0)"
      usedTypes.0.arg.793595346346724189681221050719974054861327641387231526786912662354259445535:
+        "StarkNet OS (since v0.14.0)"
    }
```

Generated with discovered.json: 0xe64a428571abc762d4b94a218ccd5127c8bfdac0

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x990606cc791efa0fdfb7d130e0d866cfe6c19b45

# Diff at Mon, 14 Jul 2025 12:46:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21981156
- current block number: 21981156

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    EOA  (0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6) {
    +++ description: None
      address:
-        "0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
    }
```

```diff
    contract OrderRegistry (0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8) {
    +++ description: Helper contract for registering limit orders from L1.
      address:
-        "0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8"
+        "eth:0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8"
      implementationNames.0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8:
-        "OrderRegistry"
      implementationNames.eth:0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8:
+        "OrderRegistry"
    }
```

```diff
    EOA  (0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      address:
-        "0x5918481F777dBe437De249492B90AffB4e655de4"
+        "eth:0x5918481F777dBe437De249492B90AffB4e655de4"
    }
```

```diff
    EOA  (0x63881ac44293E22F3c3183a0C4113586ABb3e653) {
    +++ description: None
      address:
-        "0x63881ac44293E22F3c3183a0C4113586ABb3e653"
+        "eth:0x63881ac44293E22F3c3183a0C4113586ABb3e653"
    }
```

```diff
    EOA  (0x6EBCb783E53C072e9b1C8786942aefc145C6Df75) {
    +++ description: None
      address:
-        "0x6EBCb783E53C072e9b1C8786942aefc145C6Df75"
+        "eth:0x6EBCb783E53C072e9b1C8786942aefc145C6Df75"
    }
```

```diff
    EOA  (0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19) {
    +++ description: None
      address:
-        "0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19"
+        "eth:0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19"
    }
```

```diff
    contract DACommittee (0x879cD57975d596004863D30c59d579ef78BBbe32) {
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
      address:
-        "0x879cD57975d596004863D30c59d579ef78BBbe32"
+        "eth:0x879cD57975d596004863D30c59d579ef78BBbe32"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.3:
-        "0xefaaf3A5D0D795C7c1f92cBeDE868C273790026e"
+        "eth:0xefaaf3A5D0D795C7c1f92cBeDE868C273790026e"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.2:
-        "0xA70A45E56c087A34991A712d437fcFfd79D3a8Ec"
+        "eth:0xA70A45E56c087A34991A712d437fcFfd79D3a8Ec"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.1:
-        "0x9bC546c5741d31b3510D3B240bDB4c517030E318"
+        "eth:0x9bC546c5741d31b3510D3B240bDB4c517030E318"
+++ description: Includes DAC members and threshold.
      values.constructorArgs.0.0:
-        "0x6EBCb783E53C072e9b1C8786942aefc145C6Df75"
+        "eth:0x6EBCb783E53C072e9b1C8786942aefc145C6Df75"
      implementationNames.0x879cD57975d596004863D30c59d579ef78BBbe32:
-        "Committee"
      implementationNames.eth:0x879cD57975d596004863D30c59d579ef78BBbe32:
+        "Committee"
    }
```

```diff
    EOA  (0x9bC546c5741d31b3510D3B240bDB4c517030E318) {
    +++ description: None
      address:
-        "0x9bC546c5741d31b3510D3B240bDB4c517030E318"
+        "eth:0x9bC546c5741d31b3510D3B240bDB4c517030E318"
    }
```

```diff
    EOA  (0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815) {
    +++ description: None
      address:
-        "0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815"
+        "eth:0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815"
    }
```

```diff
    EOA  (0xA70A45E56c087A34991A712d437fcFfd79D3a8Ec) {
    +++ description: None
      address:
-        "0xA70A45E56c087A34991A712d437fcFfd79D3a8Ec"
+        "eth:0xA70A45E56c087A34991A712d437fcFfd79D3a8Ec"
    }
```

```diff
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      address:
-        "0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"
+        "eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"
      description:
-        "Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`)."
+        "Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`)."
      values.gpsContract:
-        "0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60"
+        "eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60"
      implementationNames.0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1:
-        "GpsFactRegistryAdapter"
      implementationNames.eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1:
+        "GpsFactRegistryAdapter"
    }
```

```diff
    contract SorareAdminMultisig (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      address:
-        "0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B"
+        "eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x0405107a60391Eb51821be373ff978115Ee58488"
+        "eth:0x0405107a60391Eb51821be373ff978115Ee58488"
      values.$members.1:
-        "0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8"
+        "eth:0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8"
      values.$members.2:
-        "0x59232aC80E6d403b6381393e52f4665ECA328558"
+        "eth:0x59232aC80E6d403b6381393e52f4665ECA328558"
      implementationNames.0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8) {
    +++ description: None
      address:
-        "0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8"
+        "eth:0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8"
    }
```

```diff
    EOA  (0xefaaf3A5D0D795C7c1f92cBeDE868C273790026e) {
    +++ description: None
      address:
-        "0xefaaf3A5D0D795C7c1f92cBeDE868C273790026e"
+        "eth:0xefaaf3A5D0D795C7c1f92cBeDE868C273790026e"
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      address:
-        "0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
+++ description: Permissioned to upgrade the proxy implementations and access all `onlyGovernance` restricted functions in the various implementation contracts.
+++ severity: HIGH
      values.$admin.0:
-        "0x5918481F777dBe437De249492B90AffB4e655de4"
+        "eth:0x5918481F777dBe437De249492B90AffB4e655de4"
+++ description: Permissioned to upgrade the proxy implementations and access all `onlyGovernance` restricted functions in the various implementation contracts.
+++ severity: HIGH
      values.$admin.1:
-        "0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B"
+        "eth:0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B"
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
-        "0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC"
+        "eth:0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC"
      values.$pastUpgrades.0.2.1:
-        "0xF65C115efd24102315Af53f84aD65aD240bc9D57"
+        "eth:0xF65C115efd24102315Af53f84aD65aD240bc9D57"
      values.$pastUpgrades.0.2.2:
-        "0x97AA9658cfE27D6382b71FF9E72d773615Bd529E"
+        "eth:0x97AA9658cfE27D6382b71FF9E72d773615Bd529E"
      values.$pastUpgrades.0.2.3:
-        "0x86d8f977C9cEC503ad4E6805802cEf62Cde13773"
+        "eth:0x86d8f977C9cEC503ad4E6805802cEf62Cde13773"
      values.$pastUpgrades.0.2.4:
-        "0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A"
+        "eth:0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A"
      values.$pastUpgrades.0.2.5:
-        "0x2D542881E93491e765E5110c1e373FC2968E720A"
+        "eth:0x2D542881E93491e765E5110c1e373FC2968E720A"
      values.$pastUpgrades.0.2.6:
-        "0x970d1Fa79c64b256ef68bBFEab34137786811C7F"
+        "eth:0x970d1Fa79c64b256ef68bBFEab34137786811C7F"
      values.$pastUpgrades.1.2.0:
-        "0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC"
+        "eth:0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC"
      values.$pastUpgrades.1.2.1:
-        "0xF65C115efd24102315Af53f84aD65aD240bc9D57"
+        "eth:0xF65C115efd24102315Af53f84aD65aD240bc9D57"
      values.$pastUpgrades.1.2.2:
-        "0x97AA9658cfE27D6382b71FF9E72d773615Bd529E"
+        "eth:0x97AA9658cfE27D6382b71FF9E72d773615Bd529E"
      values.$pastUpgrades.1.2.3:
-        "0x86d8f977C9cEC503ad4E6805802cEf62Cde13773"
+        "eth:0x86d8f977C9cEC503ad4E6805802cEf62Cde13773"
      values.$pastUpgrades.1.2.4:
-        "0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A"
+        "eth:0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A"
      values.$pastUpgrades.1.2.5:
-        "0x2D542881E93491e765E5110c1e373FC2968E720A"
+        "eth:0x2D542881E93491e765E5110c1e373FC2968E720A"
      values.$pastUpgrades.1.2.6:
-        "0x970d1Fa79c64b256ef68bBFEab34137786811C7F"
+        "eth:0x970d1Fa79c64b256ef68bBFEab34137786811C7F"
      values.$pastUpgrades.2.2.0:
-        "0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC"
+        "eth:0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC"
      values.$pastUpgrades.2.2.1:
-        "0xF65C115efd24102315Af53f84aD65aD240bc9D57"
+        "eth:0xF65C115efd24102315Af53f84aD65aD240bc9D57"
      values.$pastUpgrades.2.2.2:
-        "0x97AA9658cfE27D6382b71FF9E72d773615Bd529E"
+        "eth:0x97AA9658cfE27D6382b71FF9E72d773615Bd529E"
      values.$pastUpgrades.2.2.3:
-        "0x86d8f977C9cEC503ad4E6805802cEf62Cde13773"
+        "eth:0x86d8f977C9cEC503ad4E6805802cEf62Cde13773"
      values.$pastUpgrades.2.2.4:
-        "0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A"
+        "eth:0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A"
      values.$pastUpgrades.2.2.5:
-        "0x2D542881E93491e765E5110c1e373FC2968E720A"
+        "eth:0x2D542881E93491e765E5110c1e373FC2968E720A"
      values.$pastUpgrades.2.2.6:
-        "0x970d1Fa79c64b256ef68bBFEab34137786811C7F"
+        "eth:0x970d1Fa79c64b256ef68bBFEab34137786811C7F"
      values.$pastUpgrades.3.2.0:
-        "0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
+        "eth:0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
      values.$pastUpgrades.3.2.1:
-        "0x62BCA4DB742A99c834e2c24b609656A70EA25379"
+        "eth:0x62BCA4DB742A99c834e2c24b609656A70EA25379"
      values.$pastUpgrades.3.2.2:
-        "0x8536850750956c2FEebeCAB786d82271a5467687"
+        "eth:0x8536850750956c2FEebeCAB786d82271a5467687"
      values.$pastUpgrades.3.2.3:
-        "0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
+        "eth:0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
      values.$pastUpgrades.3.2.4:
-        "0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
+        "eth:0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
      values.$pastUpgrades.3.2.5:
-        "0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
+        "eth:0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
      values.$pastUpgrades.3.2.6:
-        "0xB3788a88F063B217227E27ae16Ba550db3132bE6"
+        "eth:0xB3788a88F063B217227E27ae16Ba550db3132bE6"
      values.$pastUpgrades.4.2.0:
-        "0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
+        "eth:0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
      values.$pastUpgrades.4.2.1:
-        "0x62BCA4DB742A99c834e2c24b609656A70EA25379"
+        "eth:0x62BCA4DB742A99c834e2c24b609656A70EA25379"
      values.$pastUpgrades.4.2.2:
-        "0x8536850750956c2FEebeCAB786d82271a5467687"
+        "eth:0x8536850750956c2FEebeCAB786d82271a5467687"
      values.$pastUpgrades.4.2.3:
-        "0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
+        "eth:0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
      values.$pastUpgrades.4.2.4:
-        "0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
+        "eth:0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
      values.$pastUpgrades.4.2.5:
-        "0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
+        "eth:0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
      values.$pastUpgrades.4.2.6:
-        "0xB3788a88F063B217227E27ae16Ba550db3132bE6"
+        "eth:0xB3788a88F063B217227E27ae16Ba550db3132bE6"
      values.$pastUpgrades.5.2.0:
-        "0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
+        "eth:0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
      values.$pastUpgrades.5.2.1:
-        "0x62BCA4DB742A99c834e2c24b609656A70EA25379"
+        "eth:0x62BCA4DB742A99c834e2c24b609656A70EA25379"
      values.$pastUpgrades.5.2.2:
-        "0x8536850750956c2FEebeCAB786d82271a5467687"
+        "eth:0x8536850750956c2FEebeCAB786d82271a5467687"
      values.$pastUpgrades.5.2.3:
-        "0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
+        "eth:0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
      values.$pastUpgrades.5.2.4:
-        "0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
+        "eth:0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
      values.$pastUpgrades.5.2.5:
-        "0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
+        "eth:0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
      values.$pastUpgrades.5.2.6:
-        "0xB3788a88F063B217227E27ae16Ba550db3132bE6"
+        "eth:0xB3788a88F063B217227E27ae16Ba550db3132bE6"
      values.$pastUpgrades.6.2.0:
-        "0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
+        "eth:0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
      values.$pastUpgrades.6.2.1:
-        "0x62BCA4DB742A99c834e2c24b609656A70EA25379"
+        "eth:0x62BCA4DB742A99c834e2c24b609656A70EA25379"
      values.$pastUpgrades.6.2.2:
-        "0x8536850750956c2FEebeCAB786d82271a5467687"
+        "eth:0x8536850750956c2FEebeCAB786d82271a5467687"
      values.$pastUpgrades.6.2.3:
-        "0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
+        "eth:0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
      values.$pastUpgrades.6.2.4:
-        "0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
+        "eth:0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
      values.$pastUpgrades.6.2.5:
-        "0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
+        "eth:0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
      values.$pastUpgrades.6.2.6:
-        "0xB3788a88F063B217227E27ae16Ba550db3132bE6"
+        "eth:0xB3788a88F063B217227E27ae16Ba550db3132bE6"
      values.$pastUpgrades.7.2.0:
-        "0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
+        "eth:0x4EDD62189732e9fF476ABa880b48c29432A7AC9B"
      values.$pastUpgrades.7.2.1:
-        "0x62BCA4DB742A99c834e2c24b609656A70EA25379"
+        "eth:0x62BCA4DB742A99c834e2c24b609656A70EA25379"
      values.$pastUpgrades.7.2.2:
-        "0x8536850750956c2FEebeCAB786d82271a5467687"
+        "eth:0x8536850750956c2FEebeCAB786d82271a5467687"
      values.$pastUpgrades.7.2.3:
-        "0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
+        "eth:0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2"
      values.$pastUpgrades.7.2.4:
-        "0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
+        "eth:0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1"
      values.$pastUpgrades.7.2.5:
-        "0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
+        "eth:0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339"
      values.$pastUpgrades.7.2.6:
-        "0xB3788a88F063B217227E27ae16Ba550db3132bE6"
+        "eth:0xB3788a88F063B217227E27ae16Ba550db3132bE6"
      values.$pastUpgrades.8.2.0:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.$pastUpgrades.8.2.1:
-        "0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
      values.$pastUpgrades.8.2.2:
-        "0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
      values.$pastUpgrades.8.2.3:
-        "0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
+        "eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
      values.$pastUpgrades.8.2.4:
-        "0x613ee54C54D5548627064B4D648942bF3648f376"
+        "eth:0x613ee54C54D5548627064B4D648942bF3648f376"
      values.$pastUpgrades.8.2.5:
-        "0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
+        "eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
      values.$pastUpgrades.8.2.6:
-        "0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
+        "eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
      values.$pastUpgrades.9.2.0:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.$pastUpgrades.9.2.1:
-        "0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
      values.$pastUpgrades.9.2.2:
-        "0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
      values.$pastUpgrades.9.2.3:
-        "0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
+        "eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
      values.$pastUpgrades.9.2.4:
-        "0x613ee54C54D5548627064B4D648942bF3648f376"
+        "eth:0x613ee54C54D5548627064B4D648942bF3648f376"
      values.$pastUpgrades.9.2.5:
-        "0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
+        "eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
      values.$pastUpgrades.9.2.6:
-        "0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
+        "eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
      values.$pastUpgrades.10.2.0:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.$pastUpgrades.10.2.1:
-        "0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
+        "eth:0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12"
      values.$pastUpgrades.10.2.2:
-        "0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
+        "eth:0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb"
      values.$pastUpgrades.10.2.3:
-        "0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
+        "eth:0x67e198743BC19fa4757720eDd0e769f8291e1F1D"
      values.$pastUpgrades.10.2.4:
-        "0x613ee54C54D5548627064B4D648942bF3648f376"
+        "eth:0x613ee54C54D5548627064B4D648942bF3648f376"
      values.$pastUpgrades.10.2.5:
-        "0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
+        "eth:0xb2ED005D0278179001a49a9969BB22BA8e98f31F"
      values.$pastUpgrades.10.2.6:
-        "0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
+        "eth:0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"
      values.getRegisteredAvailabilityVerifiers.0:
-        "0x879cD57975d596004863D30c59d579ef78BBbe32"
+        "eth:0x879cD57975d596004863D30c59d579ef78BBbe32"
      values.getRegisteredVerifiers.0:
-        "0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"
+        "eth:0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"
      values.implementation:
-        "0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
+        "eth:0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583"
      values.operators.0:
-        "0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
+        "eth:0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6"
      values.operators.1:
-        "0x63881ac44293E22F3c3183a0C4113586ABb3e653"
+        "eth:0x63881ac44293E22F3c3183a0C4113586ABb3e653"
      values.orderRegistryAddress:
-        "0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8"
+        "eth:0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8"
      values.tokenAdmins.0:
-        "0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815"
+        "eth:0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815"
      values.tokenAdmins.1:
-        "0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19"
+        "eth:0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19"
      implementationNames.0xF5C9F957705bea56a7e806943f98F7777B995826:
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
      implementationNames.eth:0xF5C9F957705bea56a7e806943f98F7777B995826:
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
+   Status: CREATED
    contract OrderRegistry (0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8)
    +++ description: Helper contract for registering limit orders from L1.
```

```diff
+   Status: CREATED
    contract DACommittee (0x879cD57975d596004863D30c59d579ef78BBbe32)
    +++ description: Data Availability Committee (DAC) contract verifying and storing data availability claims from DAC Members (via a multisignature check). The threshold of valid signatures is 2.
```

```diff
+   Status: CREATED
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1)
    +++ description: Adapter between the core contract and the eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
```

```diff
+   Status: CREATED
    contract SorareAdminMultisig (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826)
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
```

Generated with discovered.json: 0xcea6a27b19caf783b12748471d07bddcbca8cac4

# Diff at Fri, 04 Jul 2025 12:19:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21981156
- current block number: 21981156

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    EOA  (0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

```diff
    EOA  (0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
      receivedPermissions.1.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
      receivedPermissions.2.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

```diff
    EOA  (0x63881ac44293E22F3c3183a0C4113586ABb3e653) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

```diff
    EOA  (0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

```diff
    EOA  (0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

```diff
    contract SorareAdminMultisig (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
      receivedPermissions.1.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
      receivedPermissions.2.from:
-        "ethereum:0xF5C9F957705bea56a7e806943f98F7777B995826"
+        "eth:0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

Generated with discovered.json: 0x7e9548bdbbc8ea5346a46297fcfdbf46f95a1c82

# Diff at Tue, 27 May 2025 08:29:50 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@fd658a9ed4bbd45fc5705d23b1906ca057d0d8b0 block: 21981156
- current block number: 21981156

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.7:
-        "0x945d79fba7fe6f3e3e40f582b69b67983dbd63977e2fce47328aa12e16175fd7"
      sourceHashes.6:
-        "0xadae235d029868dddc287e823167705942660a99a9154a4e487f5dfb4ddd01c9"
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
+        "0x945d79fba7fe6f3e3e40f582b69b67983dbd63977e2fce47328aa12e16175fd7"
      sourceHashes.0:
-        "0x70e4767336d4a44ecedb78b7cef6dc2810f5d8bc87a46c360083e65af451cb97"
+        "0xfb3c0545e8c9aeebaa6547f71087a1ad7d93e3344e0dfdb1051e1a18fd44a18b"
    }
```

Generated with discovered.json: 0x2b49696b2929a3ed297f745a64c0565acf13bae7

# Diff at Fri, 23 May 2025 09:41:05 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21981156
- current block number: 21981156

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    EOA  (0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6) {
    +++ description: None
      receivedPermissions.0.role:
+        ".operators"
    }
```

```diff
    EOA  (0x5918481F777dBe437De249492B90AffB4e655de4) {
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
    EOA  (0x63881ac44293E22F3c3183a0C4113586ABb3e653) {
    +++ description: None
      receivedPermissions.0.role:
+        ".operators"
    }
```

```diff
    EOA  (0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19) {
    +++ description: None
      receivedPermissions.0.role:
+        ".tokenAdmins"
    }
```

```diff
    EOA  (0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815) {
    +++ description: None
      receivedPermissions.0.role:
+        ".tokenAdmins"
    }
```

```diff
    contract SorareAdminMultisig (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.role:
+        ".$admin"
    }
```

Generated with discovered.json: 0x57d6fddc0721befb5d71964e179042bf8f65f4a4

# Diff at Tue, 06 May 2025 10:56:57 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 21981156
- current block number: 21981156

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    EOA  (0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xa229c5fa58d36da0e6f20d9b65cc666a8337337d

# Diff at Tue, 29 Apr 2025 08:19:12 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21981156
- current block number: 21981156

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions:
-        [{"permission":"governStarknet","to":"0x5918481F777dBe437De249492B90AffB4e655de4","via":[]},{"permission":"governStarknet","to":"0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B","via":[]},{"permission":"interact","to":"0x5918481F777dBe437De249492B90AffB4e655de4","description":"manage the token admin role.","via":[]},{"permission":"interact","to":"0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19","description":"Can regsiter new tokens for deposits and withdrawals.","via":[]},{"permission":"interact","to":"0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815","description":"Can regsiter new tokens for deposits and withdrawals.","via":[]},{"permission":"interact","to":"0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B","description":"manage the token admin role.","via":[]},{"permission":"operateStarkEx","to":"0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6","via":[]},{"permission":"operateStarkEx","to":"0x63881ac44293E22F3c3183a0C4113586ABb3e653","via":[]},{"permission":"upgrade","to":"0x5918481F777dBe437De249492B90AffB4e655de4","delay":1209600,"via":[]},{"permission":"upgrade","to":"0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B","delay":1209600,"via":[]}]
    }
```

Generated with discovered.json: 0xc860dc1df1980c365961ebd4fdf5c43b029b1753

# Diff at Thu, 27 Mar 2025 11:15:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21981156
- current block number: 21981156

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      usedTypes.0.arg.2397984267054479079853548842566103781972463965746662494980785692480538410509:
-        "StarkNet OS (Starknet)"
+        "StarkNet OS (since v0.13.3)"
      usedTypes.0.arg.273279642033703284306509103355536170486431195329675679055627933497997642494:
+        "Starknet Aggregator (since v0.13.4)"
      usedTypes.0.arg.2231644845387633655859130162745748394456578773184260372693322394988769337368:
+        "StarkNet OS (since v0.13.4)"
    }
```

Generated with discovered.json: 0xf4dacb806e0cff2a32ef40086183809a2df56fba

# Diff at Wed, 19 Mar 2025 13:05:40 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21981156
- current block number: 21981156

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    contract undefined (0x5918481F777dBe437De249492B90AffB4e655de4) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract SorareAdminMultisig (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xeb8dc18f09f2fab193540bb13aeea1842e0aeabd

# Diff at Tue, 11 Mar 2025 16:09:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4b567159bfa1d1fb03ba2dbc6915b5acc47e00c0 block: 21981156
- current block number: 21981156

## Description

config: starknet/ex operator role description updated.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    contract undefined (0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6) {
    +++ description: None
      receivedPermissions.0.permission:
-        "operateStarknet"
+        "operateStarkEx"
    }
```

```diff
    contract undefined (0x63881ac44293E22F3c3183a0C4113586ABb3e653) {
    +++ description: None
      receivedPermissions.0.permission:
-        "operateStarknet"
+        "operateStarkEx"
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.7.permission:
-        "operateStarknet"
+        "operateStarkEx"
      issuedPermissions.6.permission:
-        "operateStarknet"
+        "operateStarkEx"
    }
```

Generated with discovered.json: 0x05734b41eaf16f17e62c200acf0bdc95eee8cc0c

# Diff at Thu, 06 Mar 2025 15:20:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@64eed24a033030dd2d128180f3ee3f87c3c39f7c block: 21981156
- current block number: 21981156

## Description

config: updates timelock templates, added starknet proghashes to global config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21981156 (main branch discovery), not current.

```diff
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      values.programHashMapped:
-        "3174901404014912024702042974619036870715605532092680335571201877913899936957"
+        "StarkEx Spot v4.0 (RhinoFi, Sorare)"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"15787695375210609250491147414005894154890873413229882671403677761527504080":"Starknet Aggregator (since v0.13.3)","2397984267054479079853548842566103781972463965746662494980785692480538410509":"StarkNet OS (Starknet)","853638403225561750106379562222782223909906501242604214771127703946595519856":"StarkNet OS (Paradex)","3383082961563516565935611087683915026448707331436034043529592588079494402084":"StarkNet OS (old Paradex, old StarkNet)","3485280386001712778192330279103973322645241679001461923469191557000342180556":"StarkEx Spot v3.0 (ImutableX, Layer2FinanceZK)","770346231394331402493200980986217737662224545740427952627288191358999988146":"ApeX-USDT","3174901404014912024702042974619036870715605532092680335571201877913899936957":"StarkEx Spot v4.0 (RhinoFi, Sorare)","16830627573509542901909952446321116535677491650708854009406762893086223513":"StarkEx Spot v4.5 (Brine, Canvasconnect, Myria, ReddioEX)","2530337539466159944237001094809327283009177793361359619481044346150483328860":"ApeX-USDC 20250130","3114724292040200590153042023978438629733352741898912919152162079752811928849":"StarkEx Perp v2.0 ApeX-USDC","217719352201300445998518619904782191262194843262573339166404641663770051805":"StarkNet (old)","3003515909324298587247571665454372831319437787162989623104387385306791861180":"StarkNet (old)","1161178844461337253856226043908368523817098764221830529880464854589141231910":"StarkNet Aggregator (old)","1921772108187713503530008849184725638117898887391063185252422808224349294626":"StarkNet (old)","3258367057337572248818716706664617507069572185152472699066582725377748079373":"StarkNet (old)","407700941260678649793204927710478760533239334662847444187959202896452163393":"StarkNet (old)","1865367024509426979036104162713508294334262484507712987283009063059134893433":"StarkNet (old)","54878256403880350656938046611252303365750679698042371543935159963667935317":"StarkNet (old)","2479841346739966073527450029179698923866252973805981504232089731754042431018":"StarkNet (old)","109586309220455887239200613090920758778188956576212125550190099009305121410":"StarkNet (old)"}}]
    }
```

Generated with discovered.json: 0xb53fb2e7bc77c2fd7775a69ba0588b477507df91

# Diff at Wed, 05 Mar 2025 14:06:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e85261cbf7cfc5afeac755b44f9df82c8a3c4ba block: 19825381
- current block number: 21981156

## Description

discodrive sn stack and starkex chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract OrderRegistry (0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8) {
    +++ description: Helper contract for registering limit orders from L1.
      template:
+        "starkex/OrderRegistry"
      description:
+        "Helper contract for registering limit orders from L1."
    }
```

```diff
    contract DACommittee (0x879cD57975d596004863D30c59d579ef78BBbe32) {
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
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`).
      values.programHashMapped:
+        "3174901404014912024702042974619036870715605532092680335571201877913899936957"
      template:
+        "starkex/GpsFactRegistryAdapter"
      description:
+        "Adapter between the core contract and the 0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60. Stores the Cairo programHash (`3174901404014912024702042974619036870715605532092680335571201877913899936957`)."
    }
```

```diff
    contract SorareAdminMultisig (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      name:
-        "GnosisSafe"
+        "SorareAdminMultisig"
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0xF5C9F957705bea56a7e806943f98F7777B995826","delay":1209600}
      receivedPermissions.1:
+        {"permission":"interact","from":"0xF5C9F957705bea56a7e806943f98F7777B995826","description":"manage the token admin role."}
      receivedPermissions.0.permission:
-        "upgrade"
+        "governStarknet"
      severity:
+        "HIGH"
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: Central Validium contract. Receives (verified) state roots from the Operator, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.9:
+        {"permission":"upgrade","to":"0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B","delay":1209600,"via":[]}
      issuedPermissions.8:
+        {"permission":"upgrade","to":"0x5918481F777dBe437De249492B90AffB4e655de4","delay":1209600,"via":[]}
      issuedPermissions.7:
+        {"permission":"operateStarknet","to":"0x63881ac44293E22F3c3183a0C4113586ABb3e653","via":[]}
      issuedPermissions.6:
+        {"permission":"operateStarknet","to":"0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6","via":[]}
      issuedPermissions.5:
+        {"permission":"interact","to":"0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B","description":"manage the token admin role.","via":[]}
      issuedPermissions.4:
+        {"permission":"interact","to":"0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815","description":"Can regsiter new tokens for deposits and withdrawals.","via":[]}
      issuedPermissions.3:
+        {"permission":"interact","to":"0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19","description":"Can regsiter new tokens for deposits and withdrawals.","via":[]}
      issuedPermissions.2:
+        {"permission":"interact","to":"0x5918481F777dBe437De249492B90AffB4e655de4","description":"manage the token admin role.","via":[]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "governStarknet"
      issuedPermissions.0.permission:
-        "upgrade"
+        "governStarknet"
      values.OPERATORS:
-        ["0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6","0x63881ac44293E22F3c3183a0C4113586ABb3e653"]
      values.operators:
+        ["0x3DE55343499f59CEB3f1dE47F2Cd7Eab28F2F5C6","0x63881ac44293E22F3c3183a0C4113586ABb3e653"]
      values.tokenAdmins:
+        ["0xA5dAd8339d9279c2F16d02F2e903AB4B79a72815","0x7F6d06eCd94bD899872cd2768e41B7d33EC13e19"]
      values.UPGRADE_DELAY_SLOT:
+        "0xc21dbb3089fcb2c4f4c6a67854ab4db2b0f233ea4b21b21f912d52d18fc5db1f"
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

Generated with discovered.json: 0x47f3d91bd805df050a6434bd478d9051a72f3720

# Diff at Tue, 04 Mar 2025 10:40:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract OrderRegistry (0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8) {
    +++ description: None
      sinceBlock:
+        12831566
    }
```

```diff
    contract Committee (0x879cD57975d596004863D30c59d579ef78BBbe32) {
    +++ description: None
      sinceBlock:
+        13165081
    }
```

```diff
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: None
      sinceBlock:
+        16818452
    }
```

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      sinceBlock:
+        16834095
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      sinceBlock:
+        12831579
    }
```

Generated with discovered.json: 0x5a2880ad682fcca5e0a4afd7d85a3dbd50a256e9

# Diff at Mon, 20 Jan 2025 11:10:10 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 19825381
- current block number: 19825381

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xF5C9F957705bea56a7e806943f98F7777B995826"
      receivedPermissions.0.from:
+        "0xF5C9F957705bea56a7e806943f98F7777B995826"
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      issuedPermissions.1.target:
-        "0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B"
      issuedPermissions.1.to:
+        "0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B"
      issuedPermissions.0.target:
-        "0x5918481F777dBe437De249492B90AffB4e655de4"
      issuedPermissions.0.to:
+        "0x5918481F777dBe437De249492B90AffB4e655de4"
    }
```

Generated with discovered.json: 0x80f724bf090f36244560d33d99e9ada1ee9f4817

# Diff at Mon, 21 Oct 2024 11:10:34 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      values.$pastUpgrades.10.2:
+        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
      values.$pastUpgrades.10.1:
-        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
+        "0xc8cd48c9ba8aeff7d0832707ffd07829cfa03e32108f69184b12d3f4dfce9506"
      values.$pastUpgrades.9.2:
+        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
      values.$pastUpgrades.9.1:
-        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
+        "0x20e32fd5434e9ff5fb030bd6a42d62a0827d0692600cb084f294bf9534e764b0"
      values.$pastUpgrades.8.2:
+        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
      values.$pastUpgrades.8.1:
-        ["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]
+        "0x451e60d8e7c176588763097ad90ac39b74379fa15b66a9e82b17c8876e726c9b"
      values.$pastUpgrades.7.2:
+        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
      values.$pastUpgrades.7.1:
-        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
+        "0x1e3c7e7455b03587bf7358f91df9c0180a46fdca04e7319e92cd7be93006da90"
      values.$pastUpgrades.6.2:
+        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
      values.$pastUpgrades.6.1:
-        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
+        "0x1f43e53b394f1fa8ea3c70d941c07ede120baecc024aff03b39b401977a83814"
      values.$pastUpgrades.5.2:
+        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
      values.$pastUpgrades.5.1:
-        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
+        "0x823a4f9509effa14b4560117a1bae7348d352f1a6cde174aa8117af85aa238ba"
      values.$pastUpgrades.4.2:
+        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
      values.$pastUpgrades.4.1:
-        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
+        "0xcd456864796a62ff92d2edd58c10165b4a90d29539f16696ba96f3fd87de7960"
      values.$pastUpgrades.3.2:
+        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
      values.$pastUpgrades.3.1:
-        ["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]
+        "0x0beae1d64f579787e365d3a33dfe2d88b2e5bc10df71c8c411d8e5ea9c268401"
      values.$pastUpgrades.2.2:
+        ["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]
      values.$pastUpgrades.2.1:
-        ["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]
+        "0x142bdcaf57cdb74a2828011c3b5d066b9ef73210eca9538c43cb27e70c16e6af"
      values.$pastUpgrades.1.2:
+        ["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]
      values.$pastUpgrades.1.1:
-        ["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]
+        "0x9285c2e269ca580e3c078f6e7aa2f4e87c367a34ed2d51c81fa2dbf96fabd25e"
      values.$pastUpgrades.0.2:
+        ["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]
      values.$pastUpgrades.0.1:
-        ["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]
+        "0xe2ec50ba9067943e14a3c85524aba01510bcdb20170a83b1e2835dd5f701774d"
    }
```

Generated with discovered.json: 0xb70ce90e9d446b3e8772f4012c8c82318e131f49

# Diff at Mon, 14 Oct 2024 10:56:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract OrderRegistry (0x518c4A79a1102eEDc987005CA8cE6B87Ca14dDf8) {
    +++ description: None
      sourceHashes:
+        ["0x1e28fda3c245bc1fc13d0ddc7b108be510d1e0220fc67552921c87724bb45a4c"]
    }
```

```diff
    contract Committee (0x879cD57975d596004863D30c59d579ef78BBbe32) {
    +++ description: None
      sourceHashes:
+        ["0xbd4b616703456361720d7aaaa8a8d995f0efbd262e650ecd109f807107476380"]
    }
```

```diff
    contract GpsFactRegistryAdapter (0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1) {
    +++ description: None
      sourceHashes:
+        ["0x3c0fff412189244728e9be021e2c7a1084326cc80e71f930221094909caafec0"]
    }
```

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      sourceHashes:
+        ["0x945d79fba7fe6f3e3e40f582b69b67983dbd63977e2fce47328aa12e16175fd7","0xadae235d029868dddc287e823167705942660a99a9154a4e487f5dfb4ddd01c9","0x70e4767336d4a44ecedb78b7cef6dc2810f5d8bc87a46c360083e65af451cb97","0x75d386d73767f57d5f11c11f7bf837a48cd417754eea559931fc98a96ef34152","0x0e101cfdb791ca1a86402273377c7da5e67225cf5799ac2f51d9a940227ee6be","0x7d557870276c694154e12790f8c0c09930c8c75320f470c47b67968bffd536a6","0x2a703c051ff2524868f044282fc50b01913736a92f794b64b31bd31363cd3fca","0xd5b06286e3bf5dccd0bb360c8cc876aec0a2ce288120d9f83dec45fa47c1aabc"]
    }
```

Generated with discovered.json: 0x16cf6d4855daeaf39b3d88cbd4c4fe416093489b

# Diff at Tue, 01 Oct 2024 10:55:30 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-07-15T12:35:27.000Z",["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]],["2021-09-05T10:29:04.000Z",["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]],["2021-09-05T21:56:06.000Z",["0xB8563AD5aF1F79dd04937BE8B572318c8e6f43AC","0xF65C115efd24102315Af53f84aD65aD240bc9D57","0x97AA9658cfE27D6382b71FF9E72d773615Bd529E","0x86d8f977C9cEC503ad4E6805802cEf62Cde13773","0x0D7c8d7A16c7832869d8FeEf02730238CdFe083A","0x2D542881E93491e765E5110c1e373FC2968E720A","0x970d1Fa79c64b256ef68bBFEab34137786811C7F"]],["2021-12-06T14:14:16.000Z",["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]],["2021-12-19T09:58:01.000Z",["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]],["2022-01-05T20:34:03.000Z",["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]],["2022-09-08T22:38:37.000Z",["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]],["2023-03-13T09:40:23.000Z",["0x4EDD62189732e9fF476ABa880b48c29432A7AC9B","0x62BCA4DB742A99c834e2c24b609656A70EA25379","0x8536850750956c2FEebeCAB786d82271a5467687","0x1c3A4EfF75a287Fe6249CAb49606FA25659929A2","0x3799ad2a4Eb4E882219B02C036656d4ECbD437A1","0x1688abB0B5c72F34B7f78e857Aa317deD5B5D339","0xB3788a88F063B217227E27ae16Ba550db3132bE6"]],["2023-03-13T11:06:35.000Z",["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]],["2023-03-15T11:55:47.000Z",["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]],["2023-04-09T08:13:35.000Z",["0xdF2f24751F7e84ccDCD39e7b49904FAB0Fb0f583","0xfbea22FeB369DB10C0d3a2aAa8F4939E76815f12","0x2Dbc18A3ac126abE1fF90A83Bbc3947ff7912Afb","0x67e198743BC19fa4757720eDd0e769f8291e1F1D","0x613ee54C54D5548627064B4D648942bF3648f376","0xb2ED005D0278179001a49a9969BB22BA8e98f31F","0xB5353268d8d4D711a92cb838F8fEDFC2A66E50Db"]]]
      values.$upgradeCount:
+        11
    }
```

Generated with discovered.json: 0x3176c16108faf976af48414d7ea20a898ca14509

# Diff at Fri, 30 Aug 2024 08:01:06 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xe2c0ead4c004895b10243ab9c395650acc346721

# Diff at Wed, 21 Aug 2024 10:05:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xF5C9F957705bea56a7e806943f98F7777B995826"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xF5C9F957705bea56a7e806943f98F7777B995826","via":[]}]
    }
```

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x5918481F777dBe437De249492B90AffB4e655de4","via":[]},{"permission":"upgrade","target":"0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B","via":[]}]
    }
```

Generated with discovered.json: 0xe5ece2e9f5ffb282153154a14ce8ec8b44dfdc3c

# Diff at Fri, 09 Aug 2024 10:12:23 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xF5C9F957705bea56a7e806943f98F7777B995826"]
      assignedPermissions.upgrade:
+        ["0xF5C9F957705bea56a7e806943f98F7777B995826"]
      values.$multisigThreshold:
-        "2 of 3 (67%)"
      values.getOwners:
-        ["0x0405107a60391Eb51821be373ff978115Ee58488","0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8","0x59232aC80E6d403b6381393e52f4665ECA328558"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x0405107a60391Eb51821be373ff978115Ee58488","0xd38831Bcb40bdEE0577Ee064112Fa77a38cAd3F8","0x59232aC80E6d403b6381393e52f4665ECA328558"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 3 (67%)"
    }
```

Generated with discovered.json: 0x5997a7007bc82890b897625d799a049dfc967bbc

# Diff at Thu, 18 Jul 2024 10:33:42 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 19825381
- current block number: 19825381

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19825381 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      assignedPermissions:
+        {"admin":["0xF5C9F957705bea56a7e806943f98F7777B995826"]}
    }
```

Generated with discovered.json: 0xe1e57471108cba8fef54c3e5b37e123b2f2601ae

# Diff at Wed, 08 May 2024 12:36:41 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@7eb116053a3dfe1dcff4cde0b8b45a07198fbab8 block: 19624875
- current block number: 19825381

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19624875 (main branch discovery), not current.

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      values.getRegisteredAvailabilityVerifiers:
-        "0x879cD57975d596004863D30c59d579ef78BBbe32"
+        ["0x879cD57975d596004863D30c59d579ef78BBbe32"]
      values.getRegisteredVerifiers:
-        "0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"
+        ["0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"]
    }
```

Generated with discovered.json: 0x8802eb4ba9b21d4d40b220a280fa7f5d41020b63

# Diff at Wed, 10 Apr 2024 11:17:20 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@ee07d1cb2dc09651ee4b52c49bb3ad20765aa9f3 block: 19532199
- current block number: 19624875

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19532199 (main branch discovery), not current.

```diff
    contract StarkExchange (0xF5C9F957705bea56a7e806943f98F7777B995826) {
    +++ description: None
      values.getRegisteredAvailabilityVerifiers:
-        ["0x879cD57975d596004863D30c59d579ef78BBbe32"]
+        "0x879cD57975d596004863D30c59d579ef78BBbe32"
      values.getRegisteredVerifiers:
-        ["0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"]
+        "0xbcc17446B99465fF01E6816d9bcb2d8b1D7cEdB1"
    }
```

Generated with discovered.json: 0xe8d8e3d4b8d168bfd406a7b9c31e4c9230626381

# Diff at Thu, 28 Mar 2024 11:06:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@21187e63b9b90823a55c461c331868a470ce17eb block: 17412704
- current block number: 19532199

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17412704 (main branch discovery), not current.

```diff
    contract GnosisSafe (0xCc928977e4a75d25099e7DA7B6Fd79Dac2f9fD2B) {
    +++ description: None
      upgradeability.threshold:
+        "2 of 3 (67%)"
    }
```

