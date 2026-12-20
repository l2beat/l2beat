Generated with discovered.json: 0x41876fa625de724f9303a4e5ecc27aff3d7f8bf3

# Diff at Mon, 14 Dec 2026 17:53:21 GMT:

- id: 319facc9
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1787834409
- current timestamp: 1787834409

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract DelayedWETH (eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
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
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0"]
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x3811f5470e05f4e2b0293c23d1adef59649e930e

# Diff at Fri, 16 Oct 2026 09:37:51 GMT:

- id: 263c67b3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1787834409
- current timestamp: 1787834409

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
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
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xcf7ffc0291220ba922a22dd3191859bc32eda193

# Diff at Sun, 04 Oct 2026 05:55:37 GMT:

- id: bacb6b8e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1787834409
- current timestamp: 1787834409

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.game5Proposer:
-        {"severity":"HIGH"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.blacklistedGames.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x78e547372322da586bcd79ff63c0faa4f5aa2c17

# Diff at Wed, 30 Sep 2026 22:47:40 GMT:

- id: 88918d7e
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@65e15aefbf807aa6fcdc89f1109068adc7f4c0e7 block: 1787834409
- current timestamp: 1787834409

## Description

Config-only rerun on the same block number. The DisputeGameFactory template now reads the Upgrade 20 super dispute game types, 9 and 5, together with their init bonds and clone arguments; both types are unset on this chain. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.game5:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game5AnchorStateRegistry:
+        "UNRESOLVED"
      values.game5Args:
+        "0x"
+++ severity: HIGH
      values.game5Proposer:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game9AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9AnchorStateRegistry:
+        "UNRESOLVED"
      values.game9Args:
+        "0x"
+++ severity: HIGH
      values.game9Vm:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game9Weth:
+        "UNRESOLVED"
      values.initBondGame5:
+        0
      values.initBondGame9:
+        0
      fieldMeta.game9:
+        {"severity":"HIGH"}
      fieldMeta.game5:
+        {"severity":"HIGH"}
      fieldMeta.game9AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game9Vm:
+        {"severity":"HIGH"}
      fieldMeta.game9AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game9Weth:
+        {"severity":"HIGH"}
      fieldMeta.game5AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game5Proposer:
+        {"severity":"HIGH"}
      usedTypes.6:
+        {"typeCaster":"SliceAddress","arg":{"offset":0}}
      usedTypes.7:
+        {"typeCaster":"SliceAddress","arg":{"offset":20}}
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0x2c2010890f1c582e725d62d2f664e33d2612dfb9

# Diff at Tue, 29 Sep 2026 17:45:40 GMT:

- id: 2cfd3f8c
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1787834409
- current timestamp: 1787834409

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0x46170ae53a83db4efe7f3cd21b8f3de6e2218eaa

# Diff at Wed, 23 Sep 2026 05:49:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787834409
- current timestamp: 1787834409

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
-        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
-        {"severity":"HIGH"}
    }
```

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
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

```diff
    contract DelayedWETH (eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) [opstack/L1CrossDomainMessenger] {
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
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.10.role:
-        ".$admin"
+        "admin"
      receivedPermissions.10.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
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
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
+++ severity: HIGH
      values.absolutePrestateFromDGF:
+        "0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6"
+++ severity: HIGH
      values.anchorStateRegistryFromDGF:
+        "eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639"
+++ severity: HIGH
      values.chainIdFromDGF:
+        5330
+++ severity: HIGH
      values.game8AbsolutePrestate:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8AnchorStateRegistry:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8ChainId:
+        "UNRESOLVED"
+++ severity: HIGH
      values.game8Weth:
+        "UNRESOLVED"
+++ severity: HIGH
      values.vmFromDGF:
+        "eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA"
      fieldMeta.gameImpls:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
      fieldMeta.game8Args:
-        {"severity":"HIGH"}
      fieldMeta.absolutePrestateFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.vmFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.game8AbsolutePrestate:
+        {"severity":"HIGH"}
      fieldMeta.game8AnchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.game8Weth:
+        {"severity":"HIGH"}
      fieldMeta.game8ChainId:
+        {"severity":"HIGH"}
      fieldMeta.anchorStateRegistryFromDGF:
+        {"severity":"HIGH"}
      fieldMeta.chainIdFromDGF:
+        {"severity":"HIGH"}
      usedTypes.0:
+        {"typeCaster":"SliceBytes32","arg":{"offset":0}}
      usedTypes.1:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
      usedTypes.3:
+        {"typeCaster":"SliceAddress","arg":{"offset":52}}
      usedTypes.4:
+        {"typeCaster":"SliceAddress","arg":{"offset":72}}
      usedTypes.5:
+        {"typeCaster":"SliceUint256","arg":{"offset":92}}
      usedTypes.3:
-        {"typeCaster":"SliceAddress","arg":{"offset":72}}
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
+++ severity: HIGH
      values.blacklistedGames:
+        []
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.blacklistedGames:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.7.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.7.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1E1d73536A081Ef2F355d29794547a9770Aeb1E0) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0xaCc005DCd857B401e4732E6F7837135A22825cfA) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

Generated with discovered.json: 0xcedc49d21a6e5c858e55d6fa92a69784beb9ca5d

# Diff at Mon, 21 Sep 2026 11:24:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787834409
- current timestamp: 1787834409

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiry:
+        {"severity":"HIGH"}
      fieldMeta.pauseExpiryFmt:
+        {"severity":"HIGH"}
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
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

```diff
    contract DelayedWETH (eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607) [opstack/DelayedWETH] {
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
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) [opstack/L1CrossDomainMessenger] {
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
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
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
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.gameImpls:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x15ae1de0d9d506bd374c25fa49e449a3fc8f2a12

# Diff at Fri, 18 Sep 2026 10:24:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1787834409
- current timestamp: 1787834409

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787834409 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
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
    contract DelayedWETH (eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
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
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
      fieldMeta.game8Args:
+        {"severity":"HIGH"}
      fieldMeta.game8Vm:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xab26fcdf8778d3722c5290767fdd6067ac3a941b

# Diff at Thu, 27 Aug 2026 12:41:23 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@07685e2b690dd5d880203f3696ff2e1bc300a13d block: 1786722168
- current timestamp: 1787834409

## Description

Conduit Multisig 1: member added; threshold 4/10 → 4/11.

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

Generated with discovered.json: 0x352e02c39ee9f29ed950865f8d3331b99d6ecc41

# Diff at Fri, 14 Aug 2026 15:44:03 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8be200f5fe2231607b3283aa3e1ba9da3c89bcd5 block: 1785878940
- current timestamp: 1786722168

## Description

Upgrade 19b "Karst" (op-contracts/v7.0.0): core L1 contracts upgraded to their v7 implementations (OptimismPortal2, SystemConfig, DisputeGameFactory, AnchorStateRegistry, bridges, etc.), executed via a Conduit-deployed OPContractsManagerV2 (v7.1.17). The chain remains on permissioned fault proofs (respected game type 1); it did not move to CANNON_KONA.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
+        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
      values.$implementation:
-        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
+        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
      values.$pastUpgrades.8:
+        ["2026-08-13T13:32:47.000Z","0x2c62c31e4108c24123b9f5b3c26a87e5ec6b4fc3b85163c7257edb523316f9db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-08-13T13:32:47.000Z","0x2c62c31e4108c24123b9f5b3c26a87e5ec6b4fc3b85163c7257edb523316f9db",["eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"]]
      values.$upgradeCount:
-        8
+        10
      values.version:
-        "2.4.0"
+        "2.4.2"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
-        "SuperchainConfig"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
+        "SuperchainConfig"
    }
```

```diff
-   Status: DELETED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle]
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
+        "0xe1df4caf26d9a0735bd53eeb020546840bd2f2fd4d0d9e2519f873306b5e19b1"
      values.$implementation:
-        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
+        "eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"
      values.$pastUpgrades.7:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x97cEbbf8959e2A5476fbe9B98A21806Ec234609B"]]
      values.$pastUpgrades.8:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2"]]
      values.$upgradeCount:
-        7
+        10
      values.version:
-        "5.1.1"
+        "5.6.1"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
-        "OptimismPortal2"
      implementationNames.eth:0xe89F13c5ee4033B2D3cD76C9d6958eFBfe26D3C2:
+        "OptimismPortal2"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
+        "0x694050f95b40e6d92ee91ca0f60acb9c4a74d1b0325c33fd4bd7445fde90e806"
      values.$implementation:
-        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
+        "eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"
      values.$pastUpgrades.7:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$pastUpgrades.8:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0"]]
      values.$upgradeCount:
-        7
+        10
      values.version:
-        "2.11.0"
+        "2.11.1"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x59D497530b00062f40950ba8EaB88868bf7F86f0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
+        "0x11b0ed6f15cabf613492a8d54c55304a17cf60f4fd94a655d7e720d4556906d0"
      values.$implementation:
-        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
+        "eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"
      values.$pastUpgrades.4:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$pastUpgrades.5:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.6:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12"]]
      values.$upgradeCount:
-        4
+        7
      values.version:
-        "1.10.2"
+        "1.11.0"
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xaAbEA75Da509fA518Fd8a91Eae4BE5813B829b12:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
    }
```

```diff
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
+        "0x3d8e7cdbbdbf274bba0a11a060b01d5a50e3a478683af9ec079874d1758576d6"
      values.$implementation:
-        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
+        "eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"
      values.$pastUpgrades.8:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0xd392c27B84b1cA776528F2704BC67B82a62132d2"]]
      values.$pastUpgrades.9:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.10:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x42Ad0173051225Ac784100e9acD43349707F4db9"]]
      values.$upgradeCount:
-        8
+        11
      values.batchInbox:
-        "eth:0x8612014a343089F1ddBACfD42baf4Afbf9133593"
+        "eth:0x009021c33ed85D5576e0AEAF4CaD5e41322f82a4"
      values.getAddresses.delayedWETH:
+        "eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607"
      values.getAddresses.opcm:
+        "eth:0xbfb9219d933ec96Ac99C4f3D7231eFE43757811F"
      values.version:
-        "3.11.0"
+        "3.14.2"
      values.DELAYED_WETH_SLOT:
+        "0x51547f31a231e1007dca33017faa3da20d959b95087c588a7768bfb922fd58ff"
      values.delayedWETH:
+        "eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607"
      values.isCustomGasToken:
+        false
      values.lastUsedOPCM:
+        "eth:0xbfb9219d933ec96Ac99C4f3D7231eFE43757811F"
      values.lastUsedOPCMVersion:
+        "7.1.17"
      values.OPCM_SLOT:
+        "0x99f45962df4bc30de8d4c3c6d1ffc0f100edce16e80c7a5768b6d55ca463ff42"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
-        "SystemConfig"
      implementationNames.eth:0x42Ad0173051225Ac784100e9acD43349707F4db9:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS]
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory_v2] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation.
      template:
-        "opstack/DisputeGameFactory"
+        "opstack/DisputeGameFactory_v2"
      sourceHashes.1:
-        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
+        "0x8912e655e26f51d4384fc950df847ae65bccf1f5ec5458642402f385c3dadf78"
      description:
-        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them."
+        "The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them. This variant exposes per-type reads only; the legacy array views (gameImpls[], initBonds[]) were removed in the new implementation."
      values.$implementation:
-        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
+        "eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"
      values.$pastUpgrades.4:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0xc040F392E52Cb6970CA8E110c280fE24E07C5e2c"]]
      values.$pastUpgrades.5:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.6:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b"]]
      values.$upgradeCount:
-        4
+        7
      values.challengerFromDGF:
-        "UNRESOLVED"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.game2000:
-        "eth:0x0000000000000000000000000000000000000000"
      values.gameImpls:
-        ["eth:0x0000000000000000000000000000000000000000","eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000"]
      values.initBonds:
-        [0,0,0,0,0]
      values.permissionedGameArgs:
-        "0x"
+        "0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6acc005dcd857b401e4732e6f7837135a22825cfae412dff37688441b0b3cec2c081abc483d87c63932f1a0d76d222edcf856968ac7d6fb7ba568560700000000000000000000000000000000000000000000000000000000000014d2b2354bdf5925d03ca06b03a7bd7386bd685ce8144a4962275df8c60a80d3a25faec5aa7de116a746"
      values.proposerFromDGF:
-        "UNRESOLVED"
+        "eth:0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
      values.version:
-        "1.3.0"
+        "1.6.1"
      values.wethFromDGF:
-        "UNRESOLVED"
+        "eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607"
+++ severity: HIGH
      values.game0:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game1:
+        "eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e"
+++ severity: HIGH
      values.game621:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game8:
+        "eth:0x0000000000000000000000000000000000000000"
      values.game8Args:
+        "0x"
      values.game8Vm:
+        "UNRESOLVED"
      values.initBondGame0:
+        0
      values.initBondGame1:
+        0
      values.initBondGame621:
+        0
      values.initBondGame8:
+        0
      fieldMeta.gameImpls:
-        {"severity":"HIGH"}
      fieldMeta.game2000:
-        {"severity":"HIGH"}
      fieldMeta.game621:
+        {"severity":"HIGH"}
      fieldMeta.game0:
+        {"severity":"HIGH"}
      fieldMeta.game1:
+        {"severity":"HIGH"}
      fieldMeta.game8:
+        {"severity":"HIGH"}
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
-        "DisputeGameFactory"
      implementationNames.eth:0x72B971717E088B59F26d4236BE222ADB6ACD393b:
+        "DisputeGameFactory"
      usedTypes.0:
+        {"typeCaster":"SliceAddress","arg":{"offset":32}}
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
+        "0x6469155800e1489607c8fa062550a362dfa8978885df4714ca4653e5f3d25b0c"
      values.$implementation:
-        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
+        "eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891"
      values.version:
-        "2.8.0"
+        "2.8.2"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
-        "L1StandardBridge"
      implementationNames.eth:0xB37a11AadF167B2F0b8dD85372De4bC66CD4A891:
+        "L1StandardBridge"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
+        "0xc5ed62b03fb7c1340609ace7ebb0c5bf8d43b1814b1ab4f10863bfa21d13b90b"
      values.$implementation:
-        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
+        "eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"
      values.$pastUpgrades.7:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$pastUpgrades.8:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.9:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e"]]
      values.$upgradeCount:
-        7
+        10
      values.version:
-        "2.9.0"
+        "2.9.1"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
-        "L1ERC721Bridge"
      implementationNames.eth:0x9F164f1d02A81e06D639E55F65a87f0070E3Cb2e:
+        "L1ERC721Bridge"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post20] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation.
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post20"
      sourceHashes.1:
-        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
+        "0x10f64124093daab87c84d97148854054f9622bf86e09e98d496f123be3368122"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. This variant stores respectedGameType, retirementTimestamp, and disputeGameFinalityDelaySeconds locally and drops the legacy *FromGame fields, since the AggregateVerifier model does not expose vm()/weth()/absolutePrestate() on its game implementation."
      values.$implementation:
-        "eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E"
+        "eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"
      values.$pastUpgrades.1:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x36398155Cd17cfe804F69b233eDDA800DD4D5aA5"]]
      values.$pastUpgrades.2:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.3:
+        ["2026-08-13T14:55:47.000Z","0x053c14d73b128b7af81b15ee74ed3cc03348f31b43d0a0450aeceb0ea38394db",["eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281"]]
      values.$upgradeCount:
-        1
+        4
      values.absolutePrestateFromGame:
-        "0x03682932cec7ce0a3874b19675a6bbc923054a7b321efc7d3835187b172494b6"
      values.challengePeriodFromOracle:
-        86400
      values.oracleFromVm:
-        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      values.version:
-        "3.5.0"
+        "3.9.0"
      values.vmFromGame:
-        "eth:0x6463dEE3828677F6270d83d45408044fc5eDB908"
      values.wethFromGame:
-        "eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331"
      values.getStartingAnchorRoot:
+        {"root":"0xdead000000000000000000000000000000000000000000000000000000000000","l2SequenceNumber":0}
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
      implementationNames.eth:0xeb69cC681E8D4a557b30DFFBAd85aFfD47a2CF2E:
-        "AnchorStateRegistry"
      implementationNames.eth:0x8F40Cc98D694AB986F026C5383A181FCc9B6B281:
+        "AnchorStateRegistry"
      usedTypes.0.arg.621:
+        "AggregateVerifier"
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607","role":"admin"}
      directlyReceivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331","role":"admin"}
    }
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x32F1a0d76d222eDcF856968AC7d6fB7Ba5685607) [opstack/DelayedWETH]
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xe1dFFCBE4e22B813F26d2106D943C102e7cAb87e) [opstack/PermissionedDisputeGame]
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 1189 +-----
 .../DelayedWETH/DelayedWETH.sol                    |   54 +-
 .../DisputeGameFactory/DisputeGameFactory.sol      |   92 +-
 .../L1CrossDomainMessenger.sol                     | 1619 +++-----
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  208 +-
 .../L1StandardBridge/L1StandardBridge.sol          |  212 +-
 .../.flat@1785878940/MIPS.sol => /dev/null         | 3274 ---------------
 .../OptimismMintableERC20Factory.sol               |  341 +-
 .../OptimismPortal2/OptimismPortal2.sol            | 1522 ++-----
 .../PermissionedDisputeGame.sol                    | 4372 ++++++++++----------
 .../PreimageOracle.sol => /dev/null                | 1463 -------
 .../SuperchainConfig/SuperchainConfig.sol          |   34 +-
 .../SystemConfig/SystemConfig.sol                  | 1615 ++------
 13 files changed, 4446 insertions(+), 11549 deletions(-)
```

Generated with discovered.json: 0x0353e604f3f8444d81c5f0c31aa40d402fffa94b

# Diff at Tue, 04 Aug 2026 21:30:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@44e2212a46e585fd2ddb21d6755695cf74e1f876 block: 1784563079
- current timestamp: 1785878940

## Description

Shared SuperchainConfig implementation rolled back v2.4.2 → v2.4.0. The two versions differ only in comments, unused internal constants, and the version string; no change to logic or storage.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
+        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
      values.$implementation:
-        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
+        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
      values.$pastUpgrades.5:
+        ["2026-08-04T13:59:35.000Z","0xfb6124f237aaaccedd1f8d1298ae5f3b19871f7af18bd4c791a818487cc199de",["eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"]]
      values.$pastUpgrades.6:
+        ["2026-08-04T14:11:35.000Z","0xf7dd2207111f0f269b7cdfa8a7fa703b664585513bc113e0d2c8bc7ce9eb355f",["eth:0xCe28685EB204186b557133766eCA00334EB441E4"]]
      values.$pastUpgrades.7:
+        ["2026-08-04T14:16:11.000Z","0xeb6b35d861c5b232c47bc0e604f0834975876f80181776e46cb486f7a398cf03",["eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"]]
      values.$upgradeCount:
-        5
+        8
      values.version:
-        "2.4.2"
+        "2.4.0"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
-        "SuperchainConfig"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++------------------
 1 file changed, 6 insertions(+), 28 deletions(-)
```

Generated with discovered.json: 0x18961a5ee6f27b9287a16b4e7a0ca91451afdac5

# Diff at Mon, 20 Jul 2026 15:59:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ab4290b6bc5b6a34b8b091245cd07a7a94441102 block: 1781176892
- current timestamp: 1784563079

## Description

Shared Conduit SuperchainConfig upgraded 2.4.0 → 2.4.2 ([diff](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550)). No behavioral change — just an import-path move, a stale pause-state warning removed, and the version tick, as with the main-Superchain upgrade on 2026-06-25.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
+        "0x2cd597b7305a446a1df355e6909cbd75fe38aa045faf4876a8e5496eebc1734f"
      values.$implementation:
-        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
+        "eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"
      values.$pastUpgrades.3:
+        ["2026-07-17T11:30:11.000Z","0x1f1d4768cc0d3f218a3f5aea7b6ceed0ae663498958e8194f208e88522c6404b",["eth:0x2476c911E6D4D9411E677D8Faf15a64ac1fDEEe8"]]
      values.$pastUpgrades.4:
+        ["2026-07-17T11:30:11.000Z","0x1f1d4768cc0d3f218a3f5aea7b6ceed0ae663498958e8194f208e88522c6404b",["eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550"]]
      values.$upgradeCount:
-        3
+        5
      values.version:
-        "2.4.0"
+        "2.4.2"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
-        "SuperchainConfig"
      implementationNames.eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550:
+        "SuperchainConfig"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++++++++++++++++----
 1 file changed, 28 insertions(+), 6 deletions(-)
```

Generated with discovered.json: 0x16f63cd5b97614cfa2748b96fb7e02957775e793

# Diff at Tue, 30 Jun 2026 20:24:46 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1781176892
- current timestamp: 1781176892

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781176892 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0xf0b03e90932e45f064ab022a99d448900acc6838

# Diff at Thu, 11 Jun 2026 11:22:48 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@91b2eba1ff9c1c8341d0eaf6594dac4179405ef6 block: 1780397649
- current timestamp: 1781176892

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

Generated with discovered.json: 0x191ba70d324cce949ef3201f0dc6d95f9ecfb916

# Diff at Tue, 09 Jun 2026 12:43:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780397649
- current timestamp: 1780397649

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780397649 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0xa9B074B27DE97f492F8F07fD7C213400E4ca5391) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x4ae277794e905bbbb6e51d12d1c6d2ce40935734

# Diff at Thu, 04 Jun 2026 17:45:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1777994288
- current timestamp: 1780397649

## Description

Conduit Multisig 1 rotated one signer (operator key `0x3840…fd5f` → `0xcdC9…4853`); same rotation propagated across Conduit Multisigs 1/2/3 on eth/arb1/base.

New game name (aggregateVerifier) added to portal.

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

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994288 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0x02fd78697d6faa81be9c200d996aebbf0b05c8d4

# Diff at Fri, 08 May 2026 07:52:26 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777994288
- current timestamp: 1777994288

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777994288 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) [opstack/SuperchainConfigFake_expiry] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      sourceHashes.1:
-        "0x53a6b3db7f270298025bbfef7f6c77b420a9808341212fa9cf54a5e157a18567"
+        "0x5fb525d1572fb90d060d122143b915059cbff39e0298b345857fd4267d7f6b28"
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xd9838f1f137bd5397f583f33c414ec9c0fc3dc69401213fae0f09c36d4ac8e47"
+        "0x16701fcaa0e04e5481701a81736e7c8ee2c8aa32da272bf74e0589e6a90c3615"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
+        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x284eddae8c2726c3558d3ce1656fcd222947612b13d4d440519d6a82fc68acec"
+        "0x23375b62bc80656613e6e37217856dbef4aa805d14edc5827ca5e26e87cf4af4"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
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
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
+        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xff203abbbb6edba7fff3caefb2752c4e7b786992b19c4f0f8ab568bc0a5fbf04"
+        "0x4a578c18a0b50fb7778c6a6b805dcb18427478d4002c8f7f28c2146dcfbf3a33"
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
+        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
+        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract DelayedWETH (eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

Generated with discovered.json: 0xb1d2f6b994753278669329580581743f94ef61c0

# Diff at Tue, 05 May 2026 15:19:12 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@c30884758a8f4ef4178d2eb572fb25911670bcff block: 1769513788
- current timestamp: 1777994288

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
discovery. Values are for block 1769513788 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      deployerAddress:
-        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
-        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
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
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
-        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
-        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) {
    +++ description: None
      deployerAddress:
-        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract DelayedWETH (eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
-        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
-        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      deployerAddress:
-        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

Generated with discovered.json: 0xa9717d250b3129b4b684bfb27cbe4a7959594ef8

# Diff at Tue, 05 May 2026 10:23:11 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1769513788
- current timestamp: 1769513788

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769513788 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract AddressManager (eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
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
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) {
    +++ description: None
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

```diff
    contract DelayedWETH (eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      deployerAddress:
+        "eth:0x9641d494bDD5aCfAc56aF2C9834E4D60Cc33324a"
    }
```

Generated with discovered.json: 0x41768a31923fec775a99eed7993b78935cadfb8c

# Diff at Fri, 13 Feb 2026 11:33:23 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1769513788
- current timestamp: 1769513788

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769513788 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.permissionedGameArgs:
+        "0x"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x31dd04a5ce7d78493edf7675948a5fd9fe90c711

# Diff at Tue, 27 Jan 2026 11:38:00 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@01c924f177b66fde012756076e94adb03520b757 block: 1768990330
- current timestamp: 1769513788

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

Generated with discovered.json: 0xb3eca564fc42d369b25c6cd263a784ce4a8b2a3a

# Diff at Wed, 21 Jan 2026 10:13:14 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@a72aa7d50f1dddc0c7a6eae7f60679fc94e4eabf block: 1768566190
- current timestamp: 1768990330

## Description

Upgraded to op-contracts v1.8.0-rc.4 (isthmus). Major version upgrades: OptimismPortal2 3.14.0 → 5.1.1, SystemConfig 2.5.0 → 3.11.0, L1CrossDomainMessenger 2.6.0 → 2.11.0, L1StandardBridge 2.3.0 → 2.8.0, L1ERC721Bridge 2.4.0 → 2.9.0, DisputeGameFactory 1.0.1 → 1.3.0. New dispute game infrastructure deployed with MIPS64, PermissionedDisputeGame, DelayedWETH, and AnchorStateRegistry at new addresses. SystemConfig maximumGasLimit increased from 200M to 500M.

Also added new member to Conduit Multisig 1 (now 4/12).

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
+        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
      values.$implementation:
-        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
      values.$pastUpgrades.5:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"]]
      values.$pastUpgrades.6:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        5
+        7
      values.respectedGameTypeUpdatedAt:
-        1753371443
+        1768924151
      values.version:
-        "3.14.0"
+        "5.1.1"
      values.anchorStateRegistry:
+        "eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639"
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
-        "OptimismPortal2"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
+        "OptimismPortal2"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
+        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
      values.$implementation:
-        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
      values.$pastUpgrades.5:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"]]
      values.$pastUpgrades.6:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        5
+        7
      values.version:
-        "2.6.0"
+        "2.11.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
+        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
      values.$implementation:
-        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
      values.$pastUpgrades.3:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        3
+        4
      values.version:
-        "1.10.1"
+        "1.10.2"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.0:
+        "eth:0x381624F7912BddD83dc67c6C53Ef6FE61B87Cf07"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 12 (33%)"
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F","role":".challenger"}
      receivedPermissions.4:
-        {"permission":"interact","from":"eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.14.from:
-        "eth:0xdFC38b17b9ca4610dAD13Da43CbEc2277D14C5c1"
+        "eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639"
    }
```

```diff
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
+        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
      values.$implementation:
-        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
+        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
      values.$pastUpgrades.6:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"]]
      values.$pastUpgrades.7:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"]]
      values.$upgradeCount:
-        6
+        8
      values.DISPUTE_GAME_FACTORY_SLOT:
-        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.getAddresses.disputeGameFactory:
-        "eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7"
      values.maximumGasLimit:
-        200000000
+        500000000
      values.version:
-        "2.5.0"
+        "3.11.0"
      values.daFootprintGasScalar:
+        0
      values.guardian:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.initVersion:
+        3
      values.l2ChainId:
+        5330
      values.minBaseFee:
+        0
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.superchainConfig:
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      implementationNames.eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
-        "SystemConfig"
      implementationNames.eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED:
+        "SystemConfig"
    }
```

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
+        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
      values.$implementation:
-        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
      values.$pastUpgrades.2:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"]]
      values.$pastUpgrades.3:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"]]
      values.$upgradeCount:
-        2
+        4
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F"
+        "eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480"
      values.version:
-        "1.0.1"
+        "1.3.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0:
-        "DisputeGameFactory"
      implementationNames.eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50:
+        "DisputeGameFactory"
    }
```

```diff
-   Status: DELETED
    contract DelayedWETH (eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    contract L1StandardBridge (eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
+        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
      values.$implementation:
-        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
+        "eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A"
      values.version:
-        "2.3.0"
+        "2.8.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
-        "L1StandardBridge"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
+        "L1StandardBridge"
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract L1ERC721Bridge (eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
+        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
      values.$implementation:
-        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.5:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$pastUpgrades.6:
+        ["2026-01-20T15:49:11.000Z","0x9aa36227fd3aff27d1f3f728d545ecf729f30ebb155d328c1c8276015da575bc",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        5
+        7
      values.version:
-        "2.4.0"
+        "2.9.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (eth:0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F","role":".proposer"}]
    }
```

```diff
-   Status: DELETED
    contract AnchorStateRegistry (eth:0xdFC38b17b9ca4610dAD13Da43CbEc2277D14C5c1)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
-   Status: DELETED
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
    contract ProxyAdmin (eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      directlyReceivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115","role":"admin"}
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331","role":"admin"}
      directlyReceivedPermissions.9.from:
-        "eth:0xdFC38b17b9ca4610dAD13Da43CbEc2277D14C5c1"
+        "eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639"
    }
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x37Ba5c724875daF3dB9B94a85fAe47D3e3918480)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0xD5444Ec68c1D1B7a820ADc3968ea0B01ac667331)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0xe412DfF37688441b0b3CEC2C081ABC483d87C639)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 418 ++++++++-
 .../DelayedWETH/DelayedWETH.sol                    | 406 ++++++---
 .../DisputeGameFactory/DisputeGameFactory.sol      | 297 ++++++-
 .../L1CrossDomainMessenger.sol                     | 377 +++++++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              | 313 ++++++-
 .../L1StandardBridge/L1StandardBridge.sol          | 313 ++++++-
 .../superseed/{.flat@1768566190 => .flat}/MIPS.sol | 622 +++++++------
 .../OptimismMintableERC20Factory.sol               |   4 +-
 .../OptimismPortal2/OptimismPortal2.sol            | 966 +++++++++++++--------
 .../PermissionedDisputeGame.sol                    | 142 ++-
 .../SystemConfig/SystemConfig.sol                  | 495 ++++++++---
 11 files changed, 3346 insertions(+), 1007 deletions(-)
```

Generated with discovered.json: 0x5eea34a4b0732c6767b546d8458b0279b0d6b04c

# Diff at Fri, 16 Jan 2026 12:24:27 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5858fbf220b5dda1ab2a19f029fdd9eb700ca7fa block: 1768222462
- current timestamp: 1768566190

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

Generated with discovered.json: 0xde6809c226d04637942f837ee74edff0fc0bfc54

# Diff at Mon, 12 Jan 2026 12:59:41 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@557c7b7c85b0fdc7328c16902e8eb6d003abcbf3 block: 1765960524
- current timestamp: 1768222462

## Description

Conduit's shared SuperchainConfig upgrade from v1.2.0 to v2.4.0. This contract is shared across Conduit OP Stack chains (separate from OP Mainnet's SuperchainConfig). The upgrade adds pauseExpiry support. The GUARDIAN_SLOT() and PAUSED_SLOT() getter functions (which exposed internal storage slot locations) were removed, but guardian() and paused() functionality remains unchanged.

## Watched changes

```diff
    contract SuperchainConfig (eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched.
      template:
-        "opstack/SuperchainConfigFake"
+        "opstack/SuperchainConfigFake_expiry"
      sourceHashes.1:
-        "0x03dba37173051b02bc81487e181c791bcf1aef664c249e5d035f11f488bdd686"
+        "0x53a6b3db7f270298025bbfef7f6c77b420a9808341212fa9cf54a5e157a18567"
      description:
-        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages pause states for each chain connected to it, as well as a global pause state for all chains. The guardian role can pause either separately, but each pause expires after 3mo 1d if left untouched."
      values.$implementation:
-        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"
      values.$pastUpgrades.1:
+        ["2026-01-12T08:51:11.000Z","0x00b0d87bdd24f6273dabd8cb118814977b0e80773f88cb5baabb50463252d744",["eth:0xCe28685EB204186b557133766eCA00334EB441E4"]]
      values.$pastUpgrades.2:
+        ["2026-01-12T08:51:11.000Z","0x00b0d87bdd24f6273dabd8cb118814977b0e80773f88cb5baabb50463252d744",["eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957"]]
      values.$upgradeCount:
-        1
+        3
      values.GUARDIAN_SLOT:
-        "0xd30e835d3f35624761057ff5b27d558f97bd5be034621e62240e5c0b784abe68"
      values.PAUSED_SLOT:
-        "0x54176ff9944c4784e5857ec4e5ef560a462c483bf534eda43f91bb01a470b1b6"
      values.version:
-        "1.2.0"
+        "2.4.0"
      values.initVersion:
+        2
      values.pauseExpiry:
+        7884000
      values.pauseExpiryFmt:
+        "3mo 1d"
      values.proxyAdmin:
+        "eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957:
+        "SuperchainConfig"
      category.name:
-        "Governance"
+        "Shared Infrastructure"
      category.priority:
-        3
+        4
      fieldMeta:
+        {"paused":{"severity":"HIGH"}}
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 465 +++++++++++++++------
 1 file changed, 346 insertions(+), 119 deletions(-)
```

Generated with discovered.json: 0xa1f08e61776081f4814a24c3cc596af630d07f4c

# Diff at Wed, 17 Dec 2025 08:37:46 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@8e3e624ee8b25c3a6106ebb6a5295b78f99241f8 block: 1765551260
- current timestamp: 1765960524

## Description

gas pricing changes.

## Watched changes

```diff
    contract SystemConfig (eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.blobbasefeeScalar:
-        0
+        1014213
    }
```

Generated with discovered.json: 0xe4db54249f4b58363fe8d4cdc18b47610e17bd0f

# Diff at Fri, 12 Dec 2025 16:20:15 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1764933911
- current timestamp: 1765551260

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764933911 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) {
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

Generated with discovered.json: 0x88c2313a35eb859ce5ac9a0bd741ee96622aae09

# Diff at Fri, 05 Dec 2025 11:26:27 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1edf3e71cea32596658a3ea017cea9df6408b77c block: 1759481008
- current timestamp: 1764933911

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

Generated with discovered.json: 0x9eb7c7ff45fb42c2eaeb4fd95942cac8cf093357

# Diff at Tue, 04 Nov 2025 11:34:38 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1759481008
- current timestamp: 1759481008

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759481008 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x7129ee348039f13e017c18c90ffcb319f67a8fdd3b4a5a28c39aabc8bf0c57f6"
+        "0x0a442058af95748cc6199d889a46c775f9f6f4d29a61df5124ceb93ff631074d"
    }
```

```diff
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0x115725ab57eeed11f754138c0ec5f9bfba41e494b2336c2cd4745778eb26f776"
+        "0xd693f0cc376e99425037555be4a61adb70c597ad1485e838c475743c79a41fa0"
    }
```

Generated with discovered.json: 0x8623d5d45e29e04957a7b2853b123da8ab4ae7de

# Diff at Fri, 03 Oct 2025 08:44:35 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1756214657
- current timestamp: 1759481008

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

Generated with discovered.json: 0x33f0e612c0db8c785cc57628352cc64e67d9e1bd

# Diff at Mon, 15 Sep 2025 09:50:55 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@37882e40cb6029f3a2ae2bb177048e3e846b833d block: 1756214657
- current timestamp: 1756214657

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756214657 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x35791b06c3f5dab43cef4619d58e8ab95a2cd75b

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xe78e909f17bdfa72b9b1afefd0c924668eb5076c

# Diff at Tue, 26 Aug 2025 13:33:46 GMT:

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

Generated with discovered.json: 0x0a8e9b670a543c3b05e0a41a4a604688176611ba

# Diff at Tue, 12 Aug 2025 14:43:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1754911841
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

Generated with discovered.json: 0xb92b83816716de143694d9e67c39c44a2754e087

# Diff at Mon, 11 Aug 2025 11:30:53 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@32817e35c9fe0ba1a1c24a734c37d91068b1565d block: 1753462307
- current timestamp: 1754911841

## Description

basefeescalar increase.

## Watched changes

```diff
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.basefeeScalar:
-        684000
+        1368000
    }
```

Generated with discovered.json: 0x8fa5b40ba1b1759f52f51772fb49aa164620089d

# Diff at Fri, 25 Jul 2025 15:49:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@85b717d6efe0c0a7691beb49532a0ce49bb7634a block: 22975755
- current block number: 22997013

## Description

Conduit: Optiportal2 upgrade (permissioned gametype). All contracts are using standard implementations.

absolute prestate: v1.6.0 (cannon64)

standard 3.5; 3.5; 7 finality conf

## Watched changes

```diff
-   Status: DELETED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
-   Status: DELETED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SuperchainConfig (0x118D04d841B54FC52e56D39371E278EF7815C358)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
-   Status: DELETED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
-   Status: DELETED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
    contract OptimismPortal2 (0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
      template:
-        "opstack/OptimismPortal"
+        "opstack/OptimismPortal2"
      sourceHashes.1:
-        "0x8c9491e689f31c280886abc8ea05ec6ac8d5394be56da8048ab9efeca67c4a3c"
+        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
      values.$implementation:
-        "eth:0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270"
+        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.1:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$pastUpgrades.3:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"]]
      values.$pastUpgrades.4:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"]]
      values.$upgradeCount:
-        1
+        5
      values.guardian:
-        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.l2Oracle:
-        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      values.superchainConfig:
-        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.version:
-        "2.8.0"
+        "3.14.0"
      values.disputeGameFactory:
+        "eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7"
      values.disputeGameFinalityDelaySeconds:
+        302400
      values.proofMaturityDelaySeconds:
+        604800
      values.RespectedGameString:
+        "PermissionedDisputeGame"
+++ severity: HIGH
      values.respectedGameType:
+        1
      values.respectedGameTypeUpdatedAt:
+        1753371443
      implementationNames.eth:0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270:
-        "OptimismPortal"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
+        "OptimismPortal2"
      fieldMeta:
+        {"respectedGameType":{"severity":"HIGH"},"paused":{"severity":"HIGH","description":"Whether the contract is paused or not. Determined by the SuperchainConfig contract PAUSED_SLOT. Here it pauses withdrawals. If this is paused, also the L1CrossDomainMessenger and ERC-20, ERC-721 deposits are paused."}}
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0":"FaultDisputeGame","1":"PermissionedDisputeGame","1337":"KailuaGame"}}]
    }
```

```diff
    contract L1CrossDomainMessenger (0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
      values.$implementation:
-        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.3:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"]]
      values.$pastUpgrades.4:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"]]
      values.$upgradeCount:
-        3
+        5
      values.version:
-        "2.3.0"
+        "2.6.0"
      values.ENCODING_OVERHEAD:
+        260
      values.FLOOR_CALLDATA_OVERHEAD:
+        40
      values.TX_BASE_GAS:
+        21000
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
+        "L1CrossDomainMessenger"
    }
```

```diff
-   Status: DELETED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
      values.$implementation:
-        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.2:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x5493f4677A186f64805fe7317D6993ba4863988F"]]
      values.$upgradeCount:
-        2
+        3
      values.version:
-        "1.9.0"
+        "1.10.1"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x5493f4677A186f64805fe7317D6993ba4863988F:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949","role":".challenger"}
      receivedPermissions.1.role:
-        ".CHALLENGER"
+        ".challenger"
      receivedPermissions.1.from:
-        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F"
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x118D04d841B54FC52e56D39371E278EF7815C358","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.11.from:
-        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115"
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0xdFC38b17b9ca4610dAD13Da43CbEc2277D14C5c1","role":"admin","via":[{"address":"eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
    }
```

```diff
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
      values.$implementation:
-        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
      values.$pastUpgrades.2:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.3:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$pastUpgrades.4:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"]]
      values.$pastUpgrades.5:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"]]
      values.$upgradeCount:
-        2
+        6
      values.basefeeScalar:
-        0
+        684000
      values.disputeGameFactory:
-        "eth:0x8b097CF1f9BbD9cbFD0DD561858a1FCbC8857Be0"
+        "eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7"
      values.gasPayingToken:
-        {"addr_":"eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
-        "Ether"
      values.gasPayingTokenSymbol:
-        "ETH"
      values.isCustomGasToken:
-        false
      values.version:
-        "2.3.0"
+        "2.5.0"
      values.getAddresses:
+        {"l1CrossDomainMessenger":"eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a","l1ERC721Bridge":"eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb","l1StandardBridge":"eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede","disputeGameFactory":"eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7","optimismPortal":"eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07","optimismMintableERC20Factory":"eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"}
      values.operatorFeeConstant:
+        0
      values.operatorFeeScalar:
+        0
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
-        "SystemConfig"
      implementationNames.eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647:
+        "SystemConfig"
    }
```

```diff
-   Status: DELETED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
-   Status: DELETED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
-   Status: DELETED
    contract L2OutputOracle (0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
-   Status: DELETED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
    contract L1StandardBridge (0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0x4e15d99844dc5a4304c2396a66c95ec41218ea311c8e524b118fad7beed0bb53"
      values.$implementation:
-        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
+        "eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A"
      values.version:
-        "2.1.0"
+        "2.3.0"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
-        "L1StandardBridge"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
+        "L1StandardBridge"
    }
```

```diff
-   Status: DELETED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
-   Status: DELETED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
    contract L1ERC721Bridge (0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
      values.$implementation:
-        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.3:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x276d3730f219f7ec22274f7263180b8452B46d47"]]
      values.$pastUpgrades.4:
+        ["2025-07-24T15:37:23.000Z","0x4b182b5f6647b2121103f689040464868fbb788d34157382f3705302ff3c1371",["eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$upgradeCount:
-        3
+        5
      values.version:
-        "2.1.0"
+        "2.4.0"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
-        "L1ERC721Bridge"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"propose","from":"eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949","role":".proposer"}
      receivedPermissions.1.role:
-        ".PROPOSER"
+        ".proposer"
      receivedPermissions.1.from:
-        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F"
    }
```

```diff
-   Status: DELETED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
-   Status: DELETED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
-   Status: DELETED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      directlyReceivedPermissions.1:
-        {"permission":"upgrade","from":"eth:0x118D04d841B54FC52e56D39371E278EF7815C358","role":"admin"}
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7","role":"admin"}
      directlyReceivedPermissions.6.from:
-        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x6edCB2D479f9137EE0ae4678b9f930574DFe3115"
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0xdFC38b17b9ca4610dAD13Da43CbEc2277D14C5c1","role":"admin"}
    }
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0x657c1b0e31FFc69A02B207Be20699bDFF938c7E7)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0x6edCB2D479f9137EE0ae4678b9f930574DFe3115)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x97dd8AF1eCcfa97158Ce9ee8A60B0264acE8435F)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xdFC38b17b9ca4610dAD13Da43CbEc2277D14C5c1)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

## Source code changes

```diff
.../dev/null                                       |  152 -
 .../AddressManager.sol}                            |    0
 .../AnchorStateRegistry/AnchorStateRegistry.sol}   |  369 +-
 .../AnchorStateRegistry}/Proxy.p.sol               |    0
 .../ethereum/.flat/DelayedWETH/DelayedWETH.sol     |  608 +++
 .../DelayedWETH}/Proxy.p.sol                       |    0
 .../DeputyGuardianModule.sol => /dev/null          |  156 -
 .../DeputyPauseModule.sol => /dev/null             | 1338 -------
 .../DisputeGameFactory/DisputeGameFactory.sol      | 1482 +++++++
 .../DisputeGameFactory}/Proxy.p.sol                |    0
 .../GnosisSafe/GnosisSafe.sol => /dev/null         |  953 -----
 .../GnosisSafe/GnosisSafeProxy.p.sol => /dev/null  |   35 -
 .../L1CrossDomainMessenger.sol                     |  736 +++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  418 +-
 .../L1StandardBridge/L1StandardBridge.sol          |  508 ++-
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  679 ----
 .../.flat@22975755/LivenessGuard.sol => /dev/null  |  582 ---
 .../.flat@22975755/LivenessModule.sol => /dev/null |  258 --
 .../src/projects/superseed/ethereum/.flat/MIPS.sol | 2515 ++++++++++++
 .../GnosisSafe.sol => /dev/null                    |  959 -----
 .../Proxy.p.sol => /dev/null                       |   39 -
 .../GnosisSafe.sol => /dev/null                    |  953 -----
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../GnosisSafe.sol => /dev/null                    |  953 -----
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../GnosisSafe.sol => /dev/null                    |  953 -----
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../OptimismMintableERC20Factory.sol               |   30 +-
 .../OptimismPortal2/OptimismPortal2.sol}           |  993 +++--
 .../OptimismPortal2}/Proxy.p.sol                   |    0
 .../ethereum/.flat/PermissionedDisputeGame.sol     | 4121 ++++++++++++++++++++
 .../superseed/ethereum/.flat/PreimageOracle.sol    | 1311 +++++++
 .../SuperchainConfig}/Proxy.p.sol                  |    0
 .../SuperchainConfig}/SuperchainConfig.sol         |    0
 .../SuperchainConfig.sol => /dev/null              |  477 ---
 .../SuperchainProxyAdmin.sol => /dev/null          |  298 --
 .../GnosisSafe.sol => /dev/null                    |  953 -----
 .../GnosisSafeProxy.p.sol => /dev/null             |   35 -
 .../SystemConfig/SystemConfig.sol                  | 1439 +------
 39 files changed, 11992 insertions(+), 12416 deletions(-)
```

Generated with discovered.json: 0xdabe121bf987ce91e94cfabf5d0203a8e42eec77

# Diff at Tue, 22 Jul 2025 15:57:51 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@83bf55f537ce86d3d1dac9f1a98f31f9169b801f block: 22895950
- current block number: 22975755

## Description

Conduit: Upgrade to known OP stack contracts. (no OptiPortal2 yet).

## Watched changes

```diff
    contract L1CrossDomainMessenger (0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x6bee26e08bb3e482693649b598e8c0423de9025ebebdc773e9a2f9aa6f362478"
+        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
      values.$implementation:
-        "eth:0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.1:
+        ["2025-07-21T15:07:35.000Z","0xf751338c5cc3cb8b6b6542081151d7d63855e92f969ce6fdf48b03553bc9fd78",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T15:07:35.000Z","0xf751338c5cc3cb8b6b6542081151d7d63855e92f969ce6fdf48b03553bc9fd78",["eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$upgradeCount:
-        1
+        3
      values.superchainConfig:
-        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.systemConfig:
-        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      values.version:
-        "2.4.0"
+        "2.3.0"
      implementationNames.eth:0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$implementation:
-        "eth:0x2D06aB23BadC284507048F12c8a49927E4c10058"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.1:
+        ["2025-07-21T15:07:35.000Z","0xf751338c5cc3cb8b6b6542081151d7d63855e92f969ce6fdf48b03553bc9fd78",["eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.eth:0x2D06aB23BadC284507048F12c8a49927E4c10058:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"guard","from":"eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC","role":".guardian"}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC","role":"admin","via":[{"address":"eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5"}]}
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5","role":".owner"}
    }
```

```diff
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x958268b83f73163b36af36fa55f5c0905421c07369bff2791652da02fa692a42"
+        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
      values.$implementation:
-        "eth:0x86fDeC2E82C59e4d7A2FEe41824f16c995685108"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.1:
+        ["2025-07-21T15:07:35.000Z","0xf751338c5cc3cb8b6b6542081151d7d63855e92f969ce6fdf48b03553bc9fd78",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$upgradeCount:
-        1
+        2
      values.version:
-        "2.2.0"
+        "2.3.0"
      values.basefeeScalar:
+        0
      values.blobbasefeeScalar:
+        0
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      implementationNames.eth:0x86fDeC2E82C59e4d7A2FEe41824f16c995685108:
-        "SystemConfig"
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
    contract L1StandardBridge (0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x0c1c0a5eff46fa1b105a2cabe6ce2b7a7fbac2f58af57392b196f8fe5768bd2a"
+        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
      values.$implementation:
-        "eth:0xaCc17e58C480D4CCD78317928259347132690425"
+        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      values.superchainConfig:
-        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.systemConfig:
-        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      values.version:
-        "2.2.0"
+        "2.1.0"
      implementationNames.eth:0xaCc17e58C480D4CCD78317928259347132690425:
-        "L1StandardBridge"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
+        "L1StandardBridge"
    }
```

```diff
    contract L1ERC721Bridge (0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$implementation:
-        "eth:0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.1:
+        ["2025-07-21T15:07:35.000Z","0xf751338c5cc3cb8b6b6542081151d7d63855e92f969ce6fdf48b03553bc9fd78",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T15:07:35.000Z","0xf751338c5cc3cb8b6b6542081151d7d63855e92f969ce6fdf48b03553bc9fd78",["eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$upgradeCount:
-        1
+        3
      values.superchainConfig:
-        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      implementationNames.eth:0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f:
-        "L1ERC721Bridge"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
+        "L1ERC721Bridge"
    }
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5)
    +++ description: None
```

## Source code changes

```diff
.../L1CrossDomainMessenger.sol                     | 269 ++++--------
 .../L1StandardBridge/L1StandardBridge.sol          | 276 ++++--------
 ...0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD.sol} |   0
 ...:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5.sol | 298 +++++++++++++
 .../Proxy.p.sol                                    | 200 +++++++++
 .../SuperchainConfig.sol                           | 477 +++++++++++++++++++++
 .../SystemConfig/SystemConfig.sol                  | 104 ++++-
 7 files changed, 1213 insertions(+), 411 deletions(-)
```

Generated with discovered.json: 0x55d4e89306459c06f64375a7684fce79c41180b0

# Diff at Mon, 14 Jul 2025 12:46:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22895950
- current block number: 22895950

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22895950 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      address:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      description:
-        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
+        "used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig"
      values.fallbackOwner:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      values.livenessGuard:
-        "0x24424336F04440b1c28685a38303aC33C9D14a25"
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
      values.safe:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x0454092516c9A4d636d3CAfA1e82161376C8a748:
-        "LivenessModule"
      implementationNames.eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748:
+        "LivenessModule"
    }
```

```diff
    EOA  (0x07dC0893cAfbF810e3E72505041f2865726Fd073) {
    +++ description: None
      address:
-        "0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.GnosisSafe_modules.0:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      implementationNames.0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract AddressManager (0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      values.owner:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      implementationNames.0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0:
-        "AddressManager"
      implementationNames.eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0:
+        "AddressManager"
    }
```

```diff
    EOA  (0x0aA384EB2fedD2741277A0f72909A0d7275575D7) {
    +++ description: None
      address:
-        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
    }
```

```diff
    contract SuperchainConfig (0x118D04d841B54FC52e56D39371E278EF7815C358) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0x83c32a88cFc57dBb771A1E00B48B66b5bfD0AfD1"
+        "eth:0x83c32a88cFc57dBb771A1E00B48B66b5bfD0AfD1"
      values.$pastUpgrades.0.2.0:
-        "0x83c32a88cFc57dBb771A1E00B48B66b5bfD0AfD1"
+        "eth:0x83c32a88cFc57dBb771A1E00B48B66b5bfD0AfD1"
      values.guardian:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      implementationNames.0x118D04d841B54FC52e56D39371E278EF7815C358:
-        "Proxy"
      implementationNames.0x83c32a88cFc57dBb771A1E00B48B66b5bfD0AfD1:
-        "SuperchainConfig"
      implementationNames.eth:0x118D04d841B54FC52e56D39371E278EF7815C358:
+        "Proxy"
      implementationNames.eth:0x83c32a88cFc57dBb771A1E00B48B66b5bfD0AfD1:
+        "SuperchainConfig"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      address:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      description:
-        "Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module."
+        "Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module."
      values.deputy:
-        "0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
      values.deputyGuardianModule:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      values.eip712Domain.verifyingContract:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.foundationSafe:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0x126a736B18E0a64fBA19D421647A530E327E112C:
-        "DeputyPauseModule"
      implementationNames.eth:0x126a736B18E0a64fBA19D421647A530E327E112C:
+        "DeputyPauseModule"
    }
```

```diff
    EOA  (0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e) {
    +++ description: None
      address:
-        "0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      address:
-        "0x24424336F04440b1c28685a38303aC33C9D14a25"
+        "eth:0x24424336F04440b1c28685a38303aC33C9D14a25"
      receivedPermissions.0.description:
-        "can remove members of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
+        "can remove members of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 inactive for 98d."
      values.safe:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x24424336F04440b1c28685a38303aC33C9D14a25:
-        "LivenessGuard"
      implementationNames.eth:0x24424336F04440b1c28685a38303aC33C9D14a25:
+        "LivenessGuard"
    }
```

```diff
    contract OptimismPortal (0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270"
+        "eth:0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270"
      values.$pastUpgrades.0.2.0:
-        "0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270"
+        "eth:0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270"
      values.guardian:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.l2Oracle:
-        "0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      values.systemConfig:
-        "0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      implementationNames.0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07:
-        "Proxy"
      implementationNames.0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270:
-        "OptimismPortal"
      implementationNames.eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07:
+        "Proxy"
      implementationNames.eth:0xbCDA9e8434eEB0bfCD24fE8b9947c80328dD0270:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x3041BA32f451F5850c147805F5521AC206421623) {
    +++ description: None
      address:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      address:
-        "0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
+        "eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC"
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
    contract L1CrossDomainMessenger (0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532"
+        "eth:0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532"
      values.$pastUpgrades.0.2.0:
-        "0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532"
+        "eth:0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      values.PORTAL:
-        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      values.ResolvedDelegateProxy_addressManager:
-        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      values.superchainConfig:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      values.systemConfig:
-        "0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      implementationNames.0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a:
-        "ResolvedDelegateProxy"
      implementationNames.0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x6D9D1C7D7148eb567894B9cbcB85Dd0bA9036532:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64) {
    +++ description: None
      address:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
+        "eth:0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
      values.$members.1:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
      implementationNames.0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x4665374939642965EfD8357D4568D2A77f677429) {
    +++ description: None
      address:
-        "0x4665374939642965EfD8357D4568D2A77f677429"
+        "eth:0x4665374939642965EfD8357D4568D2A77f677429"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0x2D06aB23BadC284507048F12c8a49927E4c10058"
+        "eth:0x2D06aB23BadC284507048F12c8a49927E4c10058"
      values.$pastUpgrades.0.2.0:
-        "0x2D06aB23BadC284507048F12c8a49927E4c10058"
+        "eth:0x2D06aB23BadC284507048F12c8a49927E4c10058"
      values.bridge:
-        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      values.BRIDGE:
-        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      implementationNames.0x484529223d68a0Cf85902Bf5E781394f0D0f837C:
-        "Proxy"
      implementationNames.0x2D06aB23BadC284507048F12c8a49927E4c10058:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C:
+        "Proxy"
      implementationNames.eth:0x2D06aB23BadC284507048F12c8a49927E4c10058:
+        "OptimismMintableERC20Factory"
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
    EOA  (0x4A7322258c9E690e4CB8Cea6e5251443E956e61E) {
    +++ description: None
      address:
-        "0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
+        "eth:0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
    }
```

```diff
    EOA  (0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15) {
    +++ description: None
      address:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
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
    EOA  (0x50930d652266EF4127FA3A1906B7Cb9951076628) {
    +++ description: None
      address:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "eth:0x50930d652266EF4127FA3A1906B7Cb9951076628"
    }
```

```diff
    EOA  (0x51aCb8e1205De850D1b512584FeE9C29C3813dDa) {
    +++ description: None
      address:
-        "0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
    }
```

```diff
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0x86fDeC2E82C59e4d7A2FEe41824f16c995685108"
+        "eth:0x86fDeC2E82C59e4d7A2FEe41824f16c995685108"
      values.$pastUpgrades.0.2.0:
-        "0x86fDeC2E82C59e4d7A2FEe41824f16c995685108"
+        "eth:0x86fDeC2E82C59e4d7A2FEe41824f16c995685108"
      values.batcherHash:
-        "0xa9B074B27DE97f492F8F07fD7C213400E4ca5391"
+        "eth:0xa9B074B27DE97f492F8F07fD7C213400E4ca5391"
      values.batchInbox:
-        "0x8612014a343089F1ddBACfD42baf4Afbf9133593"
+        "eth:0x8612014a343089F1ddBACfD42baf4Afbf9133593"
      values.disputeGameFactory:
-        "0x8b097CF1f9BbD9cbFD0DD561858a1FCbC8857Be0"
+        "eth:0x8b097CF1f9BbD9cbFD0DD561858a1FCbC8857Be0"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      values.l1ERC721Bridge:
-        "0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
      values.l1StandardBridge:
-        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      values.optimismMintableERC20Factory:
-        "0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
      values.optimismPortal:
-        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      values.owner:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.sequencerInbox:
-        "0x8612014a343089F1ddBACfD42baf4Afbf9133593"
+        "eth:0x8612014a343089F1ddBACfD42baf4Afbf9133593"
      values.unsafeBlockSigner:
-        "0x92Dc533201e8634f0337D66a11820a8C4E902474"
+        "eth:0x92Dc533201e8634f0337D66a11820a8C4E902474"
      implementationNames.0x525a2744134805516a45B8abb6Aa0aA1dA3809F6:
-        "Proxy"
      implementationNames.0x86fDeC2E82C59e4d7A2FEe41824f16c995685108:
-        "SystemConfig"
      implementationNames.eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6:
+        "Proxy"
      implementationNames.eth:0x86fDeC2E82C59e4d7A2FEe41824f16c995685108:
+        "SystemConfig"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      address:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.addressManager:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      values.owner:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      implementationNames.0x543bA4AADBAb8f9025686Bd03993043599c6fB04:
-        "ProxyAdmin"
      implementationNames.eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04:
+        "ProxyAdmin"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      address:
-        "0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
+        "eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      values.$members.1:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      implementationNames.0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865) {
    +++ description: None
      address:
-        "0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
+        "eth:0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
    }
```

```diff
    EOA  (0x652BC529E171847E2fFddCeA13567643C84ccB5f) {
    +++ description: None
      address:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
    }
```

```diff
    contract L2OutputOracle (0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0xDfd8898340F685746d52c38b583086C3D5197C24"
+        "eth:0xDfd8898340F685746d52c38b583086C3D5197C24"
      values.$pastUpgrades.0.2.0:
-        "0xDfd8898340F685746d52c38b583086C3D5197C24"
+        "eth:0xDfd8898340F685746d52c38b583086C3D5197C24"
+++ severity: HIGH
      values.challenger:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.CHALLENGER:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+++ severity: HIGH
      values.proposer:
-        "0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
+        "eth:0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
      values.PROPOSER:
-        "0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
+        "eth:0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
      implementationNames.0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949:
-        "Proxy"
      implementationNames.0xDfd8898340F685746d52c38b583086C3D5197C24:
-        "L2OutputOracle"
      implementationNames.eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949:
+        "Proxy"
      implementationNames.eth:0xDfd8898340F685746d52c38b583086C3D5197C24:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0x7cB07FE039a92B3D784f284D919503A381BEC54f) {
    +++ description: None
      address:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
    }
```

```diff
    EOA  (0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39) {
    +++ description: None
      address:
-        "0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
+        "eth:0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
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
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      address:
-        "0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
+        "eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92"
      receivedPermissions.0.via.2.condition:
-        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.condition:
-        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.description:
-        "takes ownership of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "takes ownership of eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$members.1:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
      values.$members.2:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.3:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
      values.$members.4:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
      values.$members.5:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
      values.$members.6:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
      implementationNames.0x847B5c174615B1B7fDF770882256e2D3E95b9D92:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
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
    EOA  (0x8612014a343089F1ddBACfD42baf4Afbf9133593) {
    +++ description: None
      address:
-        "0x8612014a343089F1ddBACfD42baf4Afbf9133593"
+        "eth:0x8612014a343089F1ddBACfD42baf4Afbf9133593"
    }
```

```diff
    contract L1StandardBridge (0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0xaCc17e58C480D4CCD78317928259347132690425"
+        "eth:0xaCc17e58C480D4CCD78317928259347132690425"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      values.MESSENGER:
-        "0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      values.systemConfig:
-        "0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      implementationNames.0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede:
-        "L1ChugSplashProxy"
      implementationNames.0xaCc17e58C480D4CCD78317928259347132690425:
-        "L1StandardBridge"
      implementationNames.eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xaCc17e58C480D4CCD78317928259347132690425:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x92827223f6b397CE9F208eE352bacA710765cACb) {
    +++ description: None
      address:
-        "0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
    }
```

```diff
    EOA  (0x92Dc533201e8634f0337D66a11820a8C4E902474) {
    +++ description: None
      address:
-        "0x92Dc533201e8634f0337D66a11820a8C4E902474"
+        "eth:0x92Dc533201e8634f0337D66a11820a8C4E902474"
    }
```

```diff
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      values.$admin:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      values.$implementation:
-        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.$pastUpgrades.0.2.0:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "eth:0x53c165169401764778F780a69701385eb0FF19B7"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0x53c165169401764778F780a69701385eb0FF19B7"
+        "eth:0x53c165169401764778F780a69701385eb0FF19B7"
      values.$pastUpgrades.3.2.0:
-        "0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
+        "eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7"
      values.guardian:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      implementationNames.0x95703e0982140D16f8ebA6d158FccEde42f04a4C:
-        "Proxy"
      implementationNames.0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
-        "SuperchainConfig"
      implementationNames.eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C:
+        "Proxy"
      implementationNames.eth:0x4da82a327773965b8d4D85Fa3dB8249b387458E7:
+        "SuperchainConfig"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      address:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.$implementation:
-        "0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
+        "eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
      values.$members.0:
-        "0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
+        "eth:0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64"
      values.$members.1:
-        "0x3041BA32f451F5850c147805F5521AC206421623"
+        "eth:0x3041BA32f451F5850c147805F5521AC206421623"
      values.$members.2:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
      values.$members.3:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
      values.$members.4:
-        "0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
+        "eth:0x4D014f3c5F33Aa9Cd1Dc29ce29618d07Ae666d15"
      values.$members.5:
-        "0x7cB07FE039a92B3D784f284D919503A381BEC54f"
+        "eth:0x7cB07FE039a92B3D784f284D919503A381BEC54f"
      values.$members.6:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
      values.getModules.0:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      implementationNames.0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A:
-        "Proxy"
      implementationNames.0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
-        "GnosisSafe"
      implementationNames.eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A:
+        "Proxy"
      implementationNames.eth:0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa) {
    +++ description: None
      address:
-        "0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
+        "eth:0x9bbFB9919062C29a5eE15aCD93c9D7c3b14d31aa"
    }
```

```diff
    EOA  (0x9Eb11A55132c851b9991F148b3Af791ca498fD7A) {
    +++ description: None
      address:
-        "0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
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
    contract L1ERC721Bridge (0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
      values.$admin:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.$implementation:
-        "0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f"
+        "eth:0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f"
      values.$pastUpgrades.0.2.0:
-        "0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f"
+        "eth:0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f"
      values.messenger:
-        "0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      values.MESSENGER:
-        "0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      implementationNames.0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb:
-        "Proxy"
      implementationNames.0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f:
-        "L1ERC721Bridge"
      implementationNames.eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb:
+        "Proxy"
      implementationNames.eth:0x4Fa018BC93eE0b9183fE138c11c02d0b2209f04f:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xa9B074B27DE97f492F8F07fD7C213400E4ca5391) {
    +++ description: None
      address:
-        "0xa9B074B27DE97f492F8F07fD7C213400E4ca5391"
+        "eth:0xa9B074B27DE97f492F8F07fD7C213400E4ca5391"
    }
```

```diff
    EOA  (0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814) {
    +++ description: None
      address:
-        "0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
+        "eth:0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814"
    }
```

```diff
    EOA  (0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5) {
    +++ description: None
      address:
-        "0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
+        "eth:0xb23794fd6BA1CEAd01Cf54D772b8341F2F0197A5"
    }
```

```diff
    EOA  (0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8) {
    +++ description: None
      address:
-        "0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
+        "eth:0xBF93D4d727F7Ba1F753E1124C3e532dCb04Ea2c8"
    }
```

```diff
    EOA  (0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9) {
    +++ description: None
      address:
-        "0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
+        "eth:0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      address:
-        "0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x07dC0893cAfbF810e3E72505041f2865726Fd073"
+        "eth:0x07dC0893cAfbF810e3E72505041f2865726Fd073"
      values.$members.1:
-        "0x652BC529E171847E2fFddCeA13567643C84ccB5f"
+        "eth:0x652BC529E171847E2fFddCeA13567643C84ccB5f"
      values.$members.2:
-        "0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
+        "eth:0x1822b35B09f5ce1C78ecbC06AC0A4e17885b925e"
      values.$members.3:
-        "0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
+        "eth:0x4A7322258c9E690e4CB8Cea6e5251443E956e61E"
      values.$members.4:
-        "0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
+        "eth:0x51aCb8e1205De850D1b512584FeE9C29C3813dDa"
      values.$members.5:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
      values.$members.6:
-        "0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
+        "eth:0x6323ef2b80030f3fBc508bFc321Fc71fDB95c865"
      values.$members.7:
-        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
+        "eth:0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
      values.$members.8:
-        "0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
+        "eth:0x7ed8d9Af9eaA194D1A75C67c1475579E42289E39"
      values.$members.9:
-        "0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
+        "eth:0x0aA384EB2fedD2741277A0f72909A0d7275575D7"
      values.$members.10:
-        "0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
+        "eth:0x9Eb11A55132c851b9991F148b3Af791ca498fD7A"
      values.$members.11:
-        "0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
+        "eth:0xbfA046B0bc5cEa1596be62B8b3f79f9f41f1E0d9"
      values.$members.12:
-        "0x92827223f6b397CE9F208eE352bacA710765cACb"
+        "eth:0x92827223f6b397CE9F208eE352bacA710765cACb"
      values.GnosisSafe_modules.0:
-        "0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      implementationNames.0xc2819DC788505Aac350142A7A707BF9D03E3Bd03:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      address:
-        "0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      description:
-        "allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
+        "allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe."
      values.deputyGuardian:
-        "0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      values.safe:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      values.superchainConfig:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      implementationNames.0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B:
-        "DeputyGuardianModule"
      implementationNames.eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B:
+        "DeputyGuardianModule"
    }
```

```diff
    EOA  (0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90) {
    +++ description: None
      address:
-        "0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
+        "eth:0xd5b735b676A043a53946C3b6F6BE28c1ECE6aC90"
    }
```

```diff
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      values.owner:
-        "0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      implementationNames.0xdE1FCfB0851916CA5101820A69b13a4E276bd81F:
-        "Lib_AddressManager"
      implementationNames.eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F:
+        "Lib_AddressManager"
    }
```

```diff
    EOA  (0xE7dEA1306D9F829bA469d1904c50903b46ebd02e) {
    +++ description: None
      address:
-        "0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
+        "eth:0xE7dEA1306D9F829bA469d1904c50903b46ebd02e"
    }
```

```diff
    EOA  (0xEF9A98511939eEe6Ec69af62082E3F2ff606877c) {
    +++ description: None
      address:
-        "0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
+        "eth:0xEF9A98511939eEe6Ec69af62082E3F2ff606877c"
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
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      address:
-        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      values.addressManager:
-        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      values.owner:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD:
-        "ProxyAdmin"
      implementationNames.eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD:
+        "ProxyAdmin"
    }
```

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the eth:0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x118D04d841B54FC52e56D39371E278EF7815C358)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows eth:0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD)
    +++ description: None
```

Generated with discovered.json: 0xcc4ae9687b9f6ff27af0c149d82adb510eda78f1

# Diff at Mon, 14 Jul 2025 08:02:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22895950
- current block number: 22895950

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22895950 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x05037032d7382626c87547aeb771ea02a83ce690

# Diff at Fri, 04 Jul 2025 12:19:23 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22615680
- current block number: 22615680

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22615680 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
    }
```

```diff
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.0.via.1.address:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      receivedPermissions.0.from:
-        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      receivedPermissions.1.via.1.address:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      receivedPermissions.1.from:
-        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      receivedPermissions.2.via.3.address:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.2.via.2.address:
-        "ethereum:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
+        "eth:0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A"
      receivedPermissions.2.via.1.address:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.2.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "eth:0x126a736B18E0a64fBA19D421647A530E327E112C"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.1.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.2.from:
-        "ethereum:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      receivedPermissions.3.from:
-        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.4.from:
-        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.5.from:
-        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.6.from:
-        "ethereum:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.7.from:
-        "ethereum:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.8.from:
-        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.9.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.10.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.10.from:
-        "ethereum:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      receivedPermissions.11.via.0.address:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
      receivedPermissions.11.from:
-        "ethereum:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
+        "eth:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      receivedPermissions.0.from:
-        "ethereum:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "eth:0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
      receivedPermissions.1.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
+        "eth:0x543bA4AADBAb8f9025686Bd03993043599c6fB04"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.via.2.address:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
      receivedPermissions.0.via.1.address:
-        "ethereum:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
+        "eth:0xc2819DC788505Aac350142A7A707BF9D03E3Bd03"
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
+        "eth:0x0454092516c9A4d636d3CAfA1e82161376C8a748"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      receivedPermissions.1.from:
-        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      receivedPermissions.2.via.1.address:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.2.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
+        "eth:0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B"
    }
```

```diff
    EOA  (0xa9B074B27DE97f492F8F07fD7C213400E4ca5391) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
    }
```

```diff
    EOA  (0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.1.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.from:
-        "ethereum:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "eth:0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.from:
-        "ethereum:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "eth:0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
    }
```

```diff
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "eth:0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "eth:0x118D04d841B54FC52e56D39371E278EF7815C358"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "eth:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
+        "eth:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "eth:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "eth:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "eth:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "eth:0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "eth:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
    }
```

Generated with discovered.json: 0x8c511ffae379db7975d7de3f66c5efaf7d80bfc4

# Diff at Mon, 16 Jun 2025 08:43:21 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22615680
- current block number: 22615680

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22615680 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb","role":"admin","via":[{"address":"ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.10.from:
-        "ethereum:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.9.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      receivedPermissions.8.from:
-        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
      receivedPermissions.7.from:
-        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "ethereum:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
      receivedPermissions.6.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.6.from:
-        "ethereum:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.6.role:
-        "admin"
+        ".CHALLENGER"
      receivedPermissions.6.via:
-        [{"address":"ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]
      receivedPermissions.5.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.5.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      receivedPermissions.5.role:
-        ".CHALLENGER"
+        "admin"
      receivedPermissions.5.via:
+        [{"address":"ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]
      receivedPermissions.4.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.4.from:
-        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.4.role:
-        "admin"
+        ".challenger"
      receivedPermissions.4.via:
-        [{"address":"ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]
      receivedPermissions.3.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.3.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "ethereum:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
      receivedPermissions.3.role:
-        ".challenger"
+        "admin"
      receivedPermissions.3.via:
+        [{"address":"ethereum:0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]
    }
```

```diff
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "ethereum:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "ethereum:0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a"
    }
```

Generated with discovered.json: 0xdbd5b378d9cba4a198bbc6d519e640cb094f5f97

# Diff at Mon, 02 Jun 2025 08:02:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2fee84b782a329885c84742cf9cf43143842a2d5 block: 22437747
- current block number: 22615680

## Description

conduit ms signer change.

## Watched changes

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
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

Generated with discovered.json: 0x73014f34e7641cc383261dba7137e03ed11b489b

# Diff at Fri, 30 May 2025 07:16:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22437747
- current block number: 22437747

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437747 (main branch discovery), not current.

```diff
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xf818af72be5290fc750a94e9d64cbaa9e7f2be2f

# Diff at Thu, 29 May 2025 07:50:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9764537dfab122079ee09c9ec95835b322e2dd25 block: 22437747
- current block number: 22437747

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437747 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract LivenessGuard (0x24424336F04440b1c28685a38303aC33C9D14a25)
    +++ description: None
```

Generated with discovered.json: 0x573a55046d4bdc818bccef5ed084b9a6658de38d

# Diff at Fri, 23 May 2025 09:41:06 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22437747
- current block number: 22437747

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437747 (main branch discovery), not current.

```diff
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748) {
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C) {
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".deputy"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0x484529223d68a0Cf85902Bf5E781394f0D0f837C","role":"admin","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}
      receivedPermissions.9.from:
-        "0x484529223d68a0Cf85902Bf5E781394f0D0f837C"
+        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.from:
-        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.from:
-        "0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
+        "0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.from:
-        "0x525a2744134805516a45B8abb6Aa0aA1dA3809F6"
+        "0x118D04d841B54FC52e56D39371E278EF7815C358"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        ".CHALLENGER"
      receivedPermissions.3.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.3.from:
-        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949"
      receivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.3.via:
-        [{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]
      receivedPermissions.3.role:
+        ".challenger"
      receivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.2.from:
-        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      receivedPermissions.2.description:
-        "set and change address mappings."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      receivedPermissions.1.description:
+        "set and change address mappings."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04) {
    +++ description: None
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.1.from:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      directlyReceivedPermissions.1.description:
-        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A) {
    +++ description: None
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.1.from:
-        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
+        "0xdE1FCfB0851916CA5101820A69b13a4E276bd81F"
      receivedPermissions.0.description:
+        "set and change address mappings."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".fallbackOwner"
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.role:
+        ".guardian"
      directlyReceivedPermissions.0.role:
+        ".deputyGuardian"
    }
```

```diff
    EOA  (0xa9B074B27DE97f492F8F07fD7C213400E4ca5391) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    EOA  (0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03) {
    +++ description: None
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B) {
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
      directlyReceivedPermissions.0.role:
+        ".GnosisSafe_modules"
    }
```

```diff
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD) {
    +++ description: None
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
      directlyReceivedPermissions.2.from:
-        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
+        "0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
      directlyReceivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.1.from:
-        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
+        "0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede"
      directlyReceivedPermissions.1.description:
-        "set and change address mappings."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb"
+        "0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0"
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x7379dfb61f1fe7929c4c563f419e59277eb31ae8

# Diff at Fri, 09 May 2025 10:09:21 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c3a1d49c07f4092914d62c65181e5fec18a88318 block: 22437747
- current block number: 22437747

## Description

Config related: Move IFs to the editable string for condition configs (yeet IFs from the automatic resolver).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22437747 (main branch discovery), not current.

```diff
    EOA Optimism EOA 1 (0x352f1defB49718e7Ea411687E850aA8d6299F7aC) {
    +++ description: None
      receivedPermissions.2.via.0.condition:
-        "restricted to the global pause function"
+        "though restricted to the global pause function"
      receivedPermissions.1.via.0.condition:
-        "restricted to the global pause function"
+        "though restricted to the global pause function"
      receivedPermissions.0.via.3.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
      receivedPermissions.0.via.1.address:
-        "0x126a736B18E0a64fBA19D421647A530E327E112C"
+        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
      receivedPermissions.0.via.1.condition:
-        "restricted to the global pause function"
      receivedPermissions.0.via.0.address:
-        "0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.0.via.0.condition:
+        "though restricted to the global pause function"
      directlyReceivedPermissions.0.condition:
-        "restricted to the global pause function"
+        "though restricted to the global pause function"
    }
```

```diff
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92) {
    +++ description: None
      receivedPermissions.0.via.0.condition:
-        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
      directlyReceivedPermissions.0.condition:
-        "the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
+        "if the number of 0xc2819DC788505Aac350142A7A707BF9D03E3Bd03 members falls below 8."
    }
```

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      receivedPermissions.0.via.1.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
      directlyReceivedPermissions.0.condition:
-        "not revoked by the Security Council"
+        "if not revoked by the Security Council"
    }
```

Generated with discovered.json: 0x45707e6370501fed37075f67b93e7c0786e1a5d1

# Diff at Thu, 08 May 2025 08:51:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e1926142ab0c57cc131de4d8da307e13d9af54d block: 22165377
- current block number: 22437747

## Description

Superchain guardian connected, not full superchain gov.

OP stack DeputyPauser upgrade (see op mainnet for more info).

## Watched changes

```diff
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A) {
    +++ description: None
      values.getModules.0:
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      values.GnosisSafe_modules.0:
+        "0x126a736B18E0a64fBA19D421647A530E327E112C"
      receivedPermissions.2:
+        {"permission":"guard","from":"0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"}
      receivedPermissions.1.from:
-        "0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07"
+        "0x118D04d841B54FC52e56D39371E278EF7815C358"
      receivedPermissions.0.from:
-        "0x118D04d841B54FC52e56D39371E278EF7815C358"
+        "0x95703e0982140D16f8ebA6d158FccEde42f04a4C"
      receivedPermissions.0.via:
+        [{"address":"0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2"},{"address":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B","condition":"not revoked by the Security Council"}]
    }
```

```diff
+   Status: CREATED
    contract LivenessModule (0x0454092516c9A4d636d3CAfA1e82161376C8a748)
    +++ description: used to remove members inactive for 98d while making sure that the threshold remains above 75%. If the number of members falls below 8, the 0x847B5c174615B1B7fDF770882256e2D3E95b9D92 takes ownership of the multisig
```

```diff
+   Status: CREATED
    contract Optimism Guardian Multisig (0x09f7150D8c019BeF34450d6920f6B3608ceFdAf2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyPauseModule (0x126a736B18E0a64fBA19D421647A530E327E112C)
    +++ description: Allows 0x352f1defB49718e7Ea411687E850aA8d6299F7aC, called the deputy pauser, to act on behalf of the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A if set as its Safe module.
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdmin (0x543bA4AADBAb8f9025686Bd03993043599c6fB04)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainProxyAdminOwner (0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OpFoundationUpgradeSafe (0x847B5c174615B1B7fDF770882256e2D3E95b9D92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x95703e0982140D16f8ebA6d158FccEde42f04a4C)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract Optimism Security Council (0xc2819DC788505Aac350142A7A707BF9D03E3Bd03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DeputyGuardianModule (0xc6901F65369FC59fC1B4D6D6bE7A2318Ff38dB5B)
    +++ description: allows the 0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A, called the deputy guardian, to act on behalf of the Gnosis Safe.
```

```diff
+   Status: CREATED
    contract AddressManager (0xdE1FCfB0851916CA5101820A69b13a4E276bd81F)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

## Source code changes

```diff
...0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0.sol} |    0
 ...-0xdE1FCfB0851916CA5101820A69b13a4E276bd81F.sol |  152 +++
 .../ethereum/.flat/DeputyGuardianModule.sol        |  156 +++
 .../superseed/ethereum/.flat/DeputyPauseModule.sol | 1338 ++++++++++++++++++++
 .../superseed/ethereum/.flat/LivenessModule.sol    |  258 ++++
 .../.flat/OpFoundationUpgradeSafe/GnosisSafe.sol   |  953 ++++++++++++++
 .../OpFoundationUpgradeSafe/GnosisSafeProxy.p.sol  |   35 +
 .../Optimism Guardian Multisig/GnosisSafe.sol      |  953 ++++++++++++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 .../.flat/Optimism Security Council/GnosisSafe.sol |  953 ++++++++++++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 .../Proxy.p.sol                                    |    0
 .../SuperchainConfig.sol                           |    0
 .../Proxy.p.sol                                    |  200 +++
 .../SuperchainConfig.sol                           |  477 +++++++
 .../ethereum/.flat/SuperchainProxyAdmin.sol        |  298 +++++
 .../.flat/SuperchainProxyAdminOwner/GnosisSafe.sol |  953 ++++++++++++++
 .../GnosisSafeProxy.p.sol                          |   35 +
 18 files changed, 6831 insertions(+)
```

Generated with discovered.json: 0x3da76880222ea1da4cd6fb562ed87c41d3da7c0d

# Diff at Tue, 29 Apr 2025 08:19:13 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22165377
- current block number: 22165377

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22165377 (main branch discovery), not current.

```diff
    contract AddressManager (0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","description":"set and change address mappings.","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract SuperchainConfig (0x118D04d841B54FC52e56D39371E278EF7815C358) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract OptimismPortal (0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xa9B074B27DE97f492F8F07fD7C213400E4ca5391","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract L2OutputOracle (0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[]},{"permission":"propose","to":"0xB2354BDF5925d03cA06B03a7bD7386Bd685cE814","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract L1StandardBridge (0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD"}]}]
    }
```

Generated with discovered.json: 0x6b8f47c6dd67058b5e18d28b4430bc59133b6bcf

# Diff at Mon, 31 Mar 2025 07:55:13 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 22165377

## Description

Initial discovery: standard OP stack without proof system (conduit) and unused dispute game contracts.

## Initial discovery

```diff
+   Status: CREATED
    contract AddressManager (0x0a1B34aA2047AD1AbEF8aC085b1a7802Ed9dbCF0)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x118D04d841B54FC52e56D39371E278EF7815C358)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x2c2150aa5c75A24fB93d4fD2F2a895D618054f07)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x3a30AEd8fa7717aC2D8454D82c125cF6B875061a)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x42d27eEA1AD6e22Af6284F609847CB3Cd56B9c64)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x484529223d68a0Cf85902Bf5E781394f0D0f837C)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x525a2744134805516a45B8abb6Aa0aA1dA3809F6)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x693A0F8854F458D282DE3C5b69E8eE5EEE8aA949)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x8b0576E39F1233679109F9b40cFcC2a7E0901Ede)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OpFoundationOperationsSafe (0x9BA6e03D8B90dE867373Db8cF1A58d2F7F006b3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xA99f82730e68968a78AA21522FC7eb90DB76D8Cb)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xF3b7697c9C0CbdE923f34991F2D19cC1c66612bD)
    +++ description: None
```

