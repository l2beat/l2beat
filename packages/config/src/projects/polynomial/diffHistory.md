Generated with discovered.json: 0xadb77b3abd65844084e4d48539d0b1f145b9dc7b

# Diff at Mon, 14 Dec 2026 17:53:11 GMT:

- id: e861e10a
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1784563615
- current timestamp: 1784563615

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (eth:0x027b8405077e4C8de33E31Ca2EF7ceE97a8D4a3b) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        ["eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8","eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","eth:0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714","eth:0x6463dEE3828677F6270d83d45408044fc5eDB908","eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819"]
    }
```

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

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
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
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
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"]
    }
```

```diff
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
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
    contract L1ERC721Bridge (eth:0xD5890BBAFaFdce942597757385E55174569e8d1A) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xb6013e251591003f2d3d2f072fb48f76e3462bcb

# Diff at Fri, 16 Oct 2026 09:37:49 GMT:

- id: a1ac40cd
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1784563615
- current timestamp: 1784563615

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AddressManager (eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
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
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x568d4c0323b6a6a8fab6bd924a2fd8edbe4d938f

# Diff at Sun, 04 Oct 2026 05:55:35 GMT:

- id: 49f46000
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1784563615
- current timestamp: 1784563615

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x73534f38cf043447a6475d96d1d66189fe4de223

# Diff at Tue, 29 Sep 2026 17:46:58 GMT:

- id: fc4e91c5
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1784563615
- current timestamp: 1784563615

## Description

Config: add the DisputeGameFactory owner permission to the shared templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

Generated with discovered.json: 0x1111b433e7ead7e5b0722dfdc801ec68e7d4c64e

# Diff at Wed, 23 Sep 2026 05:48:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1784563615
- current timestamp: 1784563615

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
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
    }
```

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
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
    }
```

```diff
    EOA (eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135) {
    +++ description: None
      receivedPermissions.4.role:
-        ".$admin"
+        "admin"
      receivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract AddressManager (eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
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
    }
```

```diff
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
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
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      directlyReceivedPermissions.4.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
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
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
    }
```

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x6baf559517c01f91b44d2f879e94fea98c88ca51

# Diff at Mon, 21 Sep 2026 11:24:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1784563615
- current timestamp: 1784563615

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) [opstack/OptimismPortal2] {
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
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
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
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) [opstack/L1CrossDomainMessenger] {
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
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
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
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819) [opstack/DelayedWETH] {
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
    contract ProxyAdmin (eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xeca506c5a5f13f16018c5cd99db9b4bd5750d1ef

# Diff at Fri, 18 Sep 2026 10:24:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1784563615
- current timestamp: 1784563615

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784563615 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (eth:0x027b8405077e4C8de33E31Ca2EF7ceE97a8D4a3b) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) [opstack/OptimismPortal2] {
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
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      critical:
+        true
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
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
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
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
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

Generated with discovered.json: 0x3460b22f954a71d4848f4412f3ab116feefbf8d4

# Diff at Mon, 20 Jul 2026 16:08:17 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@ab4290b6bc5b6a34b8b091245cd07a7a94441102 block: 1769513683
- current timestamp: 1784563615

## Description

Two changes. **proxyAdminOwner** transferred from Conduit Multisig 1 (`0x4a49…A746`, 4-of-N Safe) to an EOA (`0x1b99…6135`) across all nine upgradeable core contracts (OptimismPortal2, AnchorStateRegistry, L1CrossDomainMessenger, L1StandardBridge, ProxyAdmin, SystemConfig, DelayedWETH, L1ERC721Bridge, DisputeGameFactory) — upgrade authority is now single-EOA. Conduit Multisig 1 (shared with snaxchain, superlumio and other Conduit chains) also rotated: 1 signer added, 4 removed, threshold 4/13 → 4/10. Separately, shared Conduit SuperchainConfig upgraded 2.4.0 → 2.4.2 ([diff](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xE4F9779ab53070a55db24dFAeFf9AF147c6ED550)), no behavioral change.

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.$pastUpgrades.9:
+        ["2026-06-05T13:50:59.000Z","0x3351e21ac07a3b26a92aa87721466248e1d279c1ba5c3c5f3982b17319b9a603",["eth:0x2EafCf37B0FC8bAcbe1D14B54c853b3EDc38d485"]]
      values.$pastUpgrades.10:
+        ["2026-06-05T13:54:23.000Z","0x682c6f887580f3865ca4d17241bb4b7aaae5d4223a6ee673010cfc5147571d4f",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        9
+        11
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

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

```diff
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
      values.owner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract Conduit Multisig 1 (eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xcdC931935768c0562AfE989A366a3Dc4d52F4853"
      values.$members.1:
-        "eth:0x381624F7912BddD83dc67c6C53Ef6FE61B87Cf07"
      values.$members.4:
-        "eth:0x65D1d44B8B2fE15d45A03708E0835C7E98a56007"
      values.$members.8:
-        "eth:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.9:
-        "eth:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.multisigThreshold:
-        "4 of 13 (31%)"
+        "4 of 10 (40%)"
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C","description":"set and change address mappings.","role":".owner","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"eth:0x36725a5e0040deB7C697d46C0e24390702b202e0","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.7:
-        {"permission":"upgrade","from":"eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","role":".$admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.9:
-        {"permission":"upgrade","from":"eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.10:
-        {"permission":"upgrade","from":"eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.11:
-        {"permission":"upgrade","from":"eth:0xD5890BBAFaFdce942597757385E55174569e8d1A","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.12:
-        {"permission":"upgrade","from":"eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      directlyReceivedPermissions.0:
-        {"permission":"act","from":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","role":".owner"}
    }
```

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xD5890BBAFaFdce942597757385E55174569e8d1A) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.proxyAdminOwner:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x1b99D8a4CE6883FA9Fc3538Ea518a4628aaC6135"
    }
```

## Source code changes

```diff
.../SuperchainConfig/SuperchainConfig.sol          | 34 ++++++++++++++++++----
 1 file changed, 28 insertions(+), 6 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769513683 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (eth:0x027b8405077e4C8de33E31Ca2EF7ceE97a8D4a3b) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x284eddae8c2726c3558d3ce1656fcd222947612b13d4d440519d6a82fc68acec"
+        "0x23375b62bc80656613e6e37217856dbef4aa805d14edc5827ca5e26e87cf4af4"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) [opstack/OptimismPortal2] {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
+        "0x3e7e2cb08ba995795937c9c2e8ea9d0e4d2e2de852f389055073384d5f79c59d"
      usedTypes.0.arg.621:
+        "AggregateVerifier"
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
    }
```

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
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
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
    contract AddressManager (eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
    }
```

```diff
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x0114d3af66179d6404d14360203dc6bcf404f23e2db4ee1b5848e923e131bc00"
+        "0xcacd38e7b52353ad3463da40b7e7a29b028f95500a82590d2b8f8ffd26b83f6d"
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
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
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
+        "0xaa1b3bedab4e63198240e9dea4503f0e615e4d18a545961c9f11b72143279fbc"
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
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
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
      deployerAddress:
+        "eth:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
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
    contract L1ERC721Bridge (eth:0xD5890BBAFaFdce942597757385E55174569e8d1A) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
+        "0x1f65fda230b6d0df44e466b06418b2e12a401ef82c07521ad18d2f4ae6c70fb2"
      deployerAddress:
+        "eth:0x0cCbFB59aD4e76bcC00105a38D9fdF1434e07E0d"
    }
```

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
+        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
      deployerAddress:
+        "eth:0x0a1C5E42e423fab63746d375B84d3Fe4cAf9b513"
    }
```

Generated with discovered.json: 0x4236770e7de2863f80190304cb25f9184e264de5

# Diff at Tue, 09 Jun 2026 12:43:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1769513683
- current timestamp: 1769513683

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769513683 (main branch discovery), not current.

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
    EOA  (eth:0x67a44CE38627F46F20b1293960559eD85Dd194F1) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xa3902709eb4ca8b13e0cc2fe3b032eaebaecde75

# Diff at Fri, 13 Feb 2026 11:33:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1769513683
- current timestamp: 1769513683

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769513683 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) {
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

Generated with discovered.json: 0x7a84145360a56c52d180c64618e57068c30019a2

# Diff at Tue, 27 Jan 2026 11:37:25 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@01c924f177b66fde012756076e94adb03520b757 block: 1768990273
- current timestamp: 1769513683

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

Generated with discovered.json: 0x1b8ba60b841e03449107ce759e1f4e0645ed1e34

# Diff at Wed, 21 Jan 2026 10:12:18 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@a72aa7d50f1dddc0c7a6eae7f60679fc94e4eabf block: 1768566190
- current timestamp: 1768990273

## Description

Upgraded to op-contracts v1.8.0-rc.4 (isthmus). Major version upgrades: OptimismPortal2 3.14.0 → 5.1.1, SystemConfig 2.5.0 → 3.11.0, L1CrossDomainMessenger 2.6.0 → 2.11.0, L1StandardBridge 2.3.0 → 2.8.0, L1ERC721Bridge 2.4.0 → 2.9.0, DisputeGameFactory 1.0.1 → 1.3.0. New dispute game infrastructure deployed with MIPS64, PermissionedDisputeGame, DelayedWETH, and AnchorStateRegistry at new addresses. SystemConfig maximumGasLimit increased from 200M to 500M.

Also added new member to Conduit Multisig 1 (now 4/12).

## Watched changes

```diff
    contract OptimismPortal2 (eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
+        "0xec3fef2865ee3bd465fea37851bfc490f143eba36d1e45d220832d39770aa8f2"
      values.$implementation:
-        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
+        "eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"
      values.$pastUpgrades.7:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x381E729FF983FA4BCEd820e7b922d79bF653B999"]]
      values.$pastUpgrades.8:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202"]]
      values.$upgradeCount:
-        7
+        9
      values.respectedGameTypeUpdatedAt:
-        1753369799
+        1768924007
      values.version:
-        "3.14.0"
+        "5.1.1"
      values.anchorStateRegistry:
+        "eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8"
      values.ethLockbox:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4:
-        "OptimismPortal2"
      implementationNames.eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202:
+        "OptimismPortal2"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
+        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
      values.$implementation:
-        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
+        "eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"
      values.$pastUpgrades.8:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x22D12E0FAebD62d429514A65EBAe32dd316c12D6"]]
      values.$pastUpgrades.9:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0"]]
      values.$upgradeCount:
-        8
+        10
      values.version:
-        "2.6.0"
+        "2.11.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      implementationNames.eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xb686F13AfF1e427a1f993F29ab0F2E7383729FE0:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract L1StandardBridge (eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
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
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      implementationNames.eth:0x0b09ba359A106C9ea3b181CBc5F394570c7d2a7A:
-        "L1StandardBridge"
      implementationNames.eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A:
+        "L1StandardBridge"
    }
```

```diff
    contract ProxyAdmin (eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8","role":"admin"}
      directlyReceivedPermissions.5.from:
-        "eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B"
+        "eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819"
      directlyReceivedPermissions.7:
-        {"permission":"upgrade","from":"eth:0xC43CE3B52f6C5A086f8468F0730c15151c7d732b","role":"admin"}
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
-        {"permission":"challenge","from":"eth:0x7C54ef577132b3A82c229372CC505DFC8B705955","role":".challenger"}
      receivedPermissions.4:
-        {"permission":"interact","from":"eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.10.from:
-        "eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B"
+        "eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819"
      receivedPermissions.12:
-        {"permission":"upgrade","from":"eth:0xC43CE3B52f6C5A086f8468F0730c15151c7d732b","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
    }
```

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
+        "0x09e12b8c0307a4da75a8b84ed7c88ced81e386ec09025ec5b36873b4f69614d0"
      values.$implementation:
-        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
+        "eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"
      values.$pastUpgrades.8:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x2bFE4A5Bd5A41e9d848d843ebCDFa15954e9A557"]]
      values.$pastUpgrades.9:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED"]]
      values.$upgradeCount:
-        8
+        10
      values.DISPUTE_GAME_FACTORY_SLOT:
-        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.getAddresses.disputeGameFactory:
-        "eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f"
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
+        8008
      values.minBaseFee:
+        0
      values.paused:
+        false
      values.proxyAdmin:
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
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
-   Status: DELETED
    contract DelayedWETH (eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
    EOA  (eth:0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"propose","from":"eth:0x7C54ef577132b3A82c229372CC505DFC8B705955","role":".proposer"}]
    }
```

```diff
-   Status: DELETED
    contract PermissionedDisputeGame (eth:0x7C54ef577132b3A82c229372CC505DFC8B705955)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
    contract OptimismMintableERC20Factory (eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
+        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
      values.$implementation:
-        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
+        "eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"
      values.$pastUpgrades.5:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x8ee6fB13c6c9a7e401531168E196Fbf8b05cEabB"]]
      values.$upgradeCount:
-        5
+        6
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
-   Status: DELETED
    contract AnchorStateRegistry (eth:0xC43CE3B52f6C5A086f8468F0730c15151c7d732b)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
    contract L1ERC721Bridge (eth:0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
+        "0x75cd470a9d1c1afc343b599b1c14731f55bb36fe8a4e844ddb88a0b791918795"
      values.$implementation:
-        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
+        "eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"
      values.$pastUpgrades.7:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x7f1d12fB2911EB095278085f721e644C1f675696"]]
      values.$pastUpgrades.8:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9"]]
      values.$upgradeCount:
-        7
+        9
      values.version:
-        "2.4.0"
+        "2.9.0"
      values.initVersion:
+        3
      values.proxyAdmin:
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.proxyAdminOwner:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.systemConfig:
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      implementationNames.eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013:
-        "L1ERC721Bridge"
      implementationNames.eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9:
+        "L1ERC721Bridge"
    }
```

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x85ca17941ef36ac6b28a4f8f89803d0d41ef419c47586dcd3acdb47ee9617285"
+        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
      values.$implementation:
-        "eth:0x4bbA758F006Ef09402eF31724203F316ab74e4a0"
+        "eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"
      values.$pastUpgrades.2:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x33D1e8571a85a538ed3D5A4d88f46C112383439D"]]
      values.$pastUpgrades.3:
+        ["2026-01-20T15:46:47.000Z","0xca55575637f7a44617159165dfa61af4921f9470e5a5dcaa35ca602497f83a5a",["eth:0x74Fac1D45B98bae058F8F566201c9A81B85C7D50"]]
      values.$upgradeCount:
-        2
+        4
+++ severity: HIGH
      values.gameImpls.1:
-        "eth:0x7C54ef577132b3A82c229372CC505DFC8B705955"
+        "eth:0x027b8405077e4C8de33E31Ca2EF7ceE97a8D4a3b"
      values.version:
-        "1.0.1"
+        "1.3.0"
      values.initVersion:
+        1
      values.proxyAdmin:
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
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
    contract MIPS (eth:0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0x027b8405077e4C8de33E31Ca2EF7ceE97a8D4a3b)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x0df4Aa3C6CCCd0efdDC37324BC251511ff6034F8)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x6463dEE3828677F6270d83d45408044fc5eDB908)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x6b18508c693b9c45A23eAf382E07ADd81D4d4819)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    | 418 ++++++++-
 .../DelayedWETH/DelayedWETH.sol                    | 406 ++++++---
 .../DisputeGameFactory/DisputeGameFactory.sol      | 297 ++++++-
 .../L1CrossDomainMessenger.sol                     | 377 +++++++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              | 313 ++++++-
 .../L1StandardBridge/L1StandardBridge.sol          | 313 ++++++-
 .../{.flat@1768566190 => .flat}/MIPS.sol           | 622 +++++++------
 .../OptimismMintableERC20Factory.sol               |   4 +-
 .../OptimismPortal2/OptimismPortal2.sol            | 966 +++++++++++++--------
 .../PermissionedDisputeGame.sol                    | 142 ++-
 .../SystemConfig/SystemConfig.sol                  | 495 ++++++++---
 11 files changed, 3346 insertions(+), 1007 deletions(-)
```

Generated with discovered.json: 0x97baa1a62a8d177a297073c4e64295491bea72fa

# Diff at Fri, 16 Jan 2026 12:24:23 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5858fbf220b5dda1ab2a19f029fdd9eb700ca7fa block: 1768222400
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

Generated with discovered.json: 0x1ee5a2e9d41024cc06e028c8d37d0eca093ba137

# Diff at Mon, 12 Jan 2026 12:54:24 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@557c7b7c85b0fdc7328c16902e8eb6d003abcbf3 block: 1765960454
- current timestamp: 1768222400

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

Generated with discovered.json: 0xb7c335382728b7802861ff0d7a4eb8656ee5ebd7

# Diff at Wed, 17 Dec 2025 08:36:05 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@8e3e624ee8b25c3a6106ebb6a5295b78f99241f8 block: 1765550938
- current timestamp: 1765960454

## Description

gas pricing changes.

## Watched changes

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.blobbasefeeScalar:
-        611590
+        1014213
    }
```

Generated with discovered.json: 0x5db3262188d8103e81401ac639b06513ae26fb63

# Diff at Fri, 12 Dec 2025 16:20:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1764933823
- current timestamp: 1765550938

## Description

Added game 42 to template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764933823 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) {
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

Generated with discovered.json: 0xb21ff1d623f14da38108b671b72326baa83d7b64

# Diff at Fri, 05 Dec 2025 11:25:01 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@1edf3e71cea32596658a3ea017cea9df6408b77c block: 1760513403
- current timestamp: 1764933823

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

Generated with discovered.json: 0x2dd4b7f8228b76339b3887fe6e17f5c112710ff7

# Diff at Tue, 04 Nov 2025 11:33:55 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1760513403
- current timestamp: 1760513403

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760513403 (main branch discovery), not current.

```diff
    contract PermissionedDisputeGame (eth:0x7C54ef577132b3A82c229372CC505DFC8B705955) {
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

Generated with discovered.json: 0xdb6599a7a4bb5f991808ca38dfed9e4ef03a8111

# Diff at Wed, 15 Oct 2025 07:31:15 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@492b484b76961400bbb60fa56472491fa8240f3d block: 1759480952
- current timestamp: 1760513403

## Description

increased gas limit.

## Watched changes

```diff
    contract SystemConfig (eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        40000000
+        50000000
    }
```

Generated with discovered.json: 0x44eb9110a957c32bdc0323954ed2d347e3f1b5e2

# Diff at Fri, 03 Oct 2025 08:43:42 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1756214657
- current timestamp: 1759480952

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

Generated with discovered.json: 0x91fdea2aaf56e156543fe6ef4d4e4318aa6fc9cc

# Diff at Mon, 15 Sep 2025 09:50:31 GMT:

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
    contract DisputeGameFactory (eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.gameImpls.2:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.gameImpls.3:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0x67f72dacd94e766205137ad1c0026a7bac73ca5e

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x3cd5f8d919077e3ef51bb52027cad91c4f5ccb3a

# Diff at Tue, 26 Aug 2025 13:32:21 GMT:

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

Generated with discovered.json: 0x8e694ab178aeb24b44ea9a645ec5d696ae624ab9

# Diff at Tue, 12 Aug 2025 14:42:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1754910913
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

Generated with discovered.json: 0x768aa559d4e3d3c366b5aff4c9f6e88020bc1147

# Diff at Mon, 11 Aug 2025 11:15:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@32817e35c9fe0ba1a1c24a734c37d91068b1565d block: 1753457219
- current timestamp: 1754910913

## Description

fee changes.

## Watched changes

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.basefeeScalar:
-        80000
+        240000
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        30000000
+        40000000
    }
```

Generated with discovered.json: 0xa6519534083e92138e63ab4b17ebc9d71408269f

# Diff at Fri, 25 Jul 2025 15:49:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@85b717d6efe0c0a7691beb49532a0ce49bb7634a block: 22975746
- current block number: 22997045

## Description

Conduit: Optiportal2 upgrade (permissioned gametype). All contracts are using standard implementations.

absolute prestate: v1.6.0 (cannon64)

standard 3.5; 3.5; 7 finality conf

## Watched changes

```diff
    contract OptimismPortal2 (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      name:
-        "OptimismPortal"
+        "OptimismPortal2"
      template:
-        "opstack/OptimismPortal"
+        "opstack/OptimismPortal2"
      sourceHashes.1:
-        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
+        "0xc483ef9e0a5ec2a0450732e743b3784de0cd3876b8fadfce14c0805a0846d26b"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The OptimismPortal contract is the main entry point to deposit funds from L1 to L2. It also allows to prove and finalize withdrawals. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
      values.$implementation:
-        "eth:0x2D778797049FE9259d947D1ED8e5442226dFB589"
+        "eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"
      values.$pastUpgrades.3:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.4:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0xe2F826324b2faf99E513D16D266c3F80aE87832B"]]
      values.$pastUpgrades.5:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x2D7e764a0D9919e16983a46595CfA81fc34fa7Cd"]]
      values.$pastUpgrades.6:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0xB443Da3e07052204A02d630a8933dAc05a0d6fB4"]]
      values.$upgradeCount:
-        3
+        7
      values.GUARDIAN:
-        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.L2_ORACLE:
-        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      values.l2Oracle:
-        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      values.SYSTEM_CONFIG:
-        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      values.version:
-        "2.5.0"
+        "3.14.0"
      values.disputeGameFactory:
+        "eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f"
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
+        1753369799
      implementationNames.eth:0x2D778797049FE9259d947D1ED8e5442226dFB589:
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
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0x03bcdc719cb7bd0a1377c01bb50b30a6122b308f673b7d7b15a3bb8628e6bd8c"
      values.$implementation:
-        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
+        "eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"
      values.$pastUpgrades.6:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x3eA6084748ED1b2A9B5D4426181F1ad8C93F6231"]]
      values.$pastUpgrades.7:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x5D5a095665886119693F0B41d8DFeE78da033e8B"]]
      values.$upgradeCount:
-        6
+        8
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
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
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
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0xC43CE3B52f6C5A086f8468F0730c15151c7d732b","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","role":".challenger"}
      receivedPermissions.1:
-        {"permission":"challenge","from":"eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","role":".CHALLENGER"}
      receivedPermissions.2:
-        {"permission":"guard","from":"eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC","role":".guardian"}
      receivedPermissions.3.role:
-        ".GUARDIAN"
+        ".challenger"
      receivedPermissions.3.from:
-        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "eth:0x7C54ef577132b3A82c229372CC505DFC8B705955"
      receivedPermissions.3.permission:
-        "guard"
+        "challenge"
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B","description":"can pull funds from the contract in case of emergency.","role":".owner"}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0xC43CE3B52f6C5A086f8468F0730c15151c7d732b","role":"admin","via":[{"address":"eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.14.from:
-        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f"
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0x921de6fc906d159fdcef862d2b9559063f5e7b9b7588fa5f33153360ddf296e7"
      values.$implementation:
-        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"
      values.$pastUpgrades.4:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.5:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$pastUpgrades.6:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x760C48C62A85045A6B69f07F4a9f22868659CbCc"]]
      values.$pastUpgrades.7:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x340f923E5c7cbB2171146f64169EC9d5a9FfE647"]]
      values.$upgradeCount:
-        4
+        8
      values.basefeeScalar:
-        0
+        80000
      values.blobbasefeeScalar:
-        0
+        611590
      values.disputeGameFactory:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f"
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
+        {"l1CrossDomainMessenger":"eth:0x36725a5e0040deB7C697d46C0e24390702b202e0","l1ERC721Bridge":"eth:0xD5890BBAFaFdce942597757385E55174569e8d1A","l1StandardBridge":"eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55","disputeGameFactory":"eth:0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f","optimismPortal":"eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC","optimismMintableERC20Factory":"eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD"}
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
    EOA  (0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"propose","from":"eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","role":".proposer"}
      receivedPermissions.1.role:
-        ".PROPOSER"
+        ".proposer"
      receivedPermissions.1.from:
-        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0x7C54ef577132b3A82c229372CC505DFC8B705955"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x9650b4bba6299e410f01a369a95a2c57e1c3ca35f0d80c13f4f59fc468f370e5"
      values.$implementation:
-        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
+        "eth:0x5493f4677A186f64805fe7317D6993ba4863988F"
      values.$pastUpgrades.4:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x5493f4677A186f64805fe7317D6993ba4863988F"]]
      values.$upgradeCount:
-        4
+        5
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
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0x28669b49da3effd51f0f9424ca9cdd455c5b9327c09a40c65fc06f114a6eb837"
      values.$implementation:
-        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
+        "eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"
      values.$pastUpgrades.5:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x276d3730f219f7ec22274f7263180b8452B46d47"]]
      values.$pastUpgrades.6:
+        ["2025-07-24T15:09:59.000Z","0x9756c32f2b02ee32af90b01ca27a3d830d00e0d89919d4913c77b822639d1982",["eth:0x7aE1d3BD877a4C5CA257404ce26BE93A02C98013"]]
      values.$upgradeCount:
-        5
+        7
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
-   Status: DELETED
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract PreimageOracle (0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract DelayedWETH (0x5d6fa87a7bB1B0Ff073eF6eed3f79FB126a9379B)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (0x7C54ef577132b3A82c229372CC505DFC8B705955)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract AnchorStateRegistry (0xC43CE3B52f6C5A086f8468F0730c15151c7d732b)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (0xe9394679d0f0676E4a2dE99F8ed6B4aCb16c5f0f)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract MIPS (0xF027F4A985560fb13324e943edf55ad6F1d15Dc1)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

## Source code changes

```diff
.../AnchorStateRegistry/AnchorStateRegistry.sol    |  568 +++
 .../ethereum/.flat/AnchorStateRegistry/Proxy.p.sol |  200 +
 .../ethereum/.flat/DelayedWETH/DelayedWETH.sol     |  608 +++
 .../ethereum/.flat/DelayedWETH/Proxy.p.sol         |  200 +
 .../DisputeGameFactory/DisputeGameFactory.sol      | 1482 +++++++
 .../ethereum/.flat/DisputeGameFactory/Proxy.p.sol  |  200 +
 .../L1CrossDomainMessenger.sol                     |  736 +++-
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  418 +-
 .../L1StandardBridge/L1StandardBridge.sol          |  508 ++-
 .../L2OutputOracle/L2OutputOracle.sol => /dev/null |  679 ----
 .../projects/polynomial/ethereum/.flat/MIPS.sol    | 2515 ++++++++++++
 .../OptimismMintableERC20Factory.sol               |   30 +-
 .../OptimismPortal/Proxy.p.sol => /dev/null        |  211 -
 .../OptimismPortal2/OptimismPortal2.sol}           |  926 +++--
 .../OptimismPortal2}/Proxy.p.sol                   |    0
 .../ethereum/.flat/PermissionedDisputeGame.sol     | 4121 ++++++++++++++++++++
 .../polynomial/ethereum/.flat/PreimageOracle.sol   | 1311 +++++++
 .../SystemConfig/SystemConfig.sol                  | 1439 +------
 18 files changed, 13121 insertions(+), 3031 deletions(-)
```

Generated with discovered.json: 0x2fe7558dd0050ff2cf331e189c2136e8852728fb

# Diff at Tue, 22 Jul 2025 15:55:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@83bf55f537ce86d3d1dac9f1a98f31f9169b801f block: 22895948
- current block number: 22975746

## Description

Conduit: Upgrade to known OP stack contracts. (no OptiPortal2 yet).

## Watched changes

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0xd7fe53899c31d6d8e73b6724694736dc3c3c4ebc8f4ddbe989fe9d3dba26692d"
+        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
      values.$implementation:
-        "eth:0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"
+        "eth:0x2D778797049FE9259d947D1ED8e5442226dFB589"
      values.$pastUpgrades.1:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x2D778797049FE9259d947D1ED8e5442226dFB589"]]
      values.$upgradeCount:
-        1
+        3
      values.version:
-        "1.7.2"
+        "2.5.0"
      values.guardian:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.l2Oracle:
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      values.superchainConfig:
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      values.systemConfig:
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      implementationNames.eth:0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5:
-        "OptimismPortal"
      implementationNames.eth:0x2D778797049FE9259d947D1ED8e5442226dFB589:
+        "OptimismPortal"
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xebfb36a18bcaa176678925149b43fdc5f9f943d98a6405ae1cbc26f4c168ff88"
+        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
      values.$implementation:
-        "eth:0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"
+        "eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"
      values.$pastUpgrades.2:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"]]
      values.$pastUpgrades.3:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$pastUpgrades.4:
+        ["2025-07-21T14:55:47.000Z","0x4ca85189e3c217dc2364a3ffaa64337f35ff4f9e435e71c55b6289f90c89fe1d",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.5:
+        ["2025-07-21T14:55:47.000Z","0x4ca85189e3c217dc2364a3ffaa64337f35ff4f9e435e71c55b6289f90c89fe1d",["eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65"]]
      values.$upgradeCount:
-        2
+        6
      values.version:
-        "1.4.1"
+        "2.3.0"
      values.otherMessenger:
+        "eth:0x4200000000000000000000000000000000000007"
      values.paused:
+        false
      values.portal:
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      values.superchainConfig:
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      implementationNames.eth:0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xD3494713A5cfaD3F5359379DfA074E2Ac8C6Fd65:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x79abdbd90460fe2ac0535b5cb7b4c45284322b49a0a090d1c509cdaf35dbc87e"
+        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
      values.$implementation:
-        "eth:0x082AAd9468e3A4b430bA7851a36367D6B471F9B8"
+        "eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF"
      values.version:
-        "1.1.1"
+        "2.1.0"
      values.otherBridge:
+        "eth:0x4200000000000000000000000000000000000010"
      values.paused:
+        false
      values.superchainConfig:
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      implementationNames.eth:0x082AAd9468e3A4b430bA7851a36367D6B471F9B8:
-        "L1StandardBridge"
      implementationNames.eth:0x64B5a5Ed26DCb17370Ff4d33a8D503f0fbD06CfF:
+        "L1StandardBridge"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"challenge","from":"eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","role":".challenger"}
      receivedPermissions.2:
+        {"permission":"guard","from":"eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC","role":".guardian"}
      receivedPermissions.4:
+        {"permission":"guard","from":"eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC","role":".guardian"}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC","role":"admin","via":[{"address":"eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5"}]}
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"eth:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5","role":".owner"}
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x29908eb7685943ff431cd384af851ce36a30997bbad880f9b4385bfc3abb86a2"
+        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
      values.$implementation:
-        "eth:0x69762714C496f76756D7aEbf8b4225F458cDf853"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.1:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0xba2492e52F45651B60B8B38d4Ea5E2390C64Ffb1"]]
      values.$pastUpgrades.3:
+        ["2025-07-21T14:55:47.000Z","0x4ca85189e3c217dc2364a3ffaa64337f35ff4f9e435e71c55b6289f90c89fe1d",["eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$upgradeCount:
-        1
+        4
      values.version:
-        "1.3.1"
+        "2.3.0"
      values.basefeeScalar:
+        0
      values.BATCH_INBOX_SLOT:
+        "0x71ac12829d66ee73d8d95bff50b3589745ce57edae70a3fb111a2342464dc597"
      values.batchInbox:
+        "eth:0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565"
      values.blobbasefeeScalar:
+        0
      values.DISPUTE_GAME_FACTORY_SLOT:
+        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.disputeGameFactory:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      values.gasPayingToken:
+        {"addr_":"eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
+        "Ether"
      values.gasPayingTokenSymbol:
+        "ETH"
      values.isCustomGasToken:
+        false
      values.L1_CROSS_DOMAIN_MESSENGER_SLOT:
+        "0x383f291819e6d54073bc9a648251d97421076bdd101933c0c022219ce9580636"
      values.L1_ERC_721_BRIDGE_SLOT:
+        "0x46adcbebc6be8ce551740c29c47c8798210f23f7f4086c41752944352568d5a7"
      values.L1_STANDARD_BRIDGE_SLOT:
+        "0x9904ba90dde5696cda05c9e0dab5cbaa0fea005ace4d11218a02ac668dad6376"
      values.l1CrossDomainMessenger:
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.l1ERC721Bridge:
+        "eth:0xD5890BBAFaFdce942597757385E55174569e8d1A"
      values.l1StandardBridge:
+        "eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      values.maximumGasLimit:
+        200000000
      values.OPTIMISM_MINTABLE_ERC20_FACTORY_SLOT:
+        "0xa04c5bb938ca6fc46d95553abf0a76345ce3e722a30bf4f74928b8e7d852320c"
      values.OPTIMISM_PORTAL_SLOT:
+        "0x4b6c74f9e688cb39801f2112c14a8c57232a3fc5202e1444126d4bce86eb19ac"
      values.optimismMintableERC20Factory:
+        "eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      values.optimismPortal:
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      values.START_BLOCK_SLOT:
+        "0xa11ee3ab75b40e88a0105e935d17cd36c8faee0138320d776c411291bdbbb19f"
      values.startBlock:
+        20062740
      implementationNames.eth:0x69762714C496f76756D7aEbf8b4225F458cDf853:
-        "SystemConfig"
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"propose","from":"eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","role":".proposer"}
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0xc8aea1ad75944084aeb3dc8b5c63135af405055da6baaffde3ed51e92c91e2eb"
+        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
      values.$implementation:
-        "eth:0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"
+        "eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"
      values.$pastUpgrades.1:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$pastUpgrades.3:
+        ["2025-07-21T14:55:47.000Z","0x4ca85189e3c217dc2364a3ffaa64337f35ff4f9e435e71c55b6289f90c89fe1d",["eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846"]]
      values.$upgradeCount:
-        1
+        4
      values.version:
-        "1.1.1"
+        "1.9.0"
      values.bridge:
+        "eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      implementationNames.eth:0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xE01efbeb1089D1d1dB9c6c8b135C934C0734c846:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x95c690f70db8f82a05347087d704333c180048757ff015d74a5b186c1b6b24ab"
+        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
      values.$implementation:
-        "eth:0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"
+        "eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"
      values.$pastUpgrades.1:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$pastUpgrades.3:
+        ["2025-07-21T14:55:47.000Z","0x4ca85189e3c217dc2364a3ffaa64337f35ff4f9e435e71c55b6289f90c89fe1d",["eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"]]
      values.$pastUpgrades.4:
+        ["2025-07-21T14:55:47.000Z","0x4ca85189e3c217dc2364a3ffaa64337f35ff4f9e435e71c55b6289f90c89fe1d",["eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d"]]
      values.$upgradeCount:
-        1
+        5
      values.version:
-        "1.1.2"
+        "2.1.0"
      values.paused:
+        false
      values.superchainConfig:
+        "eth:0x097f99768A0a4a0A81bAbbCB1ea18193bA9D53cC"
      implementationNames.eth:0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7:
-        "L1ERC721Bridge"
      implementationNames.eth:0xAE2AF01232a6c4a4d3012C5eC5b1b35059caF10d:
+        "L1ERC721Bridge"
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0xcca8986d0789aa489ba57cd234e886bd92cb5a0d477e1f5ae5e6e030e15fb183"
+        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
      values.$implementation:
-        "eth:0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"
+        "eth:0xF243BEd163251380e78068d317ae10f26042B292"
      values.$pastUpgrades.1:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0x6322C2f2D6a4305Fc033754d486A5A067Ee5F9b1"]]
      values.$pastUpgrades.2:
+        ["2025-07-21T14:20:59.000Z","0xd9a40be521e0a167ff82507548e7ff6395c1ae0755ab7bb7b7f55c63832aa0d9",["eth:0xF243BEd163251380e78068d317ae10f26042B292"]]
      values.$upgradeCount:
-        1
+        3
      values.version:
-        "1.3.1"
+        "1.8.0"
+++ severity: HIGH
      values.challenger:
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.finalizationPeriodSeconds:
+        604800
      values.l2BlockTime:
+        2
+++ severity: HIGH
      values.proposer:
+        "eth:0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
      values.submissionInterval:
+        21600
      implementationNames.eth:0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75:
-        "L2OutputOracle"
      implementationNames.eth:0xF243BEd163251380e78068d317ae10f26042B292:
+        "L2OutputOracle"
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
.../L1CrossDomainMessenger.sol                     | 1654 +++++++---------
 .../L1ERC721Bridge/L1ERC721Bridge.sol              |  611 +++---
 .../L1StandardBridge/L1StandardBridge.sol          | 1431 +++++++-------
 .../L2OutputOracle/L2OutputOracle.sol              |  548 ++----
 .../OptimismMintableERC20Factory.sol               |  441 ++++-
 .../OptimismPortal/OptimismPortal.sol              | 1336 +++++--------
 ...0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f.sol} |    0
 ...:0xb4899FF43Ae727B1E9CB19AC44660e4A43Fad0b5.sol |  298 +++
 .../ethereum/.flat/SuperchainConfig/Proxy.p.sol    |  200 ++
 .../.flat/SuperchainConfig/SuperchainConfig.sol    |  477 +++++
 .../SystemConfig/SystemConfig.sol                  | 2034 +++++++++++++++++---
 11 files changed, 5544 insertions(+), 3486 deletions(-)
```

Generated with discovered.json: 0xaa19137278f5fe2910fc2d7211f2772c7a645e59

# Diff at Mon, 14 Jul 2025 12:45:58 GMT:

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
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"
+        "eth:0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"
      values.$pastUpgrades.0.2.0:
-        "0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"
+        "eth:0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"
      values.GUARDIAN:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.L2_ORACLE:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.SYSTEM_CONFIG:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      implementationNames.0x034cbb620d1e0e4C2E29845229bEAc57083b04eC:
-        "Proxy"
      implementationNames.0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5:
-        "OptimismPortal"
      implementationNames.eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC:
+        "Proxy"
      implementationNames.eth:0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565) {
    +++ description: None
      address:
-        "0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565"
+        "eth:0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565"
    }
```

```diff
    EOA  (0x11e2785DCc88FBD03EA71Df324CbbB0A529B88a2) {
    +++ description: None
      address:
-        "0x11e2785DCc88FBD03EA71Df324CbbB0A529B88a2"
+        "eth:0x11e2785DCc88FBD03EA71Df324CbbB0A529B88a2"
    }
```

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      values.owner:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      implementationNames.0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C:
-        "AddressManager"
      implementationNames.eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C:
+        "AddressManager"
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"
+        "eth:0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"
      values.$pastUpgrades.0.2.0:
-        "0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.$pastUpgrades.1.2.0:
-        "0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"
+        "eth:0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.PORTAL:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      values.ResolvedDelegateProxy_addressManager:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      implementationNames.0x36725a5e0040deB7C697d46C0e24390702b202e0:
-        "ResolvedDelegateProxy"
      implementationNames.0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x36725a5e0040deB7C697d46C0e24390702b202e0:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753:
+        "L1CrossDomainMessenger"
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
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
+        "eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0x082AAd9468e3A4b430bA7851a36367D6B471F9B8"
+        "eth:0x082AAd9468e3A4b430bA7851a36367D6B471F9B8"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.MESSENGER:
-        "0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      implementationNames.0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55:
-        "L1ChugSplashProxy"
      implementationNames.0x082AAd9468e3A4b430bA7851a36367D6B471F9B8:
-        "L1StandardBridge"
      implementationNames.eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x082AAd9468e3A4b430bA7851a36367D6B471F9B8:
+        "L1StandardBridge"
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      address:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.addressManager:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      values.owner:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      implementationNames.0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f:
-        "ProxyAdmin"
      implementationNames.eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f:
+        "ProxyAdmin"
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
    EOA  (0x50930d652266EF4127FA3A1906B7Cb9951076628) {
    +++ description: None
      address:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "eth:0x50930d652266EF4127FA3A1906B7Cb9951076628"
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0x69762714C496f76756D7aEbf8b4225F458cDf853"
+        "eth:0x69762714C496f76756D7aEbf8b4225F458cDf853"
      values.$pastUpgrades.0.2.0:
-        "0x69762714C496f76756D7aEbf8b4225F458cDf853"
+        "eth:0x69762714C496f76756D7aEbf8b4225F458cDf853"
      values.batcherHash:
-        "0x67a44CE38627F46F20b1293960559eD85Dd194F1"
+        "eth:0x67a44CE38627F46F20b1293960559eD85Dd194F1"
      values.owner:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.sequencerInbox:
-        "0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565"
+        "eth:0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565"
      values.unsafeBlockSigner:
-        "0x11e2785DCc88FBD03EA71Df324CbbB0A529B88a2"
+        "eth:0x11e2785DCc88FBD03EA71Df324CbbB0A529B88a2"
      implementationNames.0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413:
-        "Proxy"
      implementationNames.0x69762714C496f76756D7aEbf8b4225F458cDf853:
-        "SystemConfig"
      implementationNames.eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413:
+        "Proxy"
      implementationNames.eth:0x69762714C496f76756D7aEbf8b4225F458cDf853:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714) {
    +++ description: None
      address:
-        "0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
+        "eth:0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
    }
```

```diff
    EOA  (0x67a44CE38627F46F20b1293960559eD85Dd194F1) {
    +++ description: None
      address:
-        "0x67a44CE38627F46F20b1293960559eD85Dd194F1"
+        "eth:0x67a44CE38627F46F20b1293960559eD85Dd194F1"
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
    EOA  (0x860e06Fe384D1A3340111e7D142E02642178c053) {
    +++ description: None
      address:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "eth:0x860e06Fe384D1A3340111e7D142E02642178c053"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"
+        "eth:0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"
      values.$pastUpgrades.0.2.0:
-        "0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"
+        "eth:0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"
      values.BRIDGE:
-        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
+        "eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      implementationNames.0x994233366C8E11da5c525AB903c04e7AFB2915bD:
-        "Proxy"
      implementationNames.0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD:
+        "Proxy"
      implementationNames.eth:0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4:
+        "OptimismMintableERC20Factory"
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
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "eth:0xD5890BBAFaFdce942597757385E55174569e8d1A"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"
+        "eth:0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"
      values.$pastUpgrades.0.2.0:
-        "0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"
+        "eth:0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"
      values.messenger:
-        "0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.MESSENGER:
-        "0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      implementationNames.0xD5890BBAFaFdce942597757385E55174569e8d1A:
-        "Proxy"
      implementationNames.0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7:
-        "L1ERC721Bridge"
      implementationNames.eth:0xD5890BBAFaFdce942597757385E55174569e8d1A:
+        "Proxy"
      implementationNames.eth:0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7:
+        "L1ERC721Bridge"
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      values.$admin:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      values.$implementation:
-        "0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"
+        "eth:0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"
      values.$pastUpgrades.0.2.0:
-        "0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"
+        "eth:0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"
      values.CHALLENGER:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "eth:0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      values.PROPOSER:
-        "0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
+        "eth:0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
      implementationNames.0xe512D477Cc89196AF2cE837f6AB8EA30e199f757:
-        "Proxy"
      implementationNames.0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75:
-        "L2OutputOracle"
      implementationNames.eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757:
+        "Proxy"
      implementationNames.eth:0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75:
+        "L2OutputOracle"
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
+   Status: CREATED
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

Generated with discovered.json: 0xcbbd25179c061ade96d817900041deb27d142919

# Diff at Mon, 14 Jul 2025 08:02:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22895948
- current block number: 22895948

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22895948 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x74cc5cdf3cc27e58c6faaf0ca60507566d990df1

# Diff at Fri, 04 Jul 2025 12:19:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22615678
- current block number: 22615678

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22615678 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
+        "eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "eth:0xD5890BBAFaFdce942597757385E55174569e8d1A"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      receivedPermissions.1.from:
-        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.2.from:
-        "ethereum:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "eth:0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      receivedPermissions.3.from:
-        "ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.4.from:
-        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "eth:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.5.from:
-        "ethereum:0x36725a5e0040deB7C697d46C0e24390702b202e0"
+        "eth:0x36725a5e0040deB7C697d46C0e24390702b202e0"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.6.from:
-        "ethereum:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
+        "eth:0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.7.from:
-        "ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.8.from:
-        "ethereum:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "eth:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.9.from:
-        "ethereum:0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "eth:0xD5890BBAFaFdce942597757385E55174569e8d1A"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      receivedPermissions.10.from:
-        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
+        "eth:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
    }
```

```diff
    EOA  (0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "eth:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
    }
```

```diff
    EOA  (0x67a44CE38627F46F20b1293960559eD85Dd194F1) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "eth:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
    }
```

Generated with discovered.json: 0x9f0b70ce8ac2120abbd853d6e486d44287312fc8

# Diff at Mon, 16 Jun 2025 08:42:41 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22615678
- current block number: 22615678

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22615678 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413","role":"admin"}
      directlyReceivedPermissions.6.from:
-        "ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "ethereum:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "ethereum:0xD5890BBAFaFdce942597757385E55174569e8d1A"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      directlyReceivedPermissions.3.from:
-        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "ethereum:0x36725a5e0040deB7C697d46C0e24390702b202e0"
    }
```

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413","role":"admin","via":[{"address":"ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.9.from:
-        "ethereum:0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "ethereum:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.8.from:
-        "ethereum:0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "ethereum:0xD5890BBAFaFdce942597757385E55174569e8d1A"
      receivedPermissions.7.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.7.from:
-        "ethereum:0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.7.role:
-        "admin"
+        ".GUARDIAN"
      receivedPermissions.7.via:
-        [{"address":"ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.6.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.6.from:
-        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      receivedPermissions.6.role:
-        ".GUARDIAN"
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"ethereum:0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.5.from:
-        "ethereum:0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.4.from:
-        "ethereum:0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "ethereum:0x36725a5e0040deB7C697d46C0e24390702b202e0"
    }
```

Generated with discovered.json: 0xfdfd708eb52c09aec617e336b770fa9e7714af02

# Diff at Mon, 02 Jun 2025 08:02:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2fee84b782a329885c84742cf9cf43143842a2d5 block: 22046074
- current block number: 22615678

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

Generated with discovered.json: 0xda8733eb03a1d95163f7407d8612482a0e6c748e

# Diff at Fri, 30 May 2025 07:12:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22046074
- current block number: 22046074

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22046074 (main branch discovery), not current.

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xa5107f363f7833b0a07a44ef1013d356ed4da480

# Diff at Fri, 23 May 2025 09:41:02 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22046074
- current block number: 22046074

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22046074 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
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
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.9.role:
+        ".GUARDIAN"
      receivedPermissions.8.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.8.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.8.via:
+        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.7.from:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.from:
-        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.4.via:
+        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.3.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.2.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.2.role:
+        ".CHALLENGER"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714) {
    +++ description: None
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0x67a44CE38627F46F20b1293960559eD85Dd194F1) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

Generated with discovered.json: 0x3d5657196566d4b1c92a508535ca9a65f8bab689

# Diff at Tue, 29 Apr 2025 08:19:09 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22046074
- current block number: 22046074

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22046074 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","description":"set and change address mappings.","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x67a44CE38627F46F20b1293960559eD85Dd194F1","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[]},{"permission":"propose","to":"0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714","via":[]},{"permission":"upgrade","to":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}]
    }
```

Generated with discovered.json: 0x210d85a7e40c58451713628fdfb7a2a306bf7e20

# Diff at Thu, 27 Mar 2025 11:14:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 22046074
- current block number: 22046074

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22046074 (main branch discovery), not current.

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x9056e417079aa35647e5a185dbe2a6925ecc07e1

# Diff at Tue, 18 Mar 2025 08:13:36 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 22046074
- current block number: 22046074

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22046074 (main branch discovery), not current.

```diff
    contract Conduit Multisig 1 (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      name:
-        "ConduitMultisig"
+        "Conduit Multisig 1"
    }
```

Generated with discovered.json: 0x890c28ac69fe4006011013ba924c4862dbce99ee

# Diff at Fri, 14 Mar 2025 15:41:30 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@002bac09dea3b1154ecc36736323fb7552478ce4 block: 21637083
- current block number: 22046074

## Description

Conduit MS changes.

## Watched changes

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.9:
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.8:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.7:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.6:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.5:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.4:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
      values.$members.3:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.2:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.1:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.$members.0:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0xa310b626d5fdf5ed0d018379e5c9f124dddc1871

# Diff at Tue, 04 Mar 2025 11:26:10 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21637083
- current block number: 21637083

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x56078e2c69ebccefe7d8500da988c02544a4f6c5

# Diff at Tue, 04 Mar 2025 10:39:39 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21637083
- current block number: 21637083

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        20062740
    }
```

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        20062740
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        20062740
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        20062740
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      sinceBlock:
+        20062740
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      sinceBlock:
+        16990669
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        20062740
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        20062740
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        20062740
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        20062740
    }
```

Generated with discovered.json: 0x7799def72515a1cfef728ab018d2429751196a30

# Diff at Wed, 26 Feb 2025 10:32:58 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21637083
- current block number: 21637083

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x0fc3fe221194a13ce3ff6e4b80cf8d3035f4b2e7

# Diff at Fri, 21 Feb 2025 14:10:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21637083
- current block number: 21637083

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xb0e93745abbf0a94760d69df29f6fa87686e4c24

# Diff at Fri, 21 Feb 2025 08:59:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21637083
- current block number: 21637083

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

Generated with discovered.json: 0x8a008485106defa8b655860a3423ae8bbeb225f9

# Diff at Mon, 10 Feb 2025 19:04:27 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21637083
- current block number: 21637083

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xc8ce0dd3adfb802852803412282b08172b30e068

# Diff at Tue, 04 Feb 2025 12:31:53 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21637083
- current block number: 21637083

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.2.from:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      receivedPermissions.2.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "set and change address mappings."
      receivedPermissions.2.via:
+        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x2d2bcf7a32542a25614b50e78c13fb4c0e49b7b5

# Diff at Mon, 20 Jan 2025 11:09:55 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21637083
- current block number: 21637083

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21637083 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
    }
```

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.6.target:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      directlyReceivedPermissions.6.from:
+        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      directlyReceivedPermissions.5.target:
-        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
      directlyReceivedPermissions.5.from:
+        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
      directlyReceivedPermissions.4.target:
-        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      directlyReceivedPermissions.4.from:
+        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      directlyReceivedPermissions.3.target:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      directlyReceivedPermissions.3.from:
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      directlyReceivedPermissions.2.target:
-        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      directlyReceivedPermissions.2.from:
+        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      directlyReceivedPermissions.1.target:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      directlyReceivedPermissions.1.from:
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      directlyReceivedPermissions.0.target:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      directlyReceivedPermissions.0.from:
+        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.9.target:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      receivedPermissions.9.from:
+        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      receivedPermissions.8.target:
-        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
      receivedPermissions.8.from:
+        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
      receivedPermissions.7.target:
-        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.7.from:
+        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.6.target:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.6.from:
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.5.target:
-        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      receivedPermissions.5.from:
+        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      receivedPermissions.4.target:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.4.from:
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.3.target:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.3.from:
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.2.target:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.2.from:
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.1.target:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      receivedPermissions.1.from:
+        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      receivedPermissions.0.target:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      receivedPermissions.0.from:
+        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      directlyReceivedPermissions.0.target:
-        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
      directlyReceivedPermissions.0.from:
+        "0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.1.target:
-        "0x67a44CE38627F46F20b1293960559eD85Dd194F1"
      issuedPermissions.1.to:
+        "0x67a44CE38627F46F20b1293960559eD85Dd194F1"
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.1.target:
-        "0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
      issuedPermissions.1.to:
+        "0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714"
      issuedPermissions.0.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
      issuedPermissions.0.to:
+        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
    }
```

Generated with discovered.json: 0x90115d93e0e02589b8eb70911a55436770d3794c

# Diff at Thu, 16 Jan 2025 12:36:54 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b471de2d691e0c6d99ad89859efde79edd3d4dfb block: 21078675
- current block number: 21637083

## Description

ConduitMultisig signer changes.

## Watched changes

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.8:
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.7:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.6:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.5:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.4:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.3:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
      values.$members.2:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.1:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.0:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0xd9f131009e6a4bacb1cb60f29aaa03cbe6a2d633

# Diff at Wed, 08 Jan 2025 09:05:22 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21078675
- current block number: 21078675

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21078675 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0xdbd046e69cd57dfd09e820644f0796bc047fa024

# Diff at Fri, 01 Nov 2024 12:10:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21078675
- current block number: 21078675

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21078675 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.2.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.5.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xa9f8cc8e5ec6fbe7fe5f0396bb51b428094a068d

# Diff at Wed, 30 Oct 2024 13:12:28 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a8a53530022c6c5edd257c3682a3e7f80d0c550 block: 20769371
- current block number: 21078675

## Description

Conduit MS: Signer added.

## Watched changes

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      values.$members.7:
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.6:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.5:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.4:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.3:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.2:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
      values.$members.1:
-        "0xF0B77EaE7F2dabCC2571c7418406A0dCA3afA4f0"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.0:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "4 of 8 (50%)"
    }
```

Generated with discovered.json: 0xf1a9c2cfa4d9f4311267754c910ea07ebc49fa3f

# Diff at Tue, 29 Oct 2024 13:15:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x258c6375643bb22319a4536e64e745425cdf8dfd

# Diff at Mon, 21 Oct 2024 12:47:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      descriptions:
-        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
      description:
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

Generated with discovered.json: 0x4a614b8a6b55ef6e3b89ce0c39afdec6149e8c26

# Diff at Mon, 21 Oct 2024 11:09:11 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.0.2:
+        ["0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"]
      values.$pastUpgrades.0.1:
-        ["0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"]
+        "0xf12791da1d11a2b87575774a027826957ad4adba2d002ca0c89e7ee1118f5e89"
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.1.2:
+        ["0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"]
      values.$pastUpgrades.1.1:
-        ["0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"]
+        "0xaf64e93b029c67311d29035141e9de4f69458cfee2a9c4a6ba55a31e2599a130"
      values.$pastUpgrades.0.2:
+        ["0x36725a5e0040deB7C697d46C0e24390702b202e0"]
      values.$pastUpgrades.0.1:
-        ["0x36725a5e0040deB7C697d46C0e24390702b202e0"]
+        "0x0803101449ba74f109136ceb6201506711153e210e093ee344d4f05f6e5b210e"
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0x69762714C496f76756D7aEbf8b4225F458cDf853"]
      values.$pastUpgrades.0.1:
-        ["0x69762714C496f76756D7aEbf8b4225F458cDf853"]
+        "0x245f6f1b228887468a7cff0a36d5abe87fbda0b4895755d418b08c2c68d1c815"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades.0.2:
+        ["0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"]
      values.$pastUpgrades.0.1:
-        ["0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"]
+        "0x0432275b8939313183d44f7fe9bc2554891ba7563d67204cbe3b6315feee30d3"
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.0.2:
+        ["0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"]
      values.$pastUpgrades.0.1:
-        ["0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"]
+        "0xeca62b15210fcd18a1148b0c731bf7b125bcd3942fa55a1214e3adf5d58b204a"
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.0.2:
+        ["0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"]
      values.$pastUpgrades.0.1:
-        ["0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"]
+        "0x0dc8e21d46c383b8cfdfd27ccd8fab7bb8943c329ebb2464d67752ce68e93dad"
    }
```

Generated with discovered.json: 0xa3715b5f52e78ddefcbe7814ba9fb08083cf4682

# Diff at Wed, 16 Oct 2024 11:39:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.via.0:
-        {"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      roles:
-        ["Challenger","Guardian"]
      receivedPermissions.9:
+        {"permission":"upgrade","target":"0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","target":"0xD5890BBAFaFdce942597757385E55174569e8d1A","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.7.target:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.6.target:
-        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.5.target:
-        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      receivedPermissions.5.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.4.target:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.3.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.3.target:
-        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.3.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.3.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.2.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.2.target:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.2.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.2.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.target:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "set and change address mappings."
      receivedPermissions.1.via:
+        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.0.permission:
-        "configure"
+        "challenge"
      receivedPermissions.0.target:
-        "0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C"
+        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
      receivedPermissions.0.description:
-        "set and change address mappings."
      receivedPermissions.0.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x4a4962275DF8C60a80d3a25faEc5AA7De116A746"
+        "0x67a44CE38627F46F20b1293960559eD85Dd194F1"
      issuedPermissions.1.via.0:
-        {"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0x5DA28F0186051a9F7b9eE2553FFdc165EB0A6714","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.via.0:
-        {"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}
    }
```

Generated with discovered.json: 0xe19367e92719985ccbeb09ef903db10b4fcdd642

# Diff at Mon, 14 Oct 2024 10:54:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0xd7fe53899c31d6d8e73b6724694736dc3c3c4ebc8f4ddbe989fe9d3dba26692d"]
    }
```

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xdc86a850f11dc2b5c0472a05d0e3c14f239baf2c3b1ab19631591b0827985380"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b","0xebfb36a18bcaa176678925149b43fdc5f9f943d98a6405ae1cbc26f4c168ff88"]
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31","0x79abdbd90460fe2ac0535b5cb7b4c45284322b49a0a090d1c509cdaf35dbc87e"]
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x29908eb7685943ff431cd384af851ce36a30997bbad880f9b4385bfc3abb86a2"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0xc8aea1ad75944084aeb3dc8b5c63135af405055da6baaffde3ed51e92c91e2eb"]
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0x95c690f70db8f82a05347087d704333c180048757ff015d74a5b186c1b6b24ab"]
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x2cdcfef705094aaac53d507bad64d27b48ea5a9c11a7fadffacc192aab7a823f","0xcca8986d0789aa489ba57cd234e886bd92cb5a0d477e1f5ae5e6e030e15fb183"]
    }
```

Generated with discovered.json: 0x2ecd519f5503cd771ac3d9c92569063324b2e95c

# Diff at Wed, 09 Oct 2024 13:10:29 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x1629d1eb875b16a698b94a9c9df55514a4e61ac8

# Diff at Tue, 01 Oct 2024 10:54:19 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20769371
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20769371 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades:
+        [["2024-06-10T16:52:23.000Z",["0xCd0A8dc59685AF52cb706d73ab455FcA18eDC1D5"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades:
+        [["2024-06-10T16:51:47.000Z",["0x36725a5e0040deB7C697d46C0e24390702b202e0"]],["2024-06-10T16:52:11.000Z",["0xEC097D3f3319F2A23aa82ee2e28d30FdCBe0d753"]]]
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades:
+        [["2024-06-10T16:52:11.000Z",["0x69762714C496f76756D7aEbf8b4225F458cDf853"]]]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$pastUpgrades:
+        [["2024-06-10T16:52:11.000Z",["0xCfB1b01c002Ab32859Dac851e7928B405dF8adE4"]]]
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades:
+        [["2024-06-10T16:52:11.000Z",["0x8D703A1eE5925D783aAbaFe2FC551A1cC62Bc5F7"]]]
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades:
+        [["2024-06-10T16:52:11.000Z",["0xc2341b9265f7bDa95dc5c04cCB6A9801da7cBF75"]]]
    }
```

Generated with discovered.json: 0xe732c41005d13680a0be8b672da759d9ed6acec6

# Diff at Tue, 17 Sep 2024 09:16:23 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@a17234c1dfeb209a9842df2b454c07e2b8da435d block: 20763108
- current block number: 20769371

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763108 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.isOutputFinalized:
-        [true,true,true,true,true]
      errors:
-        {"isOutputFinalized":"Too many values. Update configuration to explore fully"}
      template:
+        "opstack/OptimismPortal"
      descriptions:
+        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
    }
```

```diff
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      errors:
-        {"xDomainMessageSender":"Execution reverted"}
      template:
+        "opstack/L1CrossDomainMessenger"
      descriptions:
+        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      categories:
+        ["Core"]
    }
```

```diff
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      template:
+        "opstack/L1StandardBridge"
      descriptions:
+        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
    }
```

```diff
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f) {
    +++ description: None
      directlyReceivedPermissions.2.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746) {
    +++ description: None
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xe512D477Cc89196AF2cE837f6AB8EA30e199f757","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]}
      receivedPermissions.6.target:
-        "0xe512D477Cc89196AF2cE837f6AB8EA30e199f757"
+        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
      receivedPermissions.5.target:
-        "0xD5890BBAFaFdce942597757385E55174569e8d1A"
+        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
      receivedPermissions.4.target:
-        "0x994233366C8E11da5c525AB903c04e7AFB2915bD"
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.3.target:
-        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
+        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
      receivedPermissions.3.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.2.target:
-        "0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55"
+        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
      receivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.1.target:
-        "0x034cbb620d1e0e4C2E29845229bEAc57083b04eC"
+        "0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413"
      receivedPermissions.1.via:
-        [{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f"}]
      receivedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      roles:
+        ["Challenger","Guardian"]
    }
```

```diff
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x4a4962275DF8C60a80d3a25faEc5AA7De116A746","via":[{"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.via.0:
-        {"address":"0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f","delay":0}
      values.batcherHash:
-        "0x00000000000000000000000067a44ce38627f46f20b1293960559ed85dd194f1"
+        "0x67a44CE38627F46F20b1293960559eD85Dd194F1"
      values.opStackDA:
+        {"isSomeTxsLengthEqualToCelestiaDAExample":false,"isSequencerSendingBlobTx":true}
      values.sequencerInbox:
+        "0x0bd57e83B5E0f9eCD84d559bB58e1EcFEEdD2565"
      template:
+        "opstack/SystemConfig"
      descriptions:
+        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      fieldMeta:
+        {"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

```diff
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      template:
+        "opstack/OptimismMintableERC20Factory"
      descriptions:
+        ["A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."]
    }
```

```diff
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      template:
+        "opstack/L1ERC721Bridge"
      descriptions:
+        ["Used to bridge ERC-721 tokens from host chain to this chain."]
    }
```

```diff
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.computeL2Timestamp:
-        [1718038175,1718038177,1718038179,1718038181,1718038183]
      values.getL2Output:
-        [["0x9d276fdeed19e04a61bc15552d5823349217ddf84a721e0a284dc6ca864210ef",1718082995,21600],["0x6465a694427255c2b050c7e23e5dc5f2f7699b240fd528c00126aacdf05cba6a",1718126003,43200],["0x4a75d83bd6fa9fc7d44853068df4343da2e9bbb29a0070e59b953307cf3cbf7d",1718168831,64800],["0xbc63ab459a16db55318a7894bd6e9db653121850f752dcf2efabfd7e496fe1df",1718212223,86400],["0xd38b96f0e5f57276188034e83bdd2c0b39390e110da3715030be1dd473e44f01",1718255615,108000]]
      values.getL2OutputAfter:
-        [["0x9d276fdeed19e04a61bc15552d5823349217ddf84a721e0a284dc6ca864210ef",1718082995,21600],["0x9d276fdeed19e04a61bc15552d5823349217ddf84a721e0a284dc6ca864210ef",1718082995,21600],["0x9d276fdeed19e04a61bc15552d5823349217ddf84a721e0a284dc6ca864210ef",1718082995,21600],["0x9d276fdeed19e04a61bc15552d5823349217ddf84a721e0a284dc6ca864210ef",1718082995,21600],["0x9d276fdeed19e04a61bc15552d5823349217ddf84a721e0a284dc6ca864210ef",1718082995,21600]]
      values.getL2OutputIndexAfter:
-        [0,0,0,0,0]
      values.deletedOutputs:
+        []
      errors:
-        {"computeL2Timestamp":"Too many values. Update configuration to explore fully","getL2Output":"Too many values. Update configuration to explore fully","getL2OutputAfter":"Too many values. Update configuration to explore fully","getL2OutputIndexAfter":"Too many values. Update configuration to explore fully"}
      template:
+        "opstack/L2OutputOracle"
      descriptions:
+        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
    }
```

Generated with discovered.json: 0x05e0773e2a68c8d9d3fbe9380c4598dd0064b335

# Diff at Mon, 16 Sep 2024 12:23:13 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 20763108

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract OptimismPortal (0x034cbb620d1e0e4C2E29845229bEAc57083b04eC)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x287bBa8116F2fc5a642bfD6027EBf5AD6522655C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x36725a5e0040deB7C697d46C0e24390702b202e0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x3Be64BF2b9C2dE637067C7AAb6baE5EDf9fEBA55)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x3c68b1d45f4faa4F028c3DC8910fA3247c7f0a1f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ConduitMultisig (0x4a4962275DF8C60a80d3a25faEc5AA7De116A746)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x58b51fb9FeeD00DD846f91D265Eba3cdd855A413)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x994233366C8E11da5c525AB903c04e7AFB2915bD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xD5890BBAFaFdce942597757385E55174569e8d1A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xe512D477Cc89196AF2cE837f6AB8EA30e199f757)
    +++ description: None
```

