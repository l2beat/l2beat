Generated with discovered.json: 0xb064e38d0b69797d1c5b53f560a888eeac0d2651

# Diff at Mon, 14 Dec 2026 17:53:12 GMT:

- id: f97b085c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1745587139
- current timestamp: 1745587139

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x0f33D824d74180598311b3025095727BeA61f219) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Race Multisig 2 (eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract AddressManager (eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Race Multisig 1 (eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1StandardBridge (eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract L2OutputOracle (eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Race Multisig 3 (eth:0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SuperchainConfig (eth:0xCB73B7348705a9F925643150Eb00350719380FF8) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

Generated with discovered.json: 0xa7799633d8c0b0ce939feeb7e0cfd8df02fdffef

# Diff at Fri, 16 Oct 2026 09:37:49 GMT:

- id: 0a9fdd31
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1745587139
- current timestamp: 1745587139

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract AddressManager (eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x41573141a9c2f548378554c53bb7a5ba6a069736

# Diff at Wed, 23 Sep 2026 05:48:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1745587139
- current timestamp: 1745587139

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.L1_MNT_ADDRESS:
-        {"severity":"HIGH"}
      fieldMeta.SYSTEM_CONFIG:
-        {"severity":"HIGH"}
      fieldMeta.L2_ORACLE:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.guardian:
-        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
-        {"severity":"MEDIUM"}
    }
```

```diff
    contract AddressManager (eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract Race Multisig 1 (eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) [GnosisSafe] {
    +++ description: None
      receivedPermissions.4.role:
-        ".$admin"
+        "admin"
      receivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) [global/ProxyAdmin] {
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
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x7d629508c04f947b5fa29ca1a0b94663dce8b602

# Diff at Mon, 21 Sep 2026 11:24:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1745587139
- current timestamp: 1745587139

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x75a826e7c9148ce73a2562dacdb2793cef6802aa

# Diff at Fri, 18 Sep 2026 10:24:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1745587139
- current timestamp: 1745587139

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0xCB73B7348705a9F925643150Eb00350719380FF8) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x30a8a17c4838ed61f9af13aed90d5b7428ce8dc8

# Diff at Tue, 09 Jun 2026 12:43:38 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1745587139
- current timestamp: 1745587139

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract Race Multisig 2 (eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.role:
-        ".challenger"
+        ".guardian"
      receivedPermissions.0.from:
-        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.1.role:
-        ".CHALLENGER"
+        ".GUARDIAN"
      receivedPermissions.1.from:
-        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.1.permission:
-        "challenge"
+        "interact"
      receivedPermissions.2.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.2.role:
-        ".guardian"
+        ".challenger"
      receivedPermissions.2.from:
-        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.3.role:
-        ".GUARDIAN"
+        ".CHALLENGER"
      receivedPermissions.3.from:
-        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.4.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.4.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.1.permission:
-        "propose"
+        "interact"
    }
```

```diff
    EOA  (eth:0x8CDa8351236199AF7532baD53D683Ddd9B275d89) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xa09cf6288907f39340728841f2c10d293eb0a432

# Diff at Fri, 08 May 2026 07:51:50 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1745587139
- current timestamp: 1745587139

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
+        "0x031598b0829eb9faac545348e21492db93e743727481662e352da3ebb01c7510"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x0f33D824d74180598311b3025095727BeA61f219) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0xe038348a5096e5fabd6264cc71bf88fecdd70c4a0e6c891d657ad0ce2e952342"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
    }
```

```diff
    contract Race Multisig 2 (eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract Race Multisig 1 (eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L1StandardBridge (eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0xb10826d619883150b87a259a32e62c5e0b477760d05f8bb62024341d936d808f"
    }
```

```diff
    contract L2OutputOracle (eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
    }
```

```diff
    contract Race Multisig 3 (eth:0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract SuperchainConfig (eth:0xCB73B7348705a9F925643150Eb00350719380FF8) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
    }
```

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
+        "0x3feba5261e7726ef0e8bc64a2e9327ac4ac41c7afe345a88a73dd97449d6aaf0"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xb5cdeba050b0d5fed747efec2a9d555a5ed7bb2ec4261d47d68083a1bbe20e11"
    }
```

Generated with discovered.json: 0xb10cba850916fedffd992e8789035af1c0a8ef79

# Diff at Tue, 05 May 2026 10:22:38 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1745587139
- current timestamp: 1745587139

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x0f33D824d74180598311b3025095727BeA61f219) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract Race Multisig 2 (eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      deployerAddress:
+        "eth:0xcB02bacC44e8f2b71b6eD3706263E23581D70159"
    }
```

```diff
    contract AddressManager (eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract Race Multisig 1 (eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract L1StandardBridge (eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract L2OutputOracle (eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract ProxyAdmin (eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract Race Multisig 3 (eth:0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      deployerAddress:
+        "eth:0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
    }
```

```diff
    contract SuperchainConfig (eth:0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xc919978828d8749d971DDEf3E57ef635C0119cE2"
    }
```

Generated with discovered.json: 0xced31467d04ebe40997502b207df3012a566c864

# Diff at Tue, 04 Nov 2025 11:33:57 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1745587139
- current timestamp: 1745587139

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745587139 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
+        "0xf2ca03f1fb80fdb3c1281ea41b46245c8e6811a03a9ad7129f60cfedaac0e231"
    }
```

Generated with discovered.json: 0xab4ce6e2044d60ce5a98eb7e1ac26d9d7f0383f9

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xa6865efb971e4de95f7b55f989fc231c68eca7fd

# Diff at Mon, 14 Jul 2025 12:45:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22346290
- current block number: 22346290

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0xF3C933F69a43f5a967062448F62b736043b5dEf5"
+        "eth:0xF3C933F69a43f5a967062448F62b736043b5dEf5"
      values.$pastUpgrades.0.2.0:
-        "0xF3C933F69a43f5a967062448F62b736043b5dEf5"
+        "eth:0xF3C933F69a43f5a967062448F62b736043b5dEf5"
      values.guardian:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+        "eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      values.GUARDIAN:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+        "eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      values.L2_ORACLE:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      values.l2Oracle:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      values.SYSTEM_CONFIG:
-        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      values.systemConfig:
-        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      implementationNames.0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9:
-        "Proxy"
      implementationNames.0xF3C933F69a43f5a967062448F62b736043b5dEf5:
-        "OptimismPortal"
      implementationNames.eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9:
+        "Proxy"
      implementationNames.eth:0xF3C933F69a43f5a967062448F62b736043b5dEf5:
+        "OptimismPortal"
    }
```

```diff
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x0f33D824d74180598311b3025095727BeA61f219"
+        "eth:0x0f33D824d74180598311b3025095727BeA61f219"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0x122cdded0fc84aD675B55f212e114A4B2e6879ee"
+        "eth:0x122cdded0fc84aD675B55f212e114A4B2e6879ee"
      values.$pastUpgrades.0.2.0:
-        "0x122cdded0fc84aD675B55f212e114A4B2e6879ee"
+        "eth:0x122cdded0fc84aD675B55f212e114A4B2e6879ee"
      values.messenger:
-        "0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      values.MESSENGER:
-        "0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      implementationNames.0x0f33D824d74180598311b3025095727BeA61f219:
-        "Proxy"
      implementationNames.0x122cdded0fc84aD675B55f212e114A4B2e6879ee:
-        "L1ERC721Bridge"
      implementationNames.eth:0x0f33D824d74180598311b3025095727BeA61f219:
+        "Proxy"
      implementationNames.eth:0x122cdded0fc84aD675B55f212e114A4B2e6879ee:
+        "L1ERC721Bridge"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
+        "eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0x6291F75ea1E525FF9bA50AE09a82BC23DE9b9850"
+        "eth:0x6291F75ea1E525FF9bA50AE09a82BC23DE9b9850"
      values.$pastUpgrades.0.2.0:
-        "0x6291F75ea1E525FF9bA50AE09a82BC23DE9b9850"
+        "eth:0x6291F75ea1E525FF9bA50AE09a82BC23DE9b9850"
      values.bridge:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      values.BRIDGE:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      implementationNames.0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711:
-        "Proxy"
      implementationNames.0x6291F75ea1E525FF9bA50AE09a82BC23DE9b9850:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711:
+        "Proxy"
      implementationNames.eth:0x6291F75ea1E525FF9bA50AE09a82BC23DE9b9850:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0x2d9e4b8573713f4DCF3865878E5c08974253B477) {
    +++ description: None
      address:
-        "0x2d9e4b8573713f4DCF3865878E5c08974253B477"
+        "eth:0x2d9e4b8573713f4DCF3865878E5c08974253B477"
    }
```

```diff
    contract Race Multisig 2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      address:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+        "eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
+        "eth:0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
      values.$members.1:
-        "0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
+        "eth:0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
      values.$members.2:
-        "0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
+        "eth:0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
      values.$members.3:
-        "0xcB02bacC44e8f2b71b6eD3706263E23581D70159"
+        "eth:0xcB02bacC44e8f2b71b6eD3706263E23581D70159"
      values.$members.4:
-        "0x7F6Aa8CB1be4c22c56a262cc20E3E996d56e3cE7"
+        "eth:0x7F6Aa8CB1be4c22c56a262cc20E3E996d56e3cE7"
      implementationNames.0x2E7B9465B25C081c07274A31DbD05C6146f67961:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
+        "eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      values.owner:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      implementationNames.0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a:
-        "AddressManager"
      implementationNames.eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a:
+        "AddressManager"
    }
```

```diff
    contract Race Multisig 1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      address:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
+        "eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
+        "eth:0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
      values.$members.1:
-        "0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
+        "eth:0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
      values.$members.2:
-        "0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
+        "eth:0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
      values.$members.3:
-        "0x2d9e4b8573713f4DCF3865878E5c08974253B477"
+        "eth:0x2d9e4b8573713f4DCF3865878E5c08974253B477"
      values.$members.4:
-        "0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
+        "eth:0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
      implementationNames.0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909) {
    +++ description: None
      address:
-        "0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
+        "eth:0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
    }
```

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0x4E40ee3E2f8ff7A915c23473D0C256ADc77fa03F"
+        "eth:0x4E40ee3E2f8ff7A915c23473D0C256ADc77fa03F"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      values.MESSENGER:
-        "0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      implementationNames.0x680969A6c58183987c8126ca4DE6b59C6540Cd2a:
-        "L1ChugSplashProxy"
      implementationNames.0x4E40ee3E2f8ff7A915c23473D0C256ADc77fa03F:
-        "L1StandardBridge"
      implementationNames.eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x4E40ee3E2f8ff7A915c23473D0C256ADc77fa03F:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F) {
    +++ description: None
      address:
-        "0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
+        "eth:0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
    }
```

```diff
    EOA  (0x7F6Aa8CB1be4c22c56a262cc20E3E996d56e3cE7) {
    +++ description: None
      address:
-        "0x7F6Aa8CB1be4c22c56a262cc20E3E996d56e3cE7"
+        "eth:0x7F6Aa8CB1be4c22c56a262cc20E3E996d56e3cE7"
    }
```

```diff
    EOA  (0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78) {
    +++ description: None
      address:
-        "0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
+        "eth:0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
    }
```

```diff
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0x22f3BB2c9E8540FD47B4Ab83F74E0E838e1756A2"
+        "eth:0x22f3BB2c9E8540FD47B4Ab83F74E0E838e1756A2"
      values.$pastUpgrades.0.2.0:
-        "0x22f3BB2c9E8540FD47B4Ab83F74E0E838e1756A2"
+        "eth:0x22f3BB2c9E8540FD47B4Ab83F74E0E838e1756A2"
+++ severity: HIGH
      values.challenger:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+        "eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      values.CHALLENGER:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+        "eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+++ severity: HIGH
      values.proposer:
-        "0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
+        "eth:0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
      values.PROPOSER:
-        "0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
+        "eth:0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
      implementationNames.0x8bF8442d49d52377d735a90F19657a29f29aA83c:
-        "Proxy"
      implementationNames.0x22f3BB2c9E8540FD47B4Ab83F74E0E838e1756A2:
-        "L2OutputOracle"
      implementationNames.eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c:
+        "Proxy"
      implementationNames.eth:0x22f3BB2c9E8540FD47B4Ab83F74E0E838e1756A2:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0x8CDa8351236199AF7532baD53D683Ddd9B275d89) {
    +++ description: None
      address:
-        "0x8CDa8351236199AF7532baD53D683Ddd9B275d89"
+        "eth:0x8CDa8351236199AF7532baD53D683Ddd9B275d89"
    }
```

```diff
    EOA  (0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda) {
    +++ description: None
      address:
-        "0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
+        "eth:0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      address:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.addressManager:
-        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
+        "eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      values.owner:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
+        "eth:0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      implementationNames.0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191:
-        "ProxyAdmin"
      implementationNames.eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x9b5639D472D6764b70F5046Ac0B13438718398E0) {
    +++ description: None
      address:
-        "0x9b5639D472D6764b70F5046Ac0B13438718398E0"
+        "eth:0x9b5639D472D6764b70F5046Ac0B13438718398E0"
    }
```

```diff
    EOA  (0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0) {
    +++ description: None
      address:
-        "0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
+        "eth:0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
    }
```

```diff
    contract Race Multisig 3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      address:
-        "0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9"
+        "eth:0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
+        "eth:0xb91b3F247763C1a8c523147073AB07bAe1c7C9B0"
      values.$members.1:
-        "0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
+        "eth:0x989b05B6C8750cBA7B6cc9e9792B1d856ADb2Bda"
      values.$members.2:
-        "0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
+        "eth:0x601369492A8cdEBe66B58d16DDF58Bfa0A88b909"
      values.$members.3:
-        "0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
+        "eth:0x7d2F521cDb6278AD7c3B64125A0b98A070a6AA0F"
      values.$members.4:
-        "0x2d9e4b8573713f4DCF3865878E5c08974253B477"
+        "eth:0x2d9e4b8573713f4DCF3865878E5c08974253B477"
      implementationNames.0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0xcB02bacC44e8f2b71b6eD3706263E23581D70159) {
    +++ description: None
      address:
-        "0xcB02bacC44e8f2b71b6eD3706263E23581D70159"
+        "eth:0xcB02bacC44e8f2b71b6eD3706263E23581D70159"
    }
```

```diff
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0x13BC171e3014355969Fa022e33839653829697C2"
+        "eth:0x13BC171e3014355969Fa022e33839653829697C2"
      values.$pastUpgrades.0.2.0:
-        "0x13BC171e3014355969Fa022e33839653829697C2"
+        "eth:0x13BC171e3014355969Fa022e33839653829697C2"
      values.guardian:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
+        "eth:0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      implementationNames.0xCB73B7348705a9F925643150Eb00350719380FF8:
-        "Proxy"
      implementationNames.0x13BC171e3014355969Fa022e33839653829697C2:
-        "SuperchainConfig"
      implementationNames.eth:0xCB73B7348705a9F925643150Eb00350719380FF8:
+        "Proxy"
      implementationNames.eth:0x13BC171e3014355969Fa022e33839653829697C2:
+        "SuperchainConfig"
    }
```

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.0.2.0:
-        "0xe72ac62d31A0CCc8Ecd2b3Ac80E73479641715e2"
+        "eth:0xe72ac62d31A0CCc8Ecd2b3Ac80E73479641715e2"
      values.$pastUpgrades.1.2.0:
-        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
+        "eth:0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.2.2.0:
-        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
+        "eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.batcherHash:
-        "0x8CDa8351236199AF7532baD53D683Ddd9B275d89"
+        "eth:0x8CDa8351236199AF7532baD53D683Ddd9B275d89"
      values.batchInbox:
-        "0xFF00000000000000000000000000000000006805"
+        "eth:0xFF00000000000000000000000000000000006805"
      values.disputeGameFactory:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      values.l1ERC721Bridge:
-        "0x0f33D824d74180598311b3025095727BeA61f219"
+        "eth:0x0f33D824d74180598311b3025095727BeA61f219"
      values.l1StandardBridge:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      values.optimismMintableERC20Factory:
-        "0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
+        "eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      values.optimismPortal:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      values.owner:
-        "0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9"
+        "eth:0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9"
      values.sequencerInbox:
-        "0xFF00000000000000000000000000000000006805"
+        "eth:0xFF00000000000000000000000000000000006805"
      values.unsafeBlockSigner:
-        "0x9b5639D472D6764b70F5046Ac0B13438718398E0"
+        "eth:0x9b5639D472D6764b70F5046Ac0B13438718398E0"
      implementationNames.0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32:
-        "Proxy"
      implementationNames.0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
-        "SystemConfig"
      implementationNames.eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32:
+        "Proxy"
      implementationNames.eth:0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      values.$admin:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      values.$implementation:
-        "0x01Dae1EFfB0D0469fC4a9695866D5cc75190e385"
+        "eth:0x01Dae1EFfB0D0469fC4a9695866D5cc75190e385"
      values.$pastUpgrades.0.2.0:
-        "0x01Dae1EFfB0D0469fC4a9695866D5cc75190e385"
+        "eth:0x01Dae1EFfB0D0469fC4a9695866D5cc75190e385"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      values.PORTAL:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      values.ResolvedDelegateProxy_addressManager:
-        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
+        "eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      values.superchainConfig:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      implementationNames.0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89:
-        "ResolvedDelegateProxy"
      implementationNames.0x01Dae1EFfB0D0469fC4a9695866D5cc75190e385:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x01Dae1EFfB0D0469fC4a9695866D5cc75190e385:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0xFF00000000000000000000000000000000006805) {
    +++ description: None
      address:
-        "0xFF00000000000000000000000000000000006805"
+        "eth:0xFF00000000000000000000000000000000006805"
    }
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract Race Multisig 2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Race Multisig 1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Race Multisig 3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

Generated with discovered.json: 0x9194548e4b16d151a5a1e348ccef6bda1cd12d6f

# Diff at Mon, 14 Jul 2025 08:02:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22346290
- current block number: 22346290

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x9889f0abe412da1467215df5fb9945d848cafb83

# Diff at Fri, 04 Jul 2025 12:19:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22346290
- current block number: 22346290

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    contract Race Multisig 2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.1.from:
-        "ethereum:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.2.from:
-        "ethereum:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.3.from:
-        "ethereum:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.4.from:
-        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
    }
```

```diff
    contract Race Multisig 1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.0.from:
-        "ethereum:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
+        "eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.1.from:
-        "ethereum:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.2.from:
-        "ethereum:0x0f33D824d74180598311b3025095727BeA61f219"
+        "eth:0x0f33D824d74180598311b3025095727BeA61f219"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.3.from:
-        "ethereum:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
+        "eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.4.from:
-        "ethereum:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.5.from:
-        "ethereum:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.6.from:
-        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.7.from:
-        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      receivedPermissions.8.from:
-        "ethereum:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
+        "eth:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
    }
```

```diff
    EOA  (0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.1.from:
-        "ethereum:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
    }
```

```diff
    EOA  (0x8CDa8351236199AF7532baD53D683Ddd9B275d89) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
+        "eth:0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "eth:0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x0f33D824d74180598311b3025095727BeA61f219"
+        "eth:0x0f33D824d74180598311b3025095727BeA61f219"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
+        "eth:0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "eth:0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "eth:0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "eth:0xCB73B7348705a9F925643150Eb00350719380FF8"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
+        "eth:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
    }
```

```diff
    contract Race Multisig 3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "eth:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
    }
```

Generated with discovered.json: 0xbcd846050d698b8c4a0ec43490f1ec80ad4eee5d

# Diff at Mon, 16 Jun 2025 08:42:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22346290
- current block number: 22346290

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    contract Race Multisig 1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x0f33D824d74180598311b3025095727BeA61f219","role":"admin","via":[{"address":"ethereum:0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}
      receivedPermissions.7.from:
-        "ethereum:0x0f33D824d74180598311b3025095727BeA61f219"
+        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.6.from:
-        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      receivedPermissions.5.from:
-        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "ethereum:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x0f33D824d74180598311b3025095727BeA61f219","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0x0f33D824d74180598311b3025095727BeA61f219"
+        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
+        "ethereum:0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89"
    }
```

```diff
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
    }
```

Generated with discovered.json: 0xfe4d0327c02f6c8d7468167c14a0ed8660c7f501

# Diff at Fri, 30 May 2025 07:13:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22346290
- current block number: 22346290

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xda4791b54d891e2b138a570da8427c7e80018a70

# Diff at Fri, 23 May 2025 09:41:02 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22346290
- current block number: 22346290

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    contract Race Multisig 2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"guard","from":"0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9","role":".GUARDIAN"}
      receivedPermissions.3:
+        {"permission":"guard","from":"0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9","role":".guardian"}
      receivedPermissions.2.from:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
+        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.permission:
-        "guard"
+        "challenge"
      receivedPermissions.1.from:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
+        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.1.role:
+        ".CHALLENGER"
      receivedPermissions.0.role:
+        ".challenger"
    }
```

```diff
    contract Race Multisig 1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.from:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "0x0f33D824d74180598311b3025095727BeA61f219"
      receivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x0f33D824d74180598311b3025095727BeA61f219"
+        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.from:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      receivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x8bF8442d49d52377d735a90F19657a29f29aA83c","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0x8CDa8351236199AF7532baD53D683Ddd9B275d89) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.from:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
+        "0x0f33D824d74180598311b3025095727BeA61f219"
      directlyReceivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x0f33D824d74180598311b3025095727BeA61f219"
+        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
+        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Race Multisig 3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0xafee9ecf49409e43fedec092f42ae505bfd5b938

# Diff at Tue, 29 Apr 2025 08:19:09 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22346290
- current block number: 22346290

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22346290 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2E7B9465B25C081c07274A31DbD05C6146f67961","via":[]},{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","description":"set and change address mappings.","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x2E7B9465B25C081c07274A31DbD05C6146f67961","via":[]},{"permission":"propose","to":"0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78","via":[]},{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2E7B9465B25C081c07274A31DbD05C6146f67961","via":[]},{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x8CDa8351236199AF7532baD53D683Ddd9B275d89","via":[]},{"permission":"upgrade","to":"0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea","via":[{"address":"0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"}]}]
    }
```

Generated with discovered.json: 0xd928d644549cf33e731f53b7daf29bdfd058ed0a

# Diff at Fri, 25 Apr 2025 13:19:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@652ccb636c46013db1624f1ac3562cb4dcbc059b block: 21242938
- current block number: 22346290

## Description

Upgrade SystemConfig to known implementation.

## Watched changes

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"
+        "0xc7135dbd2a53312d36df3f3ee91ce0a5a459ab8fc7725880a3a9c55a5fa0ed6c"
      values.$implementation:
-        "0xe72ac62d31A0CCc8Ecd2b3Ac80E73479641715e2"
+        "0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"
      values.$pastUpgrades.2:
+        ["2025-04-24T15:12:59.000Z","0x1219b34d44c22cc95607948fa43919e4015c77fb6ae8aeda540a4fbf11636242",["0xAB9d6cB7A427c0765163A7f45BB91cAfe5f2D375"]]
      values.$pastUpgrades.1:
+        ["2024-07-08T08:29:23.000Z","0x3d2be3c5ca9e5dd726fde8d99662c3a271b676377d58e6784617cab843668e9c",["0xe72ac62d31A0CCc8Ecd2b3Ac80E73479641715e2"]]
      values.$pastUpgrades.0.2:
-        "2024-07-08T08:29:23.000Z"
+        "0x1219b34d44c22cc95607948fa43919e4015c77fb6ae8aeda540a4fbf11636242"
      values.$pastUpgrades.0.1.0:
-        "0xe72ac62d31A0CCc8Ecd2b3Ac80E73479641715e2"
+        "0xd81f43eDBCAcb4c29a9bA38a13Ee5d79278270cC"
      values.$pastUpgrades.0.0:
-        "0x3d2be3c5ca9e5dd726fde8d99662c3a271b676377d58e6784617cab843668e9c"
+        "2025-04-24T15:12:59.000Z"
      values.$upgradeCount:
-        1
+        3
      values.L2_OUTPUT_ORACLE_SLOT:
-        "0xe52a667f71ec761b9b381c7b76ca9b852adf7e8905da0e0ad49986a0a6871815"
      values.l2OutputOracle:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      values.version:
-        "1.12.0"
+        "2.3.0"
      values.basefeeScalar:
+        1101
      values.blobbasefeeScalar:
+        659851
      values.DISPUTE_GAME_FACTORY_SLOT:
+        "0x52322a25d9f59ea17656545543306b7aef62bc0cc53a0e65ccfa0c75b97aa906"
      values.disputeGameFactory:
+        "0x0000000000000000000000000000000000000000"
      values.eip1559Denominator:
+        0
      values.eip1559Elasticity:
+        0
      values.gasPayingToken:
+        {"addr_":"0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","decimals_":18}
      values.gasPayingTokenName:
+        "Ether"
      values.gasPayingTokenSymbol:
+        "ETH"
      values.isCustomGasToken:
+        false
      values.maximumGasLimit:
+        200000000
    }
```

## Source code changes

```diff
.../SystemConfig/SystemConfig.sol                  | 1502 +++++++++++++++++++-
 1 file changed, 1462 insertions(+), 40 deletions(-)
```

Generated with discovered.json: 0x5e91dd37ddeb5c6a836774a60053eb242a5ffe67

# Diff at Thu, 27 Mar 2025 11:14:56 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21242938
- current block number: 21242938

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x9d8fee935c85dbb1c90d7d0f5e26bdbb119553a5

# Diff at Wed, 19 Mar 2025 13:05:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21242938
- current block number: 21242938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract Race Multisig 2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x3900d8f1e6671fdbdb837e89737abaef0d91f68d

# Diff at Tue, 18 Mar 2025 08:13:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21242938
- current block number: 21242938

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract Race Multisig 2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      name:
-        "RaceMultisig2"
+        "Race Multisig 2"
    }
```

```diff
    contract Race Multisig 1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      name:
-        "RaceMultisig1"
+        "Race Multisig 1"
    }
```

```diff
    contract Race Multisig 3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      name:
-        "RaceMultisig3"
+        "Race Multisig 3"
    }
```

Generated with discovered.json: 0x04b0486994e64807830cd99cf5859f42004e003d

# Diff at Tue, 04 Mar 2025 11:26:12 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21242938
- current block number: 21242938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x8e2a6d6909b29f5898bb7e18ec47c36e1bd27064

# Diff at Tue, 04 Mar 2025 10:39:40 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21242938
- current block number: 21242938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        20260590
    }
```

```diff
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        20260596
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        20260595
    }
```

```diff
    contract RaceMultisig2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      sinceBlock:
+        20127951
    }
```

```diff
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        20260579
    }
```

```diff
    contract RaceMultisig1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      sinceBlock:
+        20260577
    }
```

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        20260593
    }
```

```diff
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        20260591
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      sinceBlock:
+        20260580
    }
```

```diff
    contract RaceMultisig3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      sinceBlock:
+        20127852
    }
```

```diff
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        20260583
    }
```

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        20260592
    }
```

```diff
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        20260594
    }
```

Generated with discovered.json: 0xd08e8ce174f0fa9146a882358574804964f55350

# Diff at Wed, 26 Feb 2025 10:32:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21242938
- current block number: 21242938

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0x393a3f0f997b06d7f146ebcc264b21153f077a52

# Diff at Fri, 21 Feb 2025 14:10:30 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21242938
- current block number: 21242938

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract RaceMultisig2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      severity:
+        "HIGH"
    }
```

```diff
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xdaac48696022b772469a6dbe3df4dda1fe673afc

# Diff at Fri, 21 Feb 2025 08:59:58 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21242938
- current block number: 21242938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

```diff
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

```diff
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

Generated with discovered.json: 0xd8b41eb2530aefdc54d23409cc9bfa0b095ce6e4

# Diff at Mon, 10 Feb 2025 19:04:29 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21242938
- current block number: 21242938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x015e77aca1803c88183066cb70cce4c93ed97314

# Diff at Tue, 04 Feb 2025 12:31:54 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21242938
- current block number: 21242938

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RaceMultisig1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RaceMultisig3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x0db533b96bb22c3abd7e82e5c099d17845bcfa4b

# Diff at Mon, 20 Jan 2025 11:09:57 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21242938
- current block number: 21242938

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.target:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      issuedPermissions.0.to:
+        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
    }
```

```diff
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
    }
```

```diff
    contract RaceMultisig2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961) {
    +++ description: None
      receivedPermissions.2.target:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.2.from:
+        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.1.target:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.1.from:
+        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.0.target:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.0.from:
+        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
    }
```

```diff
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract RaceMultisig1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea) {
    +++ description: None
      receivedPermissions.7.target:
-        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      receivedPermissions.7.from:
+        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      receivedPermissions.6.target:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.6.from:
+        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      receivedPermissions.5.target:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.5.from:
+        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      receivedPermissions.4.target:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      receivedPermissions.4.from:
+        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      receivedPermissions.3.target:
-        "0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      receivedPermissions.3.from:
+        "0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      receivedPermissions.2.target:
-        "0x0f33D824d74180598311b3025095727BeA61f219"
      receivedPermissions.2.from:
+        "0x0f33D824d74180598311b3025095727BeA61f219"
      receivedPermissions.1.target:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.1.from:
+        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      receivedPermissions.0.target:
-        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      receivedPermissions.0.from:
+        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      directlyReceivedPermissions.0.target:
-        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
      directlyReceivedPermissions.0.from:
+        "0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191"
    }
```

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.1.target:
-        "0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
      issuedPermissions.1.to:
+        "0x88D58BFbCD70c25409b67117fC1CDfeFDA113a78"
      issuedPermissions.0.target:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      issuedPermissions.0.to:
+        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
    }
```

```diff
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      directlyReceivedPermissions.7.from:
+        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      directlyReceivedPermissions.6.target:
-        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      directlyReceivedPermissions.6.from:
+        "0xCB73B7348705a9F925643150Eb00350719380FF8"
      directlyReceivedPermissions.5.target:
-        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      directlyReceivedPermissions.5.from:
+        "0x8bF8442d49d52377d735a90F19657a29f29aA83c"
      directlyReceivedPermissions.4.target:
-        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      directlyReceivedPermissions.4.from:
+        "0x680969A6c58183987c8126ca4DE6b59C6540Cd2a"
      directlyReceivedPermissions.3.target:
-        "0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      directlyReceivedPermissions.3.from:
+        "0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711"
      directlyReceivedPermissions.2.target:
-        "0x0f33D824d74180598311b3025095727BeA61f219"
      directlyReceivedPermissions.2.from:
+        "0x0f33D824d74180598311b3025095727BeA61f219"
      directlyReceivedPermissions.1.target:
-        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      directlyReceivedPermissions.1.from:
+        "0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9"
      directlyReceivedPermissions.0.target:
-        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
      directlyReceivedPermissions.0.from:
+        "0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a"
    }
```

```diff
    contract RaceMultisig3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
      receivedPermissions.0.from:
+        "0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32"
    }
```

```diff
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.0.target:
-        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
      issuedPermissions.0.to:
+        "0x2E7B9465B25C081c07274A31DbD05C6146f67961"
    }
```

```diff
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea"
      issuedPermissions.1.target:
-        "0x8CDa8351236199AF7532baD53D683Ddd9B275d89"
      issuedPermissions.1.to:
+        "0x8CDa8351236199AF7532baD53D683Ddd9B275d89"
      issuedPermissions.0.target:
-        "0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9"
      issuedPermissions.0.to:
+        "0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

Generated with discovered.json: 0xb5f16304518b4d85a7ae821e7541998707a0fe1d

# Diff at Wed, 08 Jan 2025 09:05:37 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21242938
- current block number: 21242938

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21242938 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x29a31ce32867ad4248aa13a2a6be0a785221611b

# Diff at Fri, 22 Nov 2024 11:21:25 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21242938

## Description

Standard opstack rollup with 3 weird multisigs and fake superchain.

## Initial discovery

```diff
+   Status: CREATED
    contract OptimismPortal (0x0485Ca8A73682B3D3f5ae98cdca1E5b512E728e9)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x0f33D824d74180598311b3025095727BeA61f219)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x1d1c4C89AD5FF486c3C67E3DD84A22CF05420711)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract RaceMultisig2 (0x2E7B9465B25C081c07274A31DbD05C6146f67961)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x3d2BdE87466Cae97011702D2C305fd40EEBbbF0a)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract RaceMultisig1 (0x5A669B2193718F189b0576c0cdcedfEd6f40F9Ea)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x680969A6c58183987c8126ca4DE6b59C6540Cd2a)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x8bF8442d49d52377d735a90F19657a29f29aA83c)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x9B3C6D1d33F1fd82Ebb8dFbE38dA162B329De191)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RaceMultisig3 (0xBac1ad52745162c0aA3711fe88Df1Cc67034a3B9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xCB73B7348705a9F925643150Eb00350719380FF8)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xCf6A32dB8b3313b3d439CE6909511c2c3415fa32)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xf54B2BAEF894cfF5511A5722Acaac0409F2F2d89)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

