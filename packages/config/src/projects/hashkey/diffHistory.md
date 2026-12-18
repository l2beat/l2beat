Generated with discovered.json: 0x4b525412b0f37d89140f16b20ad4b191fc8ae876

# Diff at Fri, 18 Dec 2026 16:11:07 GMT:

- id: bb3d2a18
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5898246caa8a70a5bff619959941d15a0ca33de7 block: 1791965742
- current timestamp: 1797610202

## Description

DisputeGameFactory upgraded from 1.0.1-beta.1 to 1.4.0, through an intermediate implementation. Apart from interfaces it never uses, its source differs from the known 1.4.0 only by three unused constants in the Constants library, so it is a second shape of opstack/DisputeGameFactory. Its owner moves from Hashkey Multisig 1 to Hashkey Multisig 3. DelayedWETH is upgraded to DelayedWETHSetOwner and back to the same implementation, which moves its owner from Hashkey Multisig 1 to Hashkey Multisig 2.

## Watched changes

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x71f885d54da5ae8946517f732e71a54a05ab52a31144d3f43ed472f9388388dd"
+        "0x62241120a080fd6bc8d1e6fb0a4365148bc59dfcb33c7703b2afcd0a61408f96"
      values.$implementation:
-        "eth:0x71442A5586bde0f5EfD6588D01c2B2820D9D236D"
+        "eth:0xa3dC45E5F983b510458ffD496f2cb4c19BdE422c"
      values.$pastUpgrades.1:
+        ["2026-12-16T02:35:11.000Z","0x3caa7586d141331da3083bf196ca812319fe7033f993a5c29c782acd081c4bff",["eth:0xDaE06e9361BB1D8B8e3b3c2a3d1c4627E425ae62"]]
      values.$pastUpgrades.2:
+        ["2026-12-16T02:36:35.000Z","0xe147e5de61541919210db00b73883a792ea3e12788f675cbf6e80fd831d85f51",["eth:0xa3dC45E5F983b510458ffD496f2cb4c19BdE422c"]]
      values.$upgradeCount:
-        1
+        3
+++ severity: MEDIUM
      values.owner:
-        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696"
      values.version:
-        "1.0.1-beta.1"
+        "1.4.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.proxyAdminOwner:
+        "eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f"
      implementationNames.eth:0x71442A5586bde0f5EfD6588D01c2B2820D9D236D:
-        "DisputeGameFactory"
      implementationNames.eth:0xa3dC45E5F983b510458ffD496f2cb4c19BdE422c:
+        "DisputeGameFactory"
    }
```

```diff
    contract Hashkey Multisig 2 (eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f) [NXV] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xBb70D595147A141e268532BFEF61A8c25054d26D","description":"can pull funds from the contract in case of emergency.","role":".owner"}
    }
```

```diff
    contract Hashkey Multisig 3 (eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696) [NXV] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0xBb70D595147A141e268532BFEF61A8c25054d26D","description":"can pull funds from the contract in case of emergency.","role":".owner"}
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$pastUpgrades.1:
+        ["2026-12-16T02:38:11.000Z","0x72aff06101e205cce6f8beb9ce2b29bd0af4e5ac2f314edb7e6f49d31cc75eea",["eth:0x914C18ABD79bdeA98135457A8169F13359F93289"]]
      values.$pastUpgrades.2:
+        ["2026-12-16T02:39:23.000Z","0x5971030622517f40ad80c44985d7c34e9be654f24e429db21d6e7b75c1ccf2b1",["eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"]]
      values.$upgradeCount:
-        1
+        3
      values.owner:
-        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f"
    }
```

## Source code changes

```diff
.../DisputeGameFactory/DisputeGameFactory.sol      | 2754 +++++++++++---------
 1 file changed, 1515 insertions(+), 1239 deletions(-)
```

Generated with discovered.json: 0xf82588b782b7505a3ad180563cf34bbd821c9b0b

# Diff at Thu, 17 Dec 2026 14:13:33 GMT:

- id: e61030f7
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1791965742
- current timestamp: 1791965742

## Description

Name HashKey's three NXV multisigs (`Hashkey Multisig 2`, `Hashkey Multisig 3`, `Hashkey Multisig 4`) so they are distinct in discovery and PQAI.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791965742 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 2 (eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f) [NXV] {
    +++ description: None
      name:
-        "NXV"
+        "Hashkey Multisig 2"
    }
```

```diff
    contract Hashkey Multisig 3 (eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696) [NXV] {
    +++ description: None
      name:
-        "NXV"
+        "Hashkey Multisig 3"
    }
```

```diff
    contract Hashkey Multisig 4 (eth:0x6F2b20996ADAf3ae64Da901A67f659C2c48f66C9) [NXV] {
    +++ description: None
      name:
-        "NXV"
+        "Hashkey Multisig 4"
    }
```

Generated with discovered.json: 0x1f2b73b02b9511757e78bf7916454c5063b62520

# Diff at Mon, 14 Dec 2026 17:52:57 GMT:

- id: 4f8ff88b
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1791965742
- current timestamp: 1791965742

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791965742 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x0407af506d86bFA5e401099b2fC2355590638f19) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract NXV (eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f) [NXV] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract NXV (eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696) [NXV] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"]
    }
```

```diff
    contract PreimageOracle (eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract NXV (eth:0x6F2b20996ADAf3ae64Da901A67f659C2c48f66C9) [NXV] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MIPS (eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b"]
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x899F07862D3A03F70E07b7f01183934b485d2e97) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract FaultDisputeGame (eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      values.$bytecodeAddresses:
+        ["eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED","eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA","eth:0xBb70D595147A141e268532BFEF61A8c25054d26D"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract DelayedWETH (eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        ["eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED","eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA","eth:0xF660E0982b3720bc01692f9D10c647f688FD07ba","eth:0xFCF35CeE40325db21c3dc5b45849251E78Be47eb","eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"]
    }
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x4200000000000000000000000000000000000015","eth:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract SuperchainConfig (eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xaa86134e3a5b933d9fa7fca58b416fdb3695b674

# Diff at Mon, 07 Dec 2026 10:10:55 GMT:

- id: a83e1c47
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1791965742
- current timestamp: 1791965742

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791965742 (main branch discovery), not current.

```diff
    contract NXV (eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f) [NXV] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract NXV (eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696) [NXV] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PreimageOracle (eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract NXV (eth:0x6F2b20996ADAf3ae64Da901A67f659C2c48f66C9) [NXV] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x63f695cd6570eb244c360d844f8c706165568b46

# Diff at Fri, 16 Oct 2026 09:37:47 GMT:

- id: 68028cd4
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1791965742
- current timestamp: 1791965742

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791965742 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures:
+        []
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AddressManager (eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x40ac7d8ec60a4453d8068bfb718f10f3b2401d4a

# Diff at Wed, 14 Oct 2026 08:17:12 GMT:

- id: b2b0f43d
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@54e2fac6e37e04c70f7a26682917ed70a7c5e994 block: 1788816891
- current timestamp: 1791965742

## Description

OptimismPortal2: implementation replaced by a custom `OptimismPortalDeposit` build and restored 6 min later. In between, the ProxyAdmin owner emitted one deposit with an arbitrary `from`, moving 142,818.28 USDT on L2 out of a third-party EOA.
https://disco.l2beat.com/diff/eth:0x18A7868ECe35A45aC9138108E5b6e021aD1038d1/eth:0xcF9bEC9f2769Ecc09107C58fA5eB0199D989A606
https://etherscan.io/tx/0xcd999b6859407b249203a3ef665702cb1d2137521a068e534974d779ad035d90
https://hashkey.blockscout.com/tx/0x1704ca93fa79b4256a4d6ba9f5ea9eb72e1dab96cbb6032c65abbd5d5e2b37e7

## Watched changes

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$pastUpgrades.1:
+        ["2026-10-13T16:34:11.000Z","0x4951a71ae7f0a5dfe038b4b32ffd0ee7344fdc7ae9c5c22665817c1593615919",["eth:0xcF9bEC9f2769Ecc09107C58fA5eB0199D989A606"]]
      values.$pastUpgrades.2:
+        ["2026-10-13T16:40:23.000Z","0x03fe54707b57aa5852cd9facce2f313553582bfe09b60654a23de34ce6798caa",["eth:0x18A7868ECe35A45aC9138108E5b6e021aD1038d1"]]
      values.$upgradeCount:
-        1
+        3
    }
```

Generated with discovered.json: 0xbe9b77e736704ef03756ca0a5e9f7bcca9109615

# Diff at Wed, 30 Sep 2026 22:47:32 GMT:

- id: 5184fcbf
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1788816891
- current timestamp: 1788816891

## Description

Config-only rerun on the same block number. The OP Stack templates now label the Upgrade 20 super dispute game types, 9 and 5, in the respected game type mapping. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816891 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0xfb1fe65a6e3676d2076a101256083cce7bdbee29

# Diff at Tue, 29 Sep 2026 17:46:55 GMT:

- id: 1f06e86a
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1788816891
- current timestamp: 1788816891

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816891 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0xefd57e6c8cab9c978fc72328717bdbff36757b18

# Diff at Wed, 23 Sep 2026 05:46:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1788816891
- current timestamp: 1788816891

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816891 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.messenger:
-        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.otherBridge:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
-        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract NXV (eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f) [NXV] {
    +++ description: None
      receivedPermissions.3.role:
-        ".$admin"
+        "admin"
      receivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
-        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
-        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
-        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
-        {"severity":"HIGH"}
      fieldMeta.batchInbox:
-        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
-        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
-        {"severity":"HIGH"}
    }
```

```diff
    contract AddressManager (eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.3.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x899F07862D3A03F70E07b7f01183934b485d2e97) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.portal:
-        {"severity":"HIGH"}
      fieldMeta.PORTAL:
-        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
-        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract DelayedWETH (eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x18cf335c0274c1e3209f19dfeab58464e11d9673

# Diff at Mon, 21 Sep 2026 11:24:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1788816891
- current timestamp: 1788816891

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816891 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.messenger:
+        {"severity":"HIGH"}
      fieldMeta.MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.otherBridge:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_BRIDGE:
+        {"severity":"HIGH"}
      fieldMeta.l2TokenBridge:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.optimismPortal:
+        {"severity":"HIGH"}
      fieldMeta.l1CrossDomainMessenger:
+        {"severity":"HIGH"}
      fieldMeta.l1StandardBridge:
+        {"severity":"HIGH"}
      fieldMeta.delayedWETH:
+        {"severity":"HIGH"}
      fieldMeta.batchInbox:
+        {"severity":"HIGH"}
      fieldMeta.gasPayingToken:
+        {"severity":"HIGH"}
      fieldMeta.resourceConfig:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x899F07862D3A03F70E07b7f01183934b485d2e97) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.ResolvedDelegateProxy_addressManager:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.portal:
+        {"severity":"HIGH"}
      fieldMeta.PORTAL:
+        {"severity":"HIGH"}
      fieldMeta.otherMessenger:
+        {"severity":"HIGH"}
      fieldMeta.OTHER_MESSENGER:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DelayedWETH (eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.anchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.ethLockbox:
+        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xb8e904a69769c603bf76c9e2afc54cd0201f2b1c

# Diff at Fri, 18 Sep 2026 10:24:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1788816891
- current timestamp: 1788816891

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1788816891 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.batcherHash:
+        {"severity":"LOW"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract AnchorStateRegistry (eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      critical:
+        true
    }
```

```diff
    contract PreimageOracle (eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MIPS (eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x899F07862D3A03F70E07b7f01183934b485d2e97) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract FaultDisputeGame (eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x65bf7dc174a46ba213039c7206b38b17b9050d5c

# Diff at Mon, 07 Sep 2026 21:35:56 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e97c778bc0927037cecd6f24f2fb42b7a1703e60 block: 1786436525
- current timestamp: 1788816891

## Description

SystemConfig `unsafeBlockSigner` rotated.

## Watched changes

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.unsafeBlockSigner:
-        "eth:0x0dD773e949a7E53f622A3A5cC89a6C6663652638"
+        "eth:0x98a6bBaE1f8F7e78c96d90f1705c1fA3BD29fbfC"
    }
```

Generated with discovered.json: 0x6da3a19f07a8293d39b77dc8c97d70b74aa15e24

# Diff at Tue, 11 Aug 2026 08:23:09 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@60659f4cf98ab1080503bb12774568c0299c049e block: 1782210335
- current timestamp: 1786436525

## Description

SystemConfig implementation upgraded (upgradeCount 1 -> 2), adding owner-gated eip1559Denominator/Elasticity, operatorFeeScalar/Constant, daFootprintGasScalar (all 0, unconfigured) and minBaseFee (set to 500 gwei floor). l2ChainId and superchainConfig are new storage slots the source comments mark as reserved placeholders for a future OP v5 upgrade, intentionally left unset here. Owner unchanged (NXV Safe, 3-of-5).

Diff: https://disco.l2beat.com/diff/eth:0xbc10fE919504D53953d27989CD5B48B9A7c08Be0/eth:0xE4577dCF1C44F04cf489AA995E01e988f461cc4A

## Watched changes

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x5d5d38c092a6c8e1ec90659e0b12a8a490cfe629934e11c688e5e55c948a134d"
+        "0xf27c4a47f5f30ee0ed7d69662eb98874c98bc6957423153a1383eb983a2bbf5f"
      values.$implementation:
-        "eth:0xbc10fE919504D53953d27989CD5B48B9A7c08Be0"
+        "eth:0xE4577dCF1C44F04cf489AA995E01e988f461cc4A"
      values.$pastUpgrades.1:
+        ["2026-08-04T08:28:23.000Z","0x6dab15d826dc253e57c4cd55634e061e01df3d1045528e3dde13840bbddde1fd",["eth:0xE4577dCF1C44F04cf489AA995E01e988f461cc4A"]]
      values.$upgradeCount:
-        1
+        2
      values.daFootprintGasScalar:
+        0
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      values.l2ChainId:
+        0
      values.minBaseFee:
+        500000000000
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      values.superchainConfig:
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.eth:0xbc10fE919504D53953d27989CD5B48B9A7c08Be0:
-        "SystemConfig"
      implementationNames.eth:0xE4577dCF1C44F04cf489AA995E01e988f461cc4A:
+        "SystemConfig"
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 158 ++++++++++++++++++---
 1 file changed, 136 insertions(+), 22 deletions(-)
```

Generated with discovered.json: 0x03cb3253f69346eb1390c645d13660e668d6a774

# Diff at Tue, 30 Jun 2026 12:25:49 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1782210335
- current timestamp: 1782210335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782210335 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0xe7a84a1e4d92abd1e9a0dcb958f4e4789fb11b33

# Diff at Tue, 23 Jun 2026 11:38:41 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0e360eee2a54a17c6634ebce656a966ffe743da7 block: 1772626589
- current timestamp: 1782210335

## Description

Moved some GnosisSafes to NXV multisigs (supposedly simplified version of GnosisSafe), see: nexvault.com

## Watched changes

```diff
-   Status: DELETED
    contract Hashkey Multisig 3 (eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) [GnosisSafe]
    +++ description: None
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.owner:
-        "eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3"
+        "eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696"
    }
```

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6","description":"set and change address mappings.","role":".owner","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x0407af506d86bFA5e401099b2fC2355590638f19","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","role":".$admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.7:
-        {"permission":"upgrade","from":"eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0x899F07862D3A03F70E07b7f01183934b485d2e97","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.9:
-        {"permission":"upgrade","from":"eth:0xBb70D595147A141e268532BFEF61A8c25054d26D","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.10:
-        {"permission":"upgrade","from":"eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.12:
-        {"permission":"upgrade","from":"eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.13:
-        {"permission":"upgrade","from":"eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A","role":"admin","via":[{"address":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      directlyReceivedPermissions:
-        [{"permission":"act","from":"eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C","role":".owner"}]
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) [global/ProxyAdmin] {
    +++ description: None
      values.owner:
-        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f"
    }
```

```diff
-   Status: DELETED
    contract Hashkey Multisig 2 (eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) [GnosisSafe]
    +++ description: None
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.guardian:
-        "eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
+        "eth:0x6F2b20996ADAf3ae64Da901A67f659C2c48f66C9"
    }
```

```diff
    contract SuperchainConfig (eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades.1:
+        ["2026-05-25T05:51:23.000Z","0x3bfc8a22ff71232436c67628de837c36002264a5dfbc55b38b957f5ba471538c",["eth:0x3a6CBE32Ed9E11662362400C293485109bdF2CcC"]]
      values.$pastUpgrades.2:
+        ["2026-05-25T05:51:23.000Z","0x3bfc8a22ff71232436c67628de837c36002264a5dfbc55b38b957f5ba471538c",["eth:0x1d31a15050DBE75c6c060D6da696332a5CB943e1"]]
      values.$upgradeCount:
-        1
+        3
      values.guardian:
-        "eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
+        "eth:0x6F2b20996ADAf3ae64Da901A67f659C2c48f66C9"
    }
```

```diff
+   Status: CREATED
    contract NXV (eth:0x3228F00FbFD0e1F4c282601c489664B10932C40f) [NXV]
    +++ description: None
```

```diff
+   Status: CREATED
    contract NXV (eth:0x391832Fb1884E6772Dbd9f24cE2db35E9B20B696) [NXV]
    +++ description: None
```

```diff
+   Status: CREATED
    contract NXV (eth:0x6F2b20996ADAf3ae64Da901A67f659C2c48f66C9) [NXV]
    +++ description: None
```

## Source code changes

```diff
.../Hashkey Multisig 2/Safe.sol => /dev/null       | 1216 --------------------
 .../Hashkey Multisig 3/Safe.sol => /dev/null       | 1216 --------------------
 .../NXV.sol                                        |  714 ++++++++++++
 .../NXVProxy.p.sol}                                |    8 +-
 .../NXV.sol                                        |  714 ++++++++++++
 .../NXVProxy.p.sol}                                |    8 +-
 .../NXV.sol                                        |  714 ++++++++++++
 .../NXVProxy.p.sol                                 |   42 +
 8 files changed, 2192 insertions(+), 2440 deletions(-)
```

Generated with discovered.json: 0x8d7fee2f4c0a1e7d931057059e6559267057d4a2

# Diff at Tue, 09 Jun 2026 12:43:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1772626589
- current timestamp: 1772626589

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772626589 (main branch discovery), not current.

```diff
    EOA  (eth:0x5e70713222FaF60c9e9fB69240D06ae6D688563A) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract Hashkey Multisig 2 (eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

Generated with discovered.json: 0x78d2d5ee1d684b75c4912775d739dcb9c4abd2c5

# Diff at Thu, 04 Jun 2026 17:40:25 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1772626589
- current timestamp: 1772626589

## Description

New game name (aggregateVerifier) added to portal.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772626589 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0xcc597c294f54c17b154dc437d0743f736ad01f04

# Diff at Fri, 08 May 2026 07:51:23 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1772626589
- current timestamp: 1772626589

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772626589 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x0407af506d86bFA5e401099b2fC2355590638f19) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0xb14bf64bdcf401ab646b648eb2eda9272eb929337864d2a7fbbad5bd256e47b0"
+        "0xe3225733fcc67e5c0b40c42aa3d71be3aee5111fa9e273fb731314100015174a"
    }
```

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0xf7cf2190d189b696e5692189e19febdf104cd3fd154808bff23d7849e5ed343d"
+        "0x71f885d54da5ae8946517f732e71a54a05ab52a31144d3f43ed472f9388388dd"
    }
```

```diff
    contract L1StandardBridge (eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xd8042757e821cffcced80e87f1c0c7e6c7b813581828876d853c92cb6a47ad2e"
+        "0x10d470203e91e9faeefcce3965d7c1526046c5a304288f40fc9f4eb9bd222d41"
    }
```

```diff
    contract Hashkey Multisig 3 (eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x3cdcfae65bb5f8df426350541726ba956e428f7b58730577db22fc48bd7ac4c7"
+        "0x5d5d38c092a6c8e1ec90659e0b12a8a490cfe629934e11c688e5e55c948a134d"
    }
```

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) [opstack/AnchorStateRegistry] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      sourceHashes.1:
-        "0x88cfbfe4e8c24313e1768a2a9c3f32f86b69ae2436400bdd7bae6e251bc4c4e0"
+        "0x14b2e41d8dc1766d6c4617b98edd65cd6c9dd7a6946e12bd88948ae3ca6819cd"
    }
```

```diff
    contract PreimageOracle (eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xbc9931ce25f444e5c25ff4a9177edd7ad6ddfb9b58e19aeb6d97d5486b963d85"
+        "0xb585d47c9e8423137a95adf7f8299290d0c7febdef39f3f5838178271d69eefa"
    }
```

```diff
    contract MIPS (eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0x41762a10a7d78d4074b50ffc9b426420faa947abc31d9279c9f1973504deed01"
+        "0xebdff7cb202908d29696ed0eb1535c08d1518185e8614f860d2c2e97d1d47425"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x899F07862D3A03F70E07b7f01183934b485d2e97) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x93ebd74dfe06be45dd404d6630b032e9ded9b2cde0627380a1540ac8ca2f9e8b"
+        "0x065fb6ef75f5dcb84b789de4eb47df94899e914ccf38477b88786fa187f97b2e"
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x099fac9b8e9188e9fb447bc1bf35048043762d3b7e774ac2cd11b0840923abe5"
+        "0x161324508962b4557c1faf9bdef39c1dfd1db680b774c3f72c7e45b643f38c0e"
    }
```

```diff
    contract FaultDisputeGame (eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) [opstack/FaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0x1a2367437cfb7cb21928a5bbd1fe8d8ba9602190438fee88e83a08f25a1e14c6"
+        "0xc25941b511090e23368c2f7760748e532c09cea9f7b67060ca6d805ea63b2fd5"
    }
```

```diff
    contract Hashkey Multisig 2 (eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xdc83f703bfd2d743ec97217a3d438d11b984d0107c4b0299116689bc6c38f17c"
+        "0x0164aba5fa27a9f2b7bdc36e3be619e8ae459b7fdf17c49c1f7f76a158af05cf"
    }
```

```diff
    contract DelayedWETH (eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x099fac9b8e9188e9fb447bc1bf35048043762d3b7e774ac2cd11b0840923abe5"
+        "0x161324508962b4557c1faf9bdef39c1dfd1db680b774c3f72c7e45b643f38c0e"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x42d9bef8dd252ad9f5c4e0f9476d758e0580ba046660165ffc4991ddcefae7f8"
+        "0xf6dbfa25884a7f44142341c1d3ec6e3d50e9cd3314b20dbf5e6b55a604194a20"
    }
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x3b29e71f052c1c7a44bd31c31b4d7069b8b474d6706371250921740d001de5a8"
+        "0xbce75111714cf0848dca38fbe7ab52b7900bc6889ddf7acda2205ba9c8cd8f1e"
    }
```

```diff
    contract SuperchainConfig (eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3f0bcc82f3184c1cb2e9aa6d3ecdd7c863186eea851dda56dd7e100d9174b840"
+        "0xb45632694869b684965be5220c0c9a85c88e65c44ac4d42f3eefaa2baff37523"
    }
```

Generated with discovered.json: 0x913214324afdd120123e85cfb7b34581ed581c65

# Diff at Tue, 05 May 2026 10:22:13 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1772626589
- current timestamp: 1772626589

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772626589 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x0407af506d86bFA5e401099b2fC2355590638f19) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract L1StandardBridge (eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract Hashkey Multisig 3 (eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      deployerAddress:
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract Hashkey Multisig 1 (eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract AnchorStateRegistry (eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract PreimageOracle (eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract AddressManager (eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract MIPS (eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract ProxyAdmin (eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x899F07862D3A03F70E07b7f01183934b485d2e97) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract DelayedWETH (eth:0xBb70D595147A141e268532BFEF61A8c25054d26D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract FaultDisputeGame (eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract Hashkey Multisig 2 (eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      deployerAddress:
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract DelayedWETH (eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0xcf44D9A82C041d68b69F295e3772B57d14fC37aa"
    }
```

```diff
    contract OptimismPortal2 (eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    contract SuperchainConfig (eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

Generated with discovered.json: 0x5723c22a7c8eed9664016c265b9d069183ea1f2b

# Diff at Wed, 04 Mar 2026 12:17:34 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b14d03cc1bc40ae1ff9db1aa222fe4117c711685 block: 1769532941
- current timestamp: 1772626589

## Description

PermissionedDisputeGame redeployed with a new proposer address (same implementation, same version 1.3.1-beta.2, same absolutePrestate). Proposer rotated from 0xD1B3Ea8b98C86b1fc00B28096CB504d930D17A54 to 0xF660E0982b3720bc01692f9D10c647f688FD07ba. [Diff (identical code)](https://disco.l2beat.com/diff/eth:0x80243779986D4F08b7bc2888a8Ce086E0d45dF41/eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3)

Batcher and unsafeBlockSigner addresses rotated in SystemConfig.

## Watched changes

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x80243779986D4F08b7bc2888a8Ce086E0d45dF41"
+        "eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3"
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0xFa35501cab42175918093F40C317642919F45165"
+        "eth:0x5e70713222FaF60c9e9fB69240D06ae6D688563A"
      values.unsafeBlockSigner:
-        "eth:0x38Eb7BDa08297a65d399FbE46F061116f6Dd0ECB"
+        "eth:0x0dD773e949a7E53f622A3A5cC89a6C6663652638"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x80243779986D4F08b7bc2888a8Ce086E0d45dF41)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xE38135e20BA018a5542C83De258d80d6883Da8A3)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

Generated with discovered.json: 0x94167b26fd8f299a01895b6f3f8c7adfe4158270

# Diff at Fri, 13 Feb 2026 11:33:10 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1769532941
- current timestamp: 1769532941

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769532941 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.permissionedGameArgs:
+        "EXPECT_REVERT"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x4a4512404f72585e84ed87f3d2ff6d8b6750725c

# Diff at Tue, 27 Jan 2026 16:58:54 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@01c924f177b66fde012756076e94adb03520b757 block: 1765550542
- current timestamp: 1769532941

## Description

Key rotation: New PermissionedDisputeGame deployed with new proposer address (0xC5576... → 0xD1B3E...). Since PermissionedDisputeGame has immutable constructor params, a new contract was needed to change the proposer. SystemConfig also updated with new batcher (0xFa35501...) and new unsafe block signer (0x38Eb7B...). Same implementation code and absolutePrestate (v1.3.1 govApproved).

## Watched changes

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
+        "eth:0x80243779986D4F08b7bc2888a8Ce086E0d45dF41"
    }
```

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
+        "eth:0xFa35501cab42175918093F40C317642919F45165"
      values.unsafeBlockSigner:
-        "eth:0xCc467FdB41B5b5A4E23021CAd69ED27550a41694"
+        "eth:0x38Eb7BDa08297a65d399FbE46F061116f6Dd0ECB"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    EOA  (eth:0xFCF35CeE40325db21c3dc5b45849251E78Be47eb) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"challenge","from":"eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5","role":".challenger"}]
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x80243779986D4F08b7bc2888a8Ce086E0d45dF41)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

Generated with discovered.json: 0x6bb0b76f710a92ed0d5c323aa6bd691a0e345a77

# Diff at Fri, 12 Dec 2025 16:19:53 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1756721254
- current timestamp: 1765550542

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756721254 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game2000:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game42:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initBondGame42:
+        0
      fieldMeta.game2000:
+        {"severity":"HIGH"}
      fieldMeta.game42:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x0946ff6f123b57437dcad50bd95b473147f8f9d0

# Diff at Tue, 04 Nov 2025 11:32:52 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1756721254
- current timestamp: 1756721254

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756721254 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xa49e39ce5420cad79f28224507ee4639c68c6d017b42f844b9d31e9cfc5c2c6f"
+        "0x3cdcfae65bb5f8df426350541726ba956e428f7b58730577db22fc48bd7ac4c7"
    }
```

```diff
    contract MIPS (eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xb09d83cfb489ff7f6e5c0d0ca61324097190fd21243bf2a122da50b7c4a47413"
+        "0x41762a10a7d78d4074b50ffc9b426420faa947abc31d9279c9f1973504deed01"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0xdac9cce03f8066b7a55f8f75f29c4dea8d99ebe438d1724f9d29ac150f6c5b3f"
+        "0x42d9bef8dd252ad9f5c4e0f9476d758e0580ba046660165ffc4991ddcefae7f8"
    }
```

```diff
    contract FaultDisputeGame (eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sourceHashes.0:
-        "0xbd6116af9840987ef3c83075917f47592d6b1a13143aa7172a578125bdc983cf"
+        "0x1a2367437cfb7cb21928a5bbd1fe8d8ba9602190438fee88e83a08f25a1e14c6"
    }
```

Generated with discovered.json: 0xdb9503b6e8df397804c9f56c52ab21b5d6a2b9c8

# Diff at Mon, 15 Sep 2025 09:50:23 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@37882e40cb6029f3a2ae2bb177048e3e846b833d block: 1756721254
- current timestamp: 1756721254

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756721254 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0xd47e9ee73d9ebddbbbbea9791195e19baca4de6f

# Diff at Mon, 01 Sep 2025 12:26:10 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c866ce2b374c140343b0aad96b18dfa13b694e8f block: 1744353755
- current timestamp: 1756721254

## Description

Multisig update.

## Watched changes

```diff
    contract Hashkey Multisig 3 (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      values.$members.2:
-        "eth:0x936A3612A17FFAF824F80F4386e21d3a3F80EafD"
+        "eth:0xC10499Cdb8102229ED191b9637175e846e1E5824"
    }
```

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      values.$members.0:
-        "eth:0x1524C875105840c7DCdd269463b0f968BB0B2358"
+        "eth:0xa4e139F57FCE42f5603a3A714c9a6613Ce09B2B6"
    }
```

```diff
    contract Hashkey Multisig 2 (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      values.$members.2:
-        "eth:0xaF462439A057f32A0f2Ce0353cBC6E0515c40dE3"
+        "eth:0xc36B2F7D3e7996C80086AF5adee5BbF91082D570"
    }
```

Generated with discovered.json: 0x8a483a6b912d5e7aa53a45727f29b0e62d6632de

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x608cc21660acee82b7f0e98fbb2c6642d9075618

# Diff at Thu, 24 Jul 2025 16:48:23 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a3f740c0fd51a5745c45d8f349ab01f4f33f7770 block: 22243976
- current block number: 22243976

## Description

set dispute game impl changes to high severity.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta:
+        {"gameImpls":{"severity":"HIGH"},"game1337":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.respectedGameType:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xae77281c01afd59a212ad9f56a3578d73ad39c87

# Diff at Tue, 22 Jul 2025 14:09:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d5d65d1883c757ae790bbd0a6f785c98310d2516 block: 22243976
- current block number: 22243976

## Description

Config: Kailua added to OptimismPortal2 and DisputeGameFactory.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.game1337:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.1337:
+        "KailuaGame"
    }
```

Generated with discovered.json: 0xb3a5406815941fb342990ced0cbde82dca4e1bc7

# Diff at Mon, 14 Jul 2025 12:45:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22243976
- current block number: 22243976

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5) {
    +++ description: None
      address:
-        "0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5"
+        "eth:0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5"
    }
```

```diff
    EOA  (0x01D94b8F6b0da7f14D36d660EC0E746ed877151c) {
    +++ description: None
      address:
-        "0x01D94b8F6b0da7f14D36d660EC0E746ed877151c"
+        "eth:0x01D94b8F6b0da7f14D36d660EC0E746ed877151c"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x0407af506d86bFA5e401099b2fC2355590638f19) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x0407af506d86bFA5e401099b2fC2355590638f19"
+        "eth:0x0407af506d86bFA5e401099b2fC2355590638f19"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0x3FAe8259417036C02156DF91BdaF9d8F0ae5551f"
+        "eth:0x3FAe8259417036C02156DF91BdaF9d8F0ae5551f"
      values.$pastUpgrades.0.2.0:
-        "0x3FAe8259417036C02156DF91BdaF9d8F0ae5551f"
+        "eth:0x3FAe8259417036C02156DF91BdaF9d8F0ae5551f"
      values.bridge:
-        "0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
+        "eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
      values.BRIDGE:
-        "0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
+        "eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
      implementationNames.0x0407af506d86bFA5e401099b2fC2355590638f19:
-        "Proxy"
      implementationNames.0x3FAe8259417036C02156DF91BdaF9d8F0ae5551f:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x0407af506d86bFA5e401099b2fC2355590638f19:
+        "Proxy"
      implementationNames.eth:0x3FAe8259417036C02156DF91BdaF9d8F0ae5551f:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      address:
-        "0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0x71442A5586bde0f5EfD6588D01c2B2820D9D236D"
+        "eth:0x71442A5586bde0f5EfD6588D01c2B2820D9D236D"
      values.$pastUpgrades.0.2.0:
-        "0x71442A5586bde0f5EfD6588D01c2B2820D9D236D"
+        "eth:0x71442A5586bde0f5EfD6588D01c2B2820D9D236D"
      values.gameImpls.0:
-        "0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA"
+        "eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA"
      values.gameImpls.1:
-        "0x78075eA46A562c3201E61664645c0f0537a8DDd5"
+        "eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
      values.gameImpls.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
      implementationNames.0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50:
-        "Proxy"
      implementationNames.0x71442A5586bde0f5EfD6588D01c2B2820D9D236D:
-        "DisputeGameFactory"
      implementationNames.eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50:
+        "Proxy"
      implementationNames.eth:0x71442A5586bde0f5EfD6588D01c2B2820D9D236D:
+        "DisputeGameFactory"
    }
```

```diff
    EOA  (0x1524C875105840c7DCdd269463b0f968BB0B2358) {
    +++ description: None
      address:
-        "0x1524C875105840c7DCdd269463b0f968BB0B2358"
+        "eth:0x1524C875105840c7DCdd269463b0f968BB0B2358"
    }
```

```diff
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
+        "eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0x4634e74d04992BDd5192Cd75897CbD432971aAB6"
+        "eth:0x4634e74d04992BDd5192Cd75897CbD432971aAB6"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      values.MESSENGER:
-        "0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      values.systemConfig:
-        "0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      implementationNames.0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be:
-        "L1ChugSplashProxy"
      implementationNames.0x4634e74d04992BDd5192Cd75897CbD432971aAB6:
-        "L1StandardBridge"
      implementationNames.eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x4634e74d04992BDd5192Cd75897CbD432971aAB6:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x2381D617547521a633022F12fbFd35F4128F0d06) {
    +++ description: None
      address:
-        "0x2381D617547521a633022F12fbFd35F4128F0d06"
+        "eth:0x2381D617547521a633022F12fbFd35F4128F0d06"
    }
```

```diff
    contract Hashkey Multisig 3 (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      address:
-        "0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3"
+        "eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0xfC8013c385d625f03B32d7b140593603CE9A870E"
+        "eth:0xfC8013c385d625f03B32d7b140593603CE9A870E"
      values.$members.1:
-        "0x936916b961bCB3899a0A5c900d4e4856462C3052"
+        "eth:0x936916b961bCB3899a0A5c900d4e4856462C3052"
      values.$members.2:
-        "0x936A3612A17FFAF824F80F4386e21d3a3F80EafD"
+        "eth:0x936A3612A17FFAF824F80F4386e21d3a3F80EafD"
      values.$members.3:
-        "0xfF57AA0CC7A727FF219673Cf329C05945685c0f2"
+        "eth:0xfF57AA0CC7A727FF219673Cf329C05945685c0f2"
      values.$members.4:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      implementationNames.0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0xbc10fE919504D53953d27989CD5B48B9A7c08Be0"
+        "eth:0xbc10fE919504D53953d27989CD5B48B9A7c08Be0"
      values.$pastUpgrades.0.2.0:
-        "0xbc10fE919504D53953d27989CD5B48B9A7c08Be0"
+        "eth:0xbc10fE919504D53953d27989CD5B48B9A7c08Be0"
      values.batcherHash:
-        "0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
+        "eth:0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
      values.batchInbox:
-        "0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5"
+        "eth:0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5"
      values.disputeGameFactory:
-        "0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      values.gasPayingToken.addr_:
-        "0xE7C6BF469e97eEB0bFB74C8dbFF5BD47D4C1C98a"
+        "eth:0xE7C6BF469e97eEB0bFB74C8dbFF5BD47D4C1C98a"
      values.l1CrossDomainMessenger:
-        "0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      values.l1ERC721Bridge:
-        "0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
      values.l1StandardBridge:
-        "0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
+        "eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
      values.optimismMintableERC20Factory:
-        "0x0407af506d86bFA5e401099b2fC2355590638f19"
+        "eth:0x0407af506d86bFA5e401099b2fC2355590638f19"
      values.optimismPortal:
-        "0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
+        "eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
      values.owner:
-        "0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3"
+        "eth:0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3"
      values.sequencerInbox:
-        "0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5"
+        "eth:0x0004cb44C80b6Fbf8ceb1d80AF688C9f7C0b2aB5"
      values.unsafeBlockSigner:
-        "0xCc467FdB41B5b5A4E23021CAd69ED27550a41694"
+        "eth:0xCc467FdB41B5b5A4E23021CAd69ED27550a41694"
      implementationNames.0x43F8DeFe3E9286D152E91BB16a248808E7247198:
-        "Proxy"
      implementationNames.0xbc10fE919504D53953d27989CD5B48B9A7c08Be0:
-        "SystemConfig"
      implementationNames.eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198:
+        "Proxy"
      implementationNames.eth:0xbc10fE919504D53953d27989CD5B48B9A7c08Be0:
+        "SystemConfig"
    }
```

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      address:
-        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x1524C875105840c7DCdd269463b0f968BB0B2358"
+        "eth:0x1524C875105840c7DCdd269463b0f968BB0B2358"
      values.$members.1:
-        "0x01D94b8F6b0da7f14D36d660EC0E746ed877151c"
+        "eth:0x01D94b8F6b0da7f14D36d660EC0E746ed877151c"
      values.$members.2:
-        "0x7623aA9B6D2c1a31E96ba47C9Bc07c6051E5189e"
+        "eth:0x7623aA9B6D2c1a31E96ba47C9Bc07c6051E5189e"
      values.$members.3:
-        "0x2381D617547521a633022F12fbFd35F4128F0d06"
+        "eth:0x2381D617547521a633022F12fbFd35F4128F0d06"
      values.$members.4:
-        "0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
      implementationNames.0x441F31C4cdf772558D4EA31f3114de59aE145E7c:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract AnchorStateRegistry (0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      address:
-        "0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
+        "eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0xE5a698154470AF2626b27fEecb684F8fb265F2E0"
+        "eth:0xE5a698154470AF2626b27fEecb684F8fb265F2E0"
      values.$pastUpgrades.0.2.0:
-        "0xE5a698154470AF2626b27fEecb684F8fb265F2E0"
+        "eth:0xE5a698154470AF2626b27fEecb684F8fb265F2E0"
      values.disputeGameFactory:
-        "0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      values.superchainConfig:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      implementationNames.0x4deC2aA521108d78d983c0c12656c6CF8631F2ED:
-        "Proxy"
      implementationNames.0xE5a698154470AF2626b27fEecb684F8fb265F2E0:
-        "AnchorStateRegistry"
      implementationNames.eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED:
+        "Proxy"
      implementationNames.eth:0xE5a698154470AF2626b27fEecb684F8fb265F2E0:
+        "AnchorStateRegistry"
    }
```

```diff
    EOA  (0x51a3d95b25d932026c435527ff2Bee2E12b796Cf) {
    +++ description: None
      address:
-        "0x51a3d95b25d932026c435527ff2Bee2E12b796Cf"
+        "eth:0x51a3d95b25d932026c435527ff2Bee2E12b796Cf"
    }
```

```diff
    contract PreimageOracle (0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      address:
-        "0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b"
+        "eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b"
      implementationNames.0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b:
-        "PreimageOracle"
      implementationNames.eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b:
+        "PreimageOracle"
    }
```

```diff
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
+        "eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
      values.owner:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      implementationNames.0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6:
-        "AddressManager"
      implementationNames.eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6:
+        "AddressManager"
    }
```

```diff
    contract MIPS (0x7447b25b91336127042CC6899B2C15668a1Ab8BA) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      address:
-        "0x7447b25b91336127042CC6899B2C15668a1Ab8BA"
+        "eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA"
      values.oracle:
-        "0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b"
+        "eth:0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b"
      implementationNames.0x7447b25b91336127042CC6899B2C15668a1Ab8BA:
-        "MIPS"
      implementationNames.eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA:
+        "MIPS"
    }
```

```diff
    EOA  (0x7623aA9B6D2c1a31E96ba47C9Bc07c6051E5189e) {
    +++ description: None
      address:
-        "0x7623aA9B6D2c1a31E96ba47C9Bc07c6051E5189e"
+        "eth:0x7623aA9B6D2c1a31E96ba47C9Bc07c6051E5189e"
    }
```

```diff
    contract PermissionedDisputeGame (0x78075eA46A562c3201E61664645c0f0537a8DDd5) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      address:
-        "0x78075eA46A562c3201E61664645c0f0537a8DDd5"
+        "eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
      values.anchorStateRegistry:
-        "0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
+        "eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
      values.challenger:
-        "0xFCF35CeE40325db21c3dc5b45849251E78Be47eb"
+        "eth:0xFCF35CeE40325db21c3dc5b45849251E78Be47eb"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.proposer:
-        "0xC55763132E9b76766D62e59728b3933F54C998C5"
+        "eth:0xC55763132E9b76766D62e59728b3933F54C998C5"
      values.vm:
-        "0x7447b25b91336127042CC6899B2C15668a1Ab8BA"
+        "eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA"
      values.weth:
-        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      implementationNames.0x78075eA46A562c3201E61664645c0f0537a8DDd5:
-        "PermissionedDisputeGame"
      implementationNames.eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5:
+        "PermissionedDisputeGame"
    }
```

```diff
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      address:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.addressManager:
-        "0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
+        "eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
      values.owner:
-        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
      implementationNames.0x7986eD289935A0F47FC434C00cDE309fE2c51f1C:
-        "ProxyAdmin"
      implementationNames.eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x892Aa95AD0b733A72e2f3F5EB20d5314CBBbD180) {
    +++ description: None
      address:
-        "0x892Aa95AD0b733A72e2f3F5EB20d5314CBBbD180"
+        "eth:0x892Aa95AD0b733A72e2f3F5EB20d5314CBBbD180"
    }
```

```diff
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0x21971eCC803C30A181ee111803253C869083baF1"
+        "eth:0x21971eCC803C30A181ee111803253C869083baF1"
      values.$pastUpgrades.0.2.0:
-        "0x21971eCC803C30A181ee111803253C869083baF1"
+        "eth:0x21971eCC803C30A181ee111803253C869083baF1"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
+        "eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
      values.PORTAL:
-        "0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
+        "eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
      values.ResolvedDelegateProxy_addressManager:
-        "0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
+        "eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
      values.superchainConfig:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      values.systemConfig:
-        "0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      implementationNames.0x899F07862D3A03F70E07b7f01183934b485d2e97:
-        "ResolvedDelegateProxy"
      implementationNames.0x21971eCC803C30A181ee111803253C869083baF1:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x899F07862D3A03F70E07b7f01183934b485d2e97:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x21971eCC803C30A181ee111803253C869083baF1:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0x936916b961bCB3899a0A5c900d4e4856462C3052) {
    +++ description: None
      address:
-        "0x936916b961bCB3899a0A5c900d4e4856462C3052"
+        "eth:0x936916b961bCB3899a0A5c900d4e4856462C3052"
    }
```

```diff
    EOA  (0x936A3612A17FFAF824F80F4386e21d3a3F80EafD) {
    +++ description: None
      address:
-        "0x936A3612A17FFAF824F80F4386e21d3a3F80EafD"
+        "eth:0x936A3612A17FFAF824F80F4386e21d3a3F80EafD"
    }
```

```diff
    EOA  (0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9) {
    +++ description: None
      address:
-        "0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
+        "eth:0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
    }
```

```diff
    EOA  (0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7) {
    +++ description: None
      address:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
    }
```

```diff
    EOA  (0xaF462439A057f32A0f2Ce0353cBC6E0515c40dE3) {
    +++ description: None
      address:
-        "0xaF462439A057f32A0f2Ce0353cBC6E0515c40dE3"
+        "eth:0xaF462439A057f32A0f2Ce0353cBC6E0515c40dE3"
    }
```

```diff
    contract DelayedWETH (0xBb70D595147A141e268532BFEF61A8c25054d26D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "eth:0xBb70D595147A141e268532BFEF61A8c25054d26D"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
+        "eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
      values.$pastUpgrades.0.2.0:
-        "0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
+        "eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
      values.config:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      values.owner:
-        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
      implementationNames.0xBb70D595147A141e268532BFEF61A8c25054d26D:
-        "Proxy"
      implementationNames.0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8:
-        "DelayedWETH"
      implementationNames.eth:0xBb70D595147A141e268532BFEF61A8c25054d26D:
+        "Proxy"
      implementationNames.eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8:
+        "DelayedWETH"
    }
```

```diff
    contract FaultDisputeGame (0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      address:
-        "0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA"
+        "eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA"
      values.anchorStateRegistry:
-        "0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
+        "eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
      values.gameCreator:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.l2BlockNumberChallenger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.vm:
-        "0x7447b25b91336127042CC6899B2C15668a1Ab8BA"
+        "eth:0x7447b25b91336127042CC6899B2C15668a1Ab8BA"
      values.weth:
-        "0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "eth:0xBb70D595147A141e268532BFEF61A8c25054d26D"
      implementationNames.0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA:
-        "FaultDisputeGame"
      implementationNames.eth:0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA:
+        "FaultDisputeGame"
    }
```

```diff
    EOA  (0xC55763132E9b76766D62e59728b3933F54C998C5) {
    +++ description: None
      address:
-        "0xC55763132E9b76766D62e59728b3933F54C998C5"
+        "eth:0xC55763132E9b76766D62e59728b3933F54C998C5"
    }
```

```diff
    contract Hashkey Multisig 2 (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      address:
-        "0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
+        "eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0x892Aa95AD0b733A72e2f3F5EB20d5314CBBbD180"
+        "eth:0x892Aa95AD0b733A72e2f3F5EB20d5314CBBbD180"
      values.$members.1:
-        "0x51a3d95b25d932026c435527ff2Bee2E12b796Cf"
+        "eth:0x51a3d95b25d932026c435527ff2Bee2E12b796Cf"
      values.$members.2:
-        "0xaF462439A057f32A0f2Ce0353cBC6E0515c40dE3"
+        "eth:0xaF462439A057f32A0f2Ce0353cBC6E0515c40dE3"
      values.$members.3:
-        "0xd1E15028fe575AD2D8F6d7bd1CB22589dFA68fbe"
+        "eth:0xd1E15028fe575AD2D8F6d7bd1CB22589dFA68fbe"
      values.$members.4:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      implementationNames.0xC7fCbE26c1Db751d63869F72F782a56710f6be5A:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    EOA  (0xCc467FdB41B5b5A4E23021CAd69ED27550a41694) {
    +++ description: None
      address:
-        "0xCc467FdB41B5b5A4E23021CAd69ED27550a41694"
+        "eth:0xCc467FdB41B5b5A4E23021CAd69ED27550a41694"
    }
```

```diff
    EOA  (0xd1E15028fe575AD2D8F6d7bd1CB22589dFA68fbe) {
    +++ description: None
      address:
-        "0xd1E15028fe575AD2D8F6d7bd1CB22589dFA68fbe"
+        "eth:0xd1E15028fe575AD2D8F6d7bd1CB22589dFA68fbe"
    }
```

```diff
    contract L1ERC721Bridge (0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0xcD8f943e7d506cD92dE582Ac5065dE718E568580"
+        "eth:0xcD8f943e7d506cD92dE582Ac5065dE718E568580"
      values.$pastUpgrades.0.2.0:
-        "0xcD8f943e7d506cD92dE582Ac5065dE718E568580"
+        "eth:0xcD8f943e7d506cD92dE582Ac5065dE718E568580"
      values.messenger:
-        "0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      values.MESSENGER:
-        "0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      implementationNames.0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04:
-        "Proxy"
      implementationNames.0xcD8f943e7d506cD92dE582Ac5065dE718E568580:
-        "L1ERC721Bridge"
      implementationNames.eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04:
+        "Proxy"
      implementationNames.eth:0xcD8f943e7d506cD92dE582Ac5065dE718E568580:
+        "L1ERC721Bridge"
    }
```

```diff
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      address:
-        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
+        "eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
      values.$pastUpgrades.0.2.0:
-        "0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
+        "eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8"
      values.config:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      values.owner:
-        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "eth:0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
      implementationNames.0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe:
-        "Proxy"
      implementationNames.0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8:
-        "DelayedWETH"
      implementationNames.eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe:
+        "Proxy"
      implementationNames.eth:0xB8566D805b8DD2E2EC41542A2dc4Af96855f75d8:
+        "DelayedWETH"
    }
```

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      address:
-        "0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
+        "eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0x18A7868ECe35A45aC9138108E5b6e021aD1038d1"
+        "eth:0x18A7868ECe35A45aC9138108E5b6e021aD1038d1"
      values.$pastUpgrades.0.2.0:
-        "0x18A7868ECe35A45aC9138108E5b6e021aD1038d1"
+        "eth:0x18A7868ECe35A45aC9138108E5b6e021aD1038d1"
      values.disputeGameFactory:
-        "0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      values.guardian:
-        "0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
+        "eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      values.systemConfig:
-        "0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      implementationNames.0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3:
-        "Proxy"
      implementationNames.0x18A7868ECe35A45aC9138108E5b6e021aD1038d1:
-        "OptimismPortal2"
      implementationNames.eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3:
+        "Proxy"
      implementationNames.eth:0x18A7868ECe35A45aC9138108E5b6e021aD1038d1:
+        "OptimismPortal2"
    }
```

```diff
    EOA  (0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f) {
    +++ description: None
      address:
-        "0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
+        "eth:0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
    }
```

```diff
    EOA  (0xfC8013c385d625f03B32d7b140593603CE9A870E) {
    +++ description: None
      address:
-        "0xfC8013c385d625f03B32d7b140593603CE9A870E"
+        "eth:0xfC8013c385d625f03B32d7b140593603CE9A870E"
    }
```

```diff
    EOA  (0xFCF35CeE40325db21c3dc5b45849251E78Be47eb) {
    +++ description: None
      address:
-        "0xFCF35CeE40325db21c3dc5b45849251E78Be47eb"
+        "eth:0xFCF35CeE40325db21c3dc5b45849251E78Be47eb"
    }
```

```diff
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      values.$admin:
-        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      values.$implementation:
-        "0x1d31a15050DBE75c6c060D6da696332a5CB943e1"
+        "eth:0x1d31a15050DBE75c6c060D6da696332a5CB943e1"
      values.$pastUpgrades.0.2.0:
-        "0x1d31a15050DBE75c6c060D6da696332a5CB943e1"
+        "eth:0x1d31a15050DBE75c6c060D6da696332a5CB943e1"
      values.guardian:
-        "0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
+        "eth:0xC7fCbE26c1Db751d63869F72F782a56710f6be5A"
      implementationNames.0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A:
-        "Proxy"
      implementationNames.0x1d31a15050DBE75c6c060D6da696332a5CB943e1:
-        "SuperchainConfig"
      implementationNames.eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A:
+        "Proxy"
      implementationNames.eth:0x1d31a15050DBE75c6c060D6da696332a5CB943e1:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0xfF57AA0CC7A727FF219673Cf329C05945685c0f2) {
    +++ description: None
      address:
-        "0xfF57AA0CC7A727FF219673Cf329C05945685c0f2"
+        "eth:0xfF57AA0CC7A727FF219673Cf329C05945685c0f2"
    }
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x0407af506d86bFA5e401099b2fC2355590638f19)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Hashkey Multisig 3 (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0x4deC2aA521108d78d983c0c12656c6CF8631F2ED)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract MIPS (0x7447b25b91336127042CC6899B2C15668a1Ab8BA)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x78075eA46A562c3201E61664645c0f0537a8DDd5)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xBb70D595147A141e268532BFEF61A8c25054d26D)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract Hashkey Multisig 2 (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

Generated with discovered.json: 0x4c9de3a6a10a10c4de8dd06bcf22149d4b0e1b0b

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22243976
- current block number: 22243976

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x0407af506d86bFA5e401099b2fC2355590638f19) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0xb0bd0053e50fe2b79c9a8a21d0a5796487c13bd7

# Diff at Fri, 04 Jul 2025 12:19:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22243976
- current block number: 22243976

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 3 (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
    }
```

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.0.from:
-        "ethereum:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
+        "eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
      receivedPermissions.1.from:
-        "ethereum:0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "eth:0xBb70D595147A141e268532BFEF61A8c25054d26D"
      receivedPermissions.2.from:
-        "ethereum:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.3.from:
-        "ethereum:0x0407af506d86bFA5e401099b2fC2355590638f19"
+        "eth:0x0407af506d86bFA5e401099b2fC2355590638f19"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.4.from:
-        "ethereum:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.5.from:
-        "ethereum:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
+        "eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.6.from:
-        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.7.from:
-        "ethereum:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
+        "eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.8.from:
-        "ethereum:0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.9.from:
-        "ethereum:0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "eth:0xBb70D595147A141e268532BFEF61A8c25054d26D"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.10.from:
-        "ethereum:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.11.from:
-        "ethereum:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      receivedPermissions.12.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.12.from:
-        "ethereum:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
+        "eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
      receivedPermissions.13.via.0.address:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
      receivedPermissions.13.from:
-        "ethereum:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
+        "eth:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
    }
```

```diff
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
+        "eth:0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x0407af506d86bFA5e401099b2fC2355590638f19"
+        "eth:0x0407af506d86bFA5e401099b2fC2355590638f19"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "eth:0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
+        "eth:0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
+        "eth:0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x899F07862D3A03F70E07b7f01183934b485d2e97"
+        "eth:0x899F07862D3A03F70E07b7f01183934b485d2e97"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "eth:0xBb70D595147A141e268532BFEF61A8c25054d26D"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "eth:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "eth:0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      directlyReceivedPermissions.10.from:
-        "ethereum:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
+        "eth:0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3"
      directlyReceivedPermissions.11.from:
-        "ethereum:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
    }
```

```diff
    EOA  (0xC55763132E9b76766D62e59728b3933F54C998C5) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
+        "eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
    }
```

```diff
    contract Hashkey Multisig 2 (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "eth:0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
    }
```

```diff
    EOA  (0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "eth:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
    }
```

```diff
    EOA  (0xFCF35CeE40325db21c3dc5b45849251E78Be47eb) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
+        "eth:0x78075eA46A562c3201E61664645c0f0537a8DDd5"
    }
```

Generated with discovered.json: 0xcb29b7b11d981c24ef6d68e6faae3338cba71ae7

# Diff at Mon, 16 Jun 2025 10:14:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22243976
- current block number: 22243976

## Description

Config: add permissioned opfp role tags.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      receivedPermissions.13:
+        {"permission":"upgrade","from":"ethereum:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04","role":"admin","via":[{"address":"ethereum:0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.12.from:
-        "ethereum:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      receivedPermissions.11.from:
-        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "ethereum:0x899F07862D3A03F70E07b7f01183934b485d2e97"
    }
```

```diff
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      directlyReceivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04","role":"admin"}
      directlyReceivedPermissions.10.from:
-        "ethereum:0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      directlyReceivedPermissions.9.from:
-        "ethereum:0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "ethereum:0x899F07862D3A03F70E07b7f01183934b485d2e97"
    }
```

```diff
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"
    }
```

```diff
    EOA  (0xC55763132E9b76766D62e59728b3933F54C998C5) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"propose","from":"ethereum:0x78075eA46A562c3201E61664645c0f0537a8DDd5","role":".proposer"}]
    }
```

```diff
    EOA  (0xFCF35CeE40325db21c3dc5b45849251E78Be47eb) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"challenge","from":"ethereum:0x78075eA46A562c3201E61664645c0f0537a8DDd5","role":".challenger"}]
    }
```

Generated with discovered.json: 0x018cc95ecfc26c1589f24bd8cab845cf00c14f07

# Diff at Fri, 30 May 2025 06:59:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22243976
- current block number: 22243976

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x16172b17a891a3ea469bbc4c62701d18431ce9ee

# Diff at Fri, 23 May 2025 09:40:57 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22243976
- current block number: 22243976

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 3 (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      receivedPermissions.12.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.12.from:
-        "0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
      receivedPermissions.12.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.12.role:
+        "admin"
      receivedPermissions.12.via:
+        [{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]
      receivedPermissions.11.from:
-        "0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "0x0407af506d86bFA5e401099b2fC2355590638f19"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.10.from:
-        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "0xBb70D595147A141e268532BFEF61A8c25054d26D"
      receivedPermissions.10.description:
-        "can pull funds from the contract in case of emergency."
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.10.via:
+        [{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]
      receivedPermissions.9.from:
-        "0x0407af506d86bFA5e401099b2fC2355590638f19"
+        "0x43F8DeFe3E9286D152E91BB16a248808E7247198"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.from:
-        "0xBb70D595147A141e268532BFEF61A8c25054d26D"
+        "0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.from:
-        "0x43F8DeFe3E9286D152E91BB16a248808E7247198"
+        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.from:
-        "0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50"
+        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A"
+        "0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
+        "0xBb70D595147A141e268532BFEF61A8c25054d26D"
      receivedPermissions.4.via:
-        [{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]
      receivedPermissions.4.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.4.role:
+        ".owner"
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x4deC2aA521108d78d983c0c12656c6CF8631F2ED"
+        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      receivedPermissions.3.via:
-        [{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]
      receivedPermissions.3.description:
+        "can pull funds from the contract in case of emergency."
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      directlyReceivedPermissions.10.role:
+        "admin"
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
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    contract Hashkey Multisig 2 (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    EOA  (0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

Generated with discovered.json: 0xff9e596b595c5ad1bf3593d048167abb96b1c7c3

# Diff at Thu, 08 May 2025 10:03:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22243976
- current block number: 22243976

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (0x78075eA46A562c3201E61664645c0f0537a8DDd5) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

```diff
    contract FaultDisputeGame (0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      usedTypes.0.arg.0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6:
+        "v1.6.0 (cannon64)"
    }
```

Generated with discovered.json: 0x78d825d4a7e7c3fe48acfddc610aa027c65dd766

# Diff at Tue, 29 Apr 2025 08:19:04 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22243976
- current block number: 22243976

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x0407af506d86bFA5e401099b2fC2355590638f19) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f","via":[]},{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract AnchorStateRegistry (0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","description":"set and change address mappings.","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract DelayedWETH (0xBb70D595147A141e268532BFEF61A8c25054d26D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions:
-        [{"permission":"interact","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","description":"can pull funds from the contract in case of emergency.","via":[]},{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

```diff
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0xC7fCbE26c1Db751d63869F72F782a56710f6be5A","via":[]},{"permission":"upgrade","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}]
    }
```

Generated with discovered.json: 0x34425974767d48b5d9d0ca5c8101dae12a89badf

# Diff at Fri, 11 Apr 2025 13:15:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b607477490db79d49274f7585039ac7263456118 block: 22243976
- current block number: 22243976

## Description

Config: global mapping updated for op stack prestates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22243976 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (0x78075eA46A562c3201E61664645c0f0537a8DDd5) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      usedTypes.0.arg.0x03ee2917da962ec266b091f4b62121dc9682bb0db534633707325339f99ee405:
+        "v1.5.1-rc.1 (cannon64)"
      usedTypes.0.arg.0x0354eee87a1775d96afee8977ef6d5d6bd3612b256170952a01bf1051610ee01:
+        "v1.5.1-rc.1"
      usedTypes.0.arg.0x039970872142f48b189d18dcbc03a3737338d098b0101713dc2d6710f9deb5ef:
+        "v1.5.0 (cannon64)"
      usedTypes.0.arg.0x039facea52b20c605c05efb0a33560a92de7074218998f75bcdf61e8989cb5d9:
+        "v1.5.0"
      usedTypes.0.arg.0x0336751a224445089ba5456c8028376a0faf2bafa81d35f43fab8730258cdf37:
+        "v1.4.0-unichain"
    }
```

```diff
    contract FaultDisputeGame (0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      usedTypes.0.arg.0x03ee2917da962ec266b091f4b62121dc9682bb0db534633707325339f99ee405:
+        "v1.5.1-rc.1 (cannon64)"
      usedTypes.0.arg.0x0354eee87a1775d96afee8977ef6d5d6bd3612b256170952a01bf1051610ee01:
+        "v1.5.1-rc.1"
      usedTypes.0.arg.0x039970872142f48b189d18dcbc03a3737338d098b0101713dc2d6710f9deb5ef:
+        "v1.5.0 (cannon64)"
      usedTypes.0.arg.0x039facea52b20c605c05efb0a33560a92de7074218998f75bcdf61e8989cb5d9:
+        "v1.5.0"
      usedTypes.0.arg.0x0336751a224445089ba5456c8028376a0faf2bafa81d35f43fab8730258cdf37:
+        "v1.4.0-unichain"
    }
```

Generated with discovered.json: 0xf2343d384ae34d4a9cbc8b06f91a393e234e552b

# Diff at Fri, 11 Apr 2025 06:42:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a946e9842245b891a11dfd66e5a103281bde27da block: 22081892
- current block number: 22243976

## Description

batcherHash changed, added nonTemplateTrackedTransactions.
Config: anchorGame ignored.

## Watched changes

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.gameImpls.4:
-        "0x3fEF4F3e99936E89A8bBdD9E08D83c471D5E152D"
+        "0x78075eA46A562c3201E61664645c0f0537a8DDd5"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (0x3fEF4F3e99936E89A8bBdD9E08D83c471D5E152D)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1.permission:
-        "sequence"
+        "upgrade"
      issuedPermissions.1.to:
-        "0x9391791f7CB74F8BFDA65edc0749efd964311b55"
+        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
      issuedPermissions.1.via.0:
+        {"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}
      issuedPermissions.0.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.0.to:
-        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
+        "0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
      issuedPermissions.0.via.0:
-        {"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}
      values.batcherHash:
-        "0x9391791f7CB74F8BFDA65edc0749efd964311b55"
+        "0xf09ebb62b5ba0cf402b77aBA61691cBCf005206f"
      values.unsafeBlockSigner:
-        "0xBc80De532cf87543aaD3267Cc8A4cAA2813130E7"
+        "0xCc467FdB41B5b5A4E23021CAd69ED27550a41694"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x78075eA46A562c3201E61664645c0f0537a8DDd5)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

Generated with discovered.json: 0x651dc10812ef91726304aa73dbe185bef077f2b4

# Diff at Fri, 04 Apr 2025 09:24:34 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@b3154c4385e52c9ffc0dab984c207390e5ccc13d block: 22081892
- current block number: 22081892

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22081892 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      receivedPermissions.12:
+        {"permission":"interact","from":"0xBb70D595147A141e268532BFEF61A8c25054d26D","description":"can pull funds from the contract in case of emergency."}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04","via":[{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]}
      receivedPermissions.10.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.10.from:
-        "0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04"
+        "0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe"
      receivedPermissions.10.via:
-        [{"address":"0x7986eD289935A0F47FC434C00cDE309fE2c51f1C"}]
      receivedPermissions.10.description:
+        "can pull funds from the contract in case of emergency."
    }
```

```diff
    contract DelayedWETH (0xBb70D595147A141e268532BFEF61A8c25054d26D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.1:
+        {"permission":"interact","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","description":"can pull funds from the contract in case of emergency.","via":[]}
    }
```

```diff
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      issuedPermissions.1:
+        {"permission":"interact","to":"0x441F31C4cdf772558D4EA31f3114de59aE145E7c","description":"can pull funds from the contract in case of emergency.","via":[]}
    }
```

Generated with discovered.json: 0x2fe2a9a67c32b28da60823e8ff511363f2150789

# Diff at Thu, 27 Mar 2025 11:14:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 22081892
- current block number: 22081892

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22081892 (main branch discovery), not current.

```diff
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x0e3c8f012c252da8bdcfd0b243c6ad87c7919070

# Diff at Wed, 19 Mar 2025 15:45:13 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4609d8355d7594946b66bef47876090fce6b0842 block: 21680579
- current block number: 22081892

## Description

Ignore.

## Watched changes

```diff
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.owner:
-        "0xa31d8CDDf0D931Dfda2C9D03E35bd8b5d3A6aEC9"
+        "0x441F31C4cdf772558D4EA31f3114de59aE145E7c"
    }
```

Generated with discovered.json: 0xd6c97df3b74fc191d918c81da667c8887e79245a

# Diff at Tue, 18 Mar 2025 08:12:53 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21680579
- current block number: 21680579

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract Hashkey Multisig 3 (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      name:
-        "HashkeyOpsMultisig"
+        "Hashkey Multisig 3"
    }
```

```diff
    contract Hashkey Multisig 1 (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      name:
-        "HashkeyUpgradeMultisig"
+        "Hashkey Multisig 1"
    }
```

```diff
    contract Hashkey Multisig 2 (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      name:
-        "HashkeyGuardianMultisig"
+        "Hashkey Multisig 2"
    }
```

Generated with discovered.json: 0x7ac57517f8403e7b8c906f7b419ec3e32048218f

# Diff at Tue, 04 Mar 2025 11:25:46 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21680579
- current block number: 21680579

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0xa30878174564cbe6a36fa928de6d7a82a230dd4e

# Diff at Tue, 04 Mar 2025 10:39:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21680579
- current block number: 21680579

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x0407af506d86bFA5e401099b2fC2355590638f19) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        21414643
    }
```

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sinceBlock:
+        21414645
    }
```

```diff
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        21414641
    }
```

```diff
    contract HashkeyOpsMultisig (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      sinceBlock:
+        21377718
    }
```

```diff
    contract PermissionedDisputeGame (0x3fEF4F3e99936E89A8bBdD9E08D83c471D5E152D) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sinceBlock:
+        21414684
    }
```

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        21414640
    }
```

```diff
    contract HashkeyUpgradeMultisig (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      sinceBlock:
+        21414630
    }
```

```diff
    contract AnchorStateRegistry (0x4deC2aA521108d78d983c0c12656c6CF8631F2ED) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
      sinceBlock:
+        21414649
    }
```

```diff
    contract PreimageOracle (0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sinceBlock:
+        21414662
    }
```

```diff
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        21414630
    }
```

```diff
    contract MIPS (0x7447b25b91336127042CC6899B2C15668a1Ab8BA) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sinceBlock:
+        21414663
    }
```

```diff
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      sinceBlock:
+        21414630
    }
```

```diff
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        21414642
    }
```

```diff
    contract DelayedWETH (0xBb70D595147A141e268532BFEF61A8c25054d26D) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sinceBlock:
+        21414647
    }
```

```diff
    contract FaultDisputeGame (0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA) {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      sinceBlock:
+        21414682
    }
```

```diff
    contract HashkeyGuardianMultisig (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A) {
    +++ description: None
      sinceBlock:
+        21377739
    }
```

```diff
    contract L1ERC721Bridge (0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        21414644
    }
```

```diff
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sinceBlock:
+        21414648
    }
```

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sinceBlock:
+        21414639
    }
```

```diff
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        21414631
    }
```

Generated with discovered.json: 0x5e044da9333a3ba156ee3ca0563ffa62a6b64bf4

# Diff at Thu, 27 Feb 2025 12:01:44 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21680579
- current block number: 21680579

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      displayName:
-        "OptimismPortal"
    }
```

Generated with discovered.json: 0x0448fe6d0fb2b41934c5c7e4228520cf11166d23

# Diff at Wed, 26 Feb 2025 10:32:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21680579
- current block number: 21680579

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1ERC721Bridge (0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

Generated with discovered.json: 0xa8c9d4f6ed2ffd3264f3870473c5ceffd77edb6b

# Diff at Fri, 21 Feb 2025 08:59:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21680579
- current block number: 21680579

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0x06541c5713224e8b06ea82aab98c41ea7965f092

# Diff at Mon, 10 Feb 2025 19:04:01 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21680579
- current block number: 21680579

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x4d1332455915e582e5fae4777f33f92bd21a2f4c

# Diff at Tue, 04 Feb 2025 12:31:32 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21680579
- current block number: 21680579

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21680579 (main branch discovery), not current.

```diff
    contract HashkeyOpsMultisig (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract HashkeyUpgradeMultisig (0x441F31C4cdf772558D4EA31f3114de59aE145E7c) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x5eef6ac4cba7feb138f1fd5f8fb8510bd37a0087

# Diff at Wed, 22 Jan 2025 14:18:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21680579

## Description

Initial discovery. Uses OptiPortal2 (post OPFP) and system contract beta versions to allow for custom gasTokens. No other significant changes to the current Optimism contracts.

Respected Game type is permissioned, no SecurityCouncil, no Superchain gov.

## Initial discovery

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x0407af506d86bFA5e401099b2fC2355590638f19)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x04Ec030f362CE5A0b5Fe2d4B4219f287C2EBDE50)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x2171E6d3B7964fA9654Ce41dA8a8fFAff2Cc70be)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract HashkeyOpsMultisig (0x29Fbda675Fa5a07B621C2C1a6E3F874C14F612F3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x3fEF4F3e99936E89A8bBdD9E08D83c471D5E152D)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x43F8DeFe3E9286D152E91BB16a248808E7247198)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract HashkeyUpgradeMultisig (0x441F31C4cdf772558D4EA31f3114de59aE145E7c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0x4deC2aA521108d78d983c0c12656c6CF8631F2ED)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x5B9bEf4d8C36FB013c70d0A6F455807c6BD5270b)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract AddressManager (0x679A65aD62972Ea3561F40A12e93CcA6f79F35E6)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract MIPS (0x7447b25b91336127042CC6899B2C15668a1Ab8BA)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x7986eD289935A0F47FC434C00cDE309fE2c51f1C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x899F07862D3A03F70E07b7f01183934b485d2e97)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xBb70D595147A141e268532BFEF61A8c25054d26D)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract FaultDisputeGame (0xC3E7f3606aeAC543bD268a637c6847E92d69B8aA)
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract HashkeyGuardianMultisig (0xC7fCbE26c1Db751d63869F72F782a56710f6be5A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xd4C83D93c6fAE3E0804B785F9Cf465BE95449D04)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0xd9c31D15f2c649e525C2574bC025b3CAafAaf6fe)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (0xe7Aa79B59CAc06F9706D896a047fEb9d3BDA8bD3)
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xfd1255b6c09D939E7F3896A16C32CDBCD6F8B40A)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

