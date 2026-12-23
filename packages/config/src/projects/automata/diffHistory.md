Generated with discovered.json: 0x224029810d8bf8be99cc0821840146f30b2e8e2e

# Diff at Mon, 14 Dec 2026 17:52:42 GMT:

- id: 31e1429f
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1784039829
- current timestamp: 1784039829

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784039829 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract Automata Multisig 1 (eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract DataAvailabilityChallenge (eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3) [opstack/DataAvailabilityChallenge] {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Automata Multisig 2 (eth:0x5E2FC552288857cfE709C398Ecac448314dE1320) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract ProxyAdmin (eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xa74b7baF04867E62B7824268e96144E503A23666) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x4200000000000000000000000000000000000015","eth:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract L2OutputOracle (eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract AddressManager (eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xb0d20d964bc8870e763c5ca4c6a975db1613655c

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: c2b36435
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1784039829
- current timestamp: 1784039829

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784039829 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract AddressManager (eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xbfb9956d881fe5412661de444cd7ee45aed3fab4

# Diff at Wed, 23 Sep 2026 05:45:23 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1784039829
- current timestamp: 1784039829

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784039829 (main branch discovery), not current.

```diff
    contract Automata Multisig 1 (eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) [GnosisSafe] {
    +++ description: None
      receivedPermissions.9.role:
-        ".$admin"
+        "admin"
      receivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      directlyReceivedPermissions.9.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.9.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) [opstack/L1CrossDomainMessenger] {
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
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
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
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) [opstack/L1StandardBridge] {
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
    contract AddressManager (eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xd0eb08638e10e0ffb54ec2a3de6ff480006314e4

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1784039829
- current timestamp: 1784039829

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784039829 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) [opstack/L1CrossDomainMessenger] {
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
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) [opstack/L1StandardBridge] {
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

Generated with discovered.json: 0x923c8e21112a95c0be4b11425881fce363264f31

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1784039829
- current timestamp: 1784039829

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784039829 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract L2OutputOracle (eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x233aafd2cd9977cdb38b10bb04b6d4a0420a4a88

# Diff at Tue, 14 Jul 2026 14:38:28 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@40c68fc8d6e39f5b4f69bb2e62b69938a949b435 block: 1780925461
- current timestamp: 1784039829

## Description

Automata paused on 2026-07-10; reason unknown. The guardian EOA (`0xa5822fb7…41F4`) called `pause("shutdown")` on the `SuperchainConfigFake` ([tx](https://etherscan.io/tx/0xe805d831fd737aae90f8313d66da05b7eae1f721f55cda3fbadad22a37deb2a4)); OptimismPortal, L1CrossDomainMessenger, L1StandardBridge, and L1ERC721Bridge all read `paused: true` through it.

## Watched changes

```diff
    contract L1ERC721Bridge (eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.paused:
-        false
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.paused:
-        false
+        true
    }
```

```diff
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.paused:
-        false
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.paused:
-        false
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0xcde17bc23fd36a2571e374e48bb831701ab89829

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780925461
- current timestamp: 1780925461

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780925461 (main branch discovery), not current.

```diff
    EOA  (eth:0x1f8F34d0A3e8D721f8a05980Af19a7ba2E9Ec510) {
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
    EOA  (eth:0x5a5C3c981AE9299e080EF1647a781b1F3FbBdf63) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xa1237f7a46d407000ED5Fa07A5f17eE42Cc3392c) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.1.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0xa5822fb7E3Fb516E518e2629E6786e93858e41F4) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
      receivedPermissions.1.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.1.permission:
-        "guard"
+        "interact"
    }
```

Generated with discovered.json: 0xfd978756fb2253329b85d1cb0ceb0df1d10750d4

# Diff at Mon, 08 Jun 2026 13:32:04 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@7b249a098f7367cb0ead3d881bbc57b408521134 block: 1773160400
- current timestamp: 1780925461

## Description

All four operator roles rotated: SystemConfig `batcherHash` + `unsafeBlockSigner`, L2OutputOracle `proposer` + `challenger`. Impl upgraded to `AltL2OutputOracle` (`0xA9D7…BDF08`) — a one-function extension that exposes `updateProposerAndChallenger(address,address)` gated by `msg.sender == proposer`, the only writable path for those slots in that impl — then reverted to standard `L2OutputOracle` (`0xf315…9e3A`).

## Watched changes

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
+        "eth:0x5a5C3c981AE9299e080EF1647a781b1F3FbBdf63"
      values.unsafeBlockSigner:
-        "eth:0x373771221e39e1Ca16e981179CEcF1bE38ac70d9"
+        "eth:0xB08d817CfC56c76e6c09425602f04De68D63b993"
    }
```

```diff
    contract L2OutputOracle (eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.3:
+        ["2026-06-08T03:16:11.000Z","0xa003ca066fdb6598a79aa97e782de066ec62723c27f34bca0664528f25e39b43",["eth:0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"]]
      values.$pastUpgrades.4:
+        ["2026-06-08T03:30:23.000Z","0x7c21d591fa80314fa93e0ae49c7af1d899267c941acc19a2a682723f09312305",["eth:0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"]]
      values.$upgradeCount:
-        3
+        5
+++ severity: HIGH
      values.challenger:
-        "eth:0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+        "eth:0xa1237f7a46d407000ED5Fa07A5f17eE42Cc3392c"
      values.CHALLENGER:
-        "eth:0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+        "eth:0xa1237f7a46d407000ED5Fa07A5f17eE42Cc3392c"
+++ severity: HIGH
      values.proposer:
-        "eth:0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
+        "eth:0x1f8F34d0A3e8D721f8a05980Af19a7ba2E9Ec510"
      values.PROPOSER:
-        "eth:0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
+        "eth:0x1f8F34d0A3e8D721f8a05980Af19a7ba2E9Ec510"
    }
```

Generated with discovered.json: 0x825c9d030d02541cc96e6ece06499cb6ba8d6d67

# Diff at Fri, 08 May 2026 07:51:05 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1773160400
- current timestamp: 1773160400

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160400 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x56b8df1d0d704ad119f31879a8c1446528dbdc9130c3442ae76a2991ca1df17a"
+        "0xf2bfb7ed7dcd65fbe00aa0150c0269c1a4f5fff084ed5297594e6d445f124c54"
    }
```

```diff
    contract Automata Multisig 1 (eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract DataAvailabilityChallenge (eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3) [opstack/DataAvailabilityChallenge] {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      sourceHashes.1:
-        "0x61fee1dc963816dc535a7c3634947d11e5adf660665a8996c384ba8d74c0aab2"
+        "0x792536105c65a74aae9d01d4b764d7213c3394dccdc68e3a63a4597af1653a69"
    }
```

```diff
    contract Automata Multisig 2 (eth:0x5E2FC552288857cfE709C398Ecac448314dE1320) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
+        "0xf8af5fdaaf16ec345343ad2eabe18d487adc66afd28888f82f5a8535f6ea3fc2"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x4d4c8988a076d9b4f8e7056a3223ce908cacc5888a54ae3940f1c8d7b7aae742"
+        "0x746e4ad587cc163bea72a5fcf66f2630e64e3f1eaae8d22c2e74796633632ea6"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xa74b7baF04867E62B7824268e96144E503A23666) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
    }
```

```diff
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0x025eaa1cbd7fa48ee7b33fc45374ef90b0676ec3a15bd7224a4cb394cc343b7d"
+        "0x63821da57255c5305256d2f44b4caaaff1ba158eee88e0a4d2ad11abadaee449"
    }
```

```diff
    contract L2OutputOracle (eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
    }
```

```diff
    contract SuperchainConfig (eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
    }
```

```diff
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xe3ebd11527e7e2cc700c4894d46405fa80fdd55e1f6074a122818a25141db5f2"
+        "0x72f28b72b609048441f064a6c6b887f31613ab7b0e1d5d3a91a10dac32a66cbe"
    }
```

Generated with discovered.json: 0xd8eeca2fbc10fa82da421766dafe8f7647575bff

# Diff at Tue, 05 May 2026 10:21:57 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1773160400
- current timestamp: 1773160400

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1773160400 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract Automata Multisig 1 (eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract DataAvailabilityChallenge (eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract Automata Multisig 2 (eth:0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      deployerAddress:
+        "eth:0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
    }
```

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract ProxyAdmin (eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xa74b7baF04867E62B7824268e96144E503A23666) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract OptimismPortal (eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract L2OutputOracle (eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract SuperchainConfig (eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract L1StandardBridge (eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract AddressManager (eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

Generated with discovered.json: 0xf3d379cac5fa6ab28706cbdeeb142a12e68e6394

# Diff at Tue, 04 Nov 2025 11:32:24 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1743923255
- current timestamp: 1743923255

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1743923255 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x8594410431f0c8cc86d641b9954c3ad91e81fecc79f25ec8d62b294c44201533"
+        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
    }
```

Generated with discovered.json: 0xd5fd89995c30a7ec4170e43424ce7a83f3c647f4

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x4c2deed31490313b6409e0f06e7af164b5cbe48c

# Diff at Mon, 14 Jul 2025 12:44:47 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22208279
- current block number: 22208279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
+        "eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x24574dbF51a36b8ffaAf07B3B44eC0a261731fB2"
+        "eth:0x24574dbF51a36b8ffaAf07B3B44eC0a261731fB2"
      values.$pastUpgrades.0.2.0:
-        "0x24574dbF51a36b8ffaAf07B3B44eC0a261731fB2"
+        "eth:0x24574dbF51a36b8ffaAf07B3B44eC0a261731fB2"
      values.messenger:
-        "0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      values.MESSENGER:
-        "0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      implementationNames.0x00bd00c5C7F60e222D9CB8040270Ba929241A280:
-        "Proxy"
      implementationNames.0x24574dbF51a36b8ffaAf07B3B44eC0a261731fB2:
-        "L1ERC721Bridge"
      implementationNames.eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280:
+        "Proxy"
      implementationNames.eth:0x24574dbF51a36b8ffaAf07B3B44eC0a261731fB2:
+        "L1ERC721Bridge"
    }
```

```diff
    contract Automata Multisig 1 (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      address:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
+        "eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
+        "eth:0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
      values.$members.1:
-        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
+        "eth:0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
      values.$members.2:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      values.$members.3:
-        "0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
      implementationNames.0x03eC1C43434E2f910A2fb984906cd2470fdb39c8:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA Automata (0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91) {
    +++ description: None
      address:
-        "0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
+        "eth:0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91"
    }
```

```diff
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      address:
-        "0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
+        "eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x5206FAA5f1686697188FAe8e6347eAc5575Ed6e3"
+        "eth:0x5206FAA5f1686697188FAe8e6347eAc5575Ed6e3"
      values.$pastUpgrades.0.2.0:
-        "0x5206FAA5f1686697188FAe8e6347eAc5575Ed6e3"
+        "eth:0x5206FAA5f1686697188FAe8e6347eAc5575Ed6e3"
      values.owner:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
+        "eth:0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      implementationNames.0x08c5DCDD5e46d31CC1591ee15b084663507597f3:
-        "Proxy"
      implementationNames.0x5206FAA5f1686697188FAe8e6347eAc5575Ed6e3:
-        "DataAvailabilityChallenge"
      implementationNames.eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3:
+        "Proxy"
      implementationNames.eth:0x5206FAA5f1686697188FAe8e6347eAc5575Ed6e3:
+        "DataAvailabilityChallenge"
    }
```

```diff
    EOA  (0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3) {
    +++ description: None
      address:
-        "0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
+        "eth:0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
    }
```

```diff
    EOA  (0x373771221e39e1Ca16e981179CEcF1bE38ac70d9) {
    +++ description: None
      address:
-        "0x373771221e39e1Ca16e981179CEcF1bE38ac70d9"
+        "eth:0x373771221e39e1Ca16e981179CEcF1bE38ac70d9"
    }
```

```diff
    EOA  (0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2) {
    +++ description: None
      address:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
+        "eth:0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
    }
```

```diff
    EOA  (0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6) {
    +++ description: None
      address:
-        "0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
+        "eth:0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
    }
```

```diff
    contract Automata Multisig 2 (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      address:
-        "0x5E2FC552288857cfE709C398Ecac448314dE1320"
+        "eth:0x5E2FC552288857cfE709C398Ecac448314dE1320"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
+        "eth:0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
      values.$members.1:
-        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
+        "eth:0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
      values.$members.2:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      values.$members.3:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
+        "eth:0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      implementationNames.0x5E2FC552288857cfE709C398Ecac448314dE1320:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0x5E2FC552288857cfE709C398Ecac448314dE1320:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x2705B4628552F8F9E5f39DBb5a3Ec47B20cf6EA3"
+        "eth:0x2705B4628552F8F9E5f39DBb5a3Ec47B20cf6EA3"
      values.$pastUpgrades.0.2.0:
-        "0x2705B4628552F8F9E5f39DBb5a3Ec47B20cf6EA3"
+        "eth:0x2705B4628552F8F9E5f39DBb5a3Ec47B20cf6EA3"
      values.batcherHash:
-        "0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
+        "eth:0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
      values.batchInbox:
-        "0xff00000000000000000000000000000001111111"
+        "eth:0xff00000000000000000000000000000001111111"
      values.disputeGameFactory:
-        "0xB52337F38747D6931f2976eEa24A3f3F6B7CDEA2"
+        "eth:0xB52337F38747D6931f2976eEa24A3f3F6B7CDEA2"
      values.gasPayingToken.addr_:
-        "0xA2120b9e674d3fC3875f415A7DF52e382F141225"
+        "eth:0xA2120b9e674d3fC3875f415A7DF52e382F141225"
      values.l1CrossDomainMessenger:
-        "0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      values.l1ERC721Bridge:
-        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
+        "eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      values.l1StandardBridge:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      values.optimismMintableERC20Factory:
-        "0xa74b7baF04867E62B7824268e96144E503A23666"
+        "eth:0xa74b7baF04867E62B7824268e96144E503A23666"
      values.optimismPortal:
-        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      values.owner:
-        "0x5E2FC552288857cfE709C398Ecac448314dE1320"
+        "eth:0x5E2FC552288857cfE709C398Ecac448314dE1320"
      values.sequencerInbox:
-        "0xff00000000000000000000000000000001111111"
+        "eth:0xff00000000000000000000000000000001111111"
      values.unsafeBlockSigner:
-        "0x373771221e39e1Ca16e981179CEcF1bE38ac70d9"
+        "eth:0x373771221e39e1Ca16e981179CEcF1bE38ac70d9"
      implementationNames.0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00:
-        "Proxy"
      implementationNames.0x2705B4628552F8F9E5f39DBb5a3Ec47B20cf6EA3:
-        "SystemConfig"
      implementationNames.eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00:
+        "Proxy"
      implementationNames.eth:0x2705B4628552F8F9E5f39DBb5a3Ec47B20cf6EA3:
+        "SystemConfig"
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      address:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.addressManager:
-        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
+        "eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      values.owner:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
+        "eth:0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      implementationNames.0x7617f4a55d62b9EE49578D9C90593e58E607415F:
-        "ProxyAdmin"
      implementationNames.eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F:
+        "ProxyAdmin"
    }
```

```diff
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0xe691A05BE8323Ce70A30A7ef733962A0d3b238E2"
+        "eth:0xe691A05BE8323Ce70A30A7ef733962A0d3b238E2"
      values.$pastUpgrades.0.2.0:
-        "0xe691A05BE8323Ce70A30A7ef733962A0d3b238E2"
+        "eth:0xe691A05BE8323Ce70A30A7ef733962A0d3b238E2"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      values.PORTAL:
-        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      values.ResolvedDelegateProxy_addressManager:
-        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
+        "eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      values.superchainConfig:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      values.systemConfig:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      implementationNames.0x825C858149F1E775a0f4Aeb172037B970bE7B736:
-        "ResolvedDelegateProxy"
      implementationNames.0xe691A05BE8323Ce70A30A7ef733962A0d3b238E2:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0xe691A05BE8323Ce70A30A7ef733962A0d3b238E2:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0xa5822fb7E3Fb516E518e2629E6786e93858e41F4) {
    +++ description: None
      address:
-        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
+        "eth:0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
    }
```

```diff
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0xa74b7baF04867E62B7824268e96144E503A23666"
+        "eth:0xa74b7baF04867E62B7824268e96144E503A23666"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x06Be6cB1bDaFa97662F629383B32E75aD46b312A"
+        "eth:0x06Be6cB1bDaFa97662F629383B32E75aD46b312A"
      values.$pastUpgrades.0.2.0:
-        "0x06Be6cB1bDaFa97662F629383B32E75aD46b312A"
+        "eth:0x06Be6cB1bDaFa97662F629383B32E75aD46b312A"
      values.bridge:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      values.BRIDGE:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      implementationNames.0xa74b7baF04867E62B7824268e96144E503A23666:
-        "Proxy"
      implementationNames.0x06Be6cB1bDaFa97662F629383B32E75aD46b312A:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xa74b7baF04867E62B7824268e96144E503A23666:
+        "Proxy"
      implementationNames.eth:0x06Be6cB1bDaFa97662F629383B32E75aD46b312A:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA AltLayer 3 (0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7) {
    +++ description: None
      address:
-        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
+        "eth:0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
    }
```

```diff
    EOA AltLayer 1 (0xaC79765A73eB9dcBd3c427181E6819902AE25b48) {
    +++ description: None
      address:
-        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
+        "eth:0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
    }
```

```diff
    EOA AltLayer 2 (0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2) {
    +++ description: None
      address:
-        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
+        "eth:0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
    }
```

```diff
    EOA  (0xC3515A4bb0028E7548819df04160e2248d86eDE8) {
    +++ description: None
      address:
-        "0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+        "eth:0xC3515A4bb0028E7548819df04160e2248d86eDE8"
    }
```

```diff
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x387422038358EE160aC57Dcd7aF73F9CC9401749"
+        "eth:0x387422038358EE160aC57Dcd7aF73F9CC9401749"
      values.$pastUpgrades.0.2.0:
-        "0x387422038358EE160aC57Dcd7aF73F9CC9401749"
+        "eth:0x387422038358EE160aC57Dcd7aF73F9CC9401749"
      values.guardian:
-        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
+        "eth:0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
      values.l2Oracle:
-        "0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      values.systemConfig:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      implementationNames.0xD52ba64CBE1e3B44167f810622fBef36bE24d95c:
-        "Proxy"
      implementationNames.0x387422038358EE160aC57Dcd7aF73F9CC9401749:
-        "OptimismPortal"
      implementationNames.eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c:
+        "Proxy"
      implementationNames.eth:0x387422038358EE160aC57Dcd7aF73F9CC9401749:
+        "OptimismPortal"
    }
```

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"
+        "eth:0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"
      values.$pastUpgrades.0.2.0:
-        "0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"
+        "eth:0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"
      values.$pastUpgrades.1.2.0:
-        "0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"
+        "eth:0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"
      values.$pastUpgrades.2.2.0:
-        "0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"
+        "eth:0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"
+++ severity: HIGH
      values.challenger:
-        "0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+        "eth:0xC3515A4bb0028E7548819df04160e2248d86eDE8"
      values.CHALLENGER:
-        "0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+        "eth:0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+++ severity: HIGH
      values.proposer:
-        "0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
+        "eth:0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
      values.PROPOSER:
-        "0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
+        "eth:0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
      implementationNames.0xdbf381984c4515Fe3285D3C55fDfb3054C52c261:
-        "Proxy"
      implementationNames.0xf31575705C047eC4D3Eb05F0917B9aA404179e3A:
-        "L2OutputOracle"
      implementationNames.eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261:
+        "Proxy"
      implementationNames.eth:0xf31575705C047eC4D3Eb05F0917B9aA404179e3A:
+        "L2OutputOracle"
    }
```

```diff
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x8486fB8acCE33702EAd543D234e904eDfB35E220"
+        "eth:0x8486fB8acCE33702EAd543D234e904eDfB35E220"
      values.$pastUpgrades.0.2.0:
-        "0x8486fB8acCE33702EAd543D234e904eDfB35E220"
+        "eth:0x8486fB8acCE33702EAd543D234e904eDfB35E220"
      values.guardian:
-        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
+        "eth:0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
      implementationNames.0xDf87154Ed6cF332931b70014bA3d9dF423074FfF:
-        "Proxy"
      implementationNames.0x8486fB8acCE33702EAd543D234e904eDfB35E220:
-        "SuperchainConfig"
      implementationNames.eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF:
+        "Proxy"
      implementationNames.eth:0x8486fB8acCE33702EAd543D234e904eDfB35E220:
+        "SuperchainConfig"
    }
```

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      values.$admin:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      values.$implementation:
-        "0x5Bf18b3c88b0B04BDC2C8F0c55362D14aCFB2168"
+        "eth:0x5Bf18b3c88b0B04BDC2C8F0c55362D14aCFB2168"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      values.MESSENGER:
-        "0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      values.systemConfig:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      implementationNames.0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5:
-        "L1ChugSplashProxy"
      implementationNames.0x5Bf18b3c88b0B04BDC2C8F0c55362D14aCFB2168:
-        "L1StandardBridge"
      implementationNames.eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x5Bf18b3c88b0B04BDC2C8F0c55362D14aCFB2168:
+        "L1StandardBridge"
    }
```

```diff
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
+        "eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      values.owner:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      implementationNames.0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6:
-        "AddressManager"
      implementationNames.eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6:
+        "AddressManager"
    }
```

```diff
    EOA  (0xff00000000000000000000000000000001111111) {
    +++ description: None
      address:
-        "0xff00000000000000000000000000000001111111"
+        "eth:0xff00000000000000000000000000000001111111"
    }
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Automata Multisig 1 (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3)
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
```

```diff
+   Status: CREATED
    contract Automata Multisig 2 (0x5E2FC552288857cfE709C398Ecac448314dE1320)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

Generated with discovered.json: 0xacd7c3f1e36de056abc67fd77d155ae58ee77280

# Diff at Mon, 14 Jul 2025 08:02:43 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22208279
- current block number: 22208279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x0e5348fdd3871a65a5af8822eade0c308082dd92

# Diff at Fri, 04 Jul 2025 12:18:53 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22208279
- current block number: 22208279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    contract Automata Multisig 1 (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.0.from:
-        "ethereum:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
+        "eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.1.from:
-        "ethereum:0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
+        "eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.2.from:
-        "ethereum:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
+        "eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.3.from:
-        "ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.4.from:
-        "ethereum:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.5.from:
-        "ethereum:0xa74b7baF04867E62B7824268e96144E503A23666"
+        "eth:0xa74b7baF04867E62B7824268e96144E503A23666"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.6.from:
-        "ethereum:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.7.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.8.from:
-        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      receivedPermissions.9.from:
-        "ethereum:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
+        "eth:0x7617f4a55d62b9EE49578D9C90593e58E607415F"
    }
```

```diff
    EOA  (0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
    }
```

```diff
    EOA  (0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
+        "eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
    }
```

```diff
    EOA  (0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      receivedPermissions.1.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
    }
```

```diff
    contract Automata Multisig 2 (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
+        "eth:0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
+        "eth:0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
+        "eth:0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "eth:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
+        "eth:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xa74b7baF04867E62B7824268e96144E503A23666"
+        "eth:0xa74b7baF04867E62B7824268e96144E503A23666"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      directlyReceivedPermissions.9.from:
-        "ethereum:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "eth:0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
    }
```

```diff
    EOA  (0xa5822fb7E3Fb516E518e2629E6786e93858e41F4) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
+        "eth:0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      receivedPermissions.1.from:
-        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "eth:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
    }
```

```diff
    EOA  (0xC3515A4bb0028E7548819df04160e2248d86eDE8) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      receivedPermissions.1.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "eth:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
    }
```

Generated with discovered.json: 0x3b792a56eca01362732b7349899f9f63a6c90b77

# Diff at Mon, 16 Jun 2025 08:41:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22208279
- current block number: 22208279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    contract Automata Multisig 1 (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      receivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00","role":"admin","via":[{"address":"ethereum:0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}
      receivedPermissions.8.from:
-        "ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      receivedPermissions.7.from:
-        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      receivedPermissions.6.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "ethereum:0xa74b7baF04867E62B7824268e96144E503A23666"
      receivedPermissions.5.from:
-        "ethereum:0xa74b7baF04867E62B7824268e96144E503A23666"
+        "ethereum:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00","role":"admin"}
      directlyReceivedPermissions.8.from:
-        "ethereum:0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
+        "ethereum:0xa74b7baF04867E62B7824268e96144E503A23666"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xa74b7baF04867E62B7824268e96144E503A23666"
+        "ethereum:0x825C858149F1E775a0f4Aeb172037B970bE7B736"
    }
```

```diff
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
    }
```

Generated with discovered.json: 0x1f0b659660ea7d75b5a7e87475d151b556b77347

# Diff at Fri, 30 May 2025 06:55:11 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22208279
- current block number: 22208279

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xe0ed6170c677ed862e748ca5868417855a0ff991

# Diff at Fri, 23 May 2025 09:40:53 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22208279
- current block number: 22208279

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    contract Automata Multisig 1 (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.from:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      receivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.from:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
+        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.from:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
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
    EOA  (0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    EOA  (0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0xdbf381984c4515Fe3285D3C55fDfb3054C52c261","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract Automata Multisig 2 (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      directlyReceivedPermissions.8.role:
+        "admin"
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.from:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
+        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      directlyReceivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.from:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
+        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
+        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xa5822fb7E3Fb516E518e2629E6786e93858e41F4) {
    +++ description: None
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    EOA  (0xC3515A4bb0028E7548819df04160e2248d86eDE8) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"challenge","from":"0xdbf381984c4515Fe3285D3C55fDfb3054C52c261","role":".CHALLENGER"}
      receivedPermissions.0.role:
+        ".challenger"
    }
```

Generated with discovered.json: 0x59de1f0de45c545ff6cbe6d0210ac2a0ec04c9bb

# Diff at Tue, 29 Apr 2025 08:19:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22208279
- current block number: 22208279

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22208279 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      issuedPermissions:
-        [{"permission":"interact","to":"0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2","description":"can upgrade the parameters of DA challenges like the bond size or refund percentages, potentially making challenges infeasable or insecure.","via":[]},{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5E2FC552288857cfE709C398Ecac448314dE1320","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3","via":[]},{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0xa5822fb7E3Fb516E518e2629E6786e93858e41F4","via":[]},{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xC3515A4bb0028E7548819df04160e2248d86eDE8","via":[]},{"permission":"propose","to":"0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6","via":[]},{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0xa5822fb7E3Fb516E518e2629E6786e93858e41F4","via":[]},{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

```diff
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x03eC1C43434E2f910A2fb984906cd2470fdb39c8","description":"set and change address mappings.","via":[{"address":"0x7617f4a55d62b9EE49578D9C90593e58E607415F"}]}]
    }
```

Generated with discovered.json: 0x05fa10e138e7f792cbdf4f56f172ef1a203786ba

# Diff at Sun, 06 Apr 2025 08:20:45 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02dea11f7707601873600e275c4e2b7792c1a190 block: 21715439
- current block number: 22208279

## Description

Operators change, no change to implementations.

## Watched changes

```diff
    contract undefined (0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"0x08c5DCDD5e46d31CC1591ee15b084663507597f3","description":"can upgrade the parameters of DA challenges like the bond size or refund percentages, potentially making challenges infeasable or insecure."}
      receivedPermissions.0.from:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
+        "0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      receivedPermissions.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "can upgrade the parameters of DA challenges like the bond size or refund percentages, potentially making challenges infeasable or insecure."
      receivedPermissions.0.via:
-        [{"address":"0x5E2FC552288857cfE709C398Ecac448314dE1320"}]
    }
```

```diff
    contract Automata Multisig 2 (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      directlyReceivedPermissions:
-        [{"permission":"interact","from":"0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}]
      values.$members.3:
+        "0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2"
      values.$members.2:
+        "0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7"
      values.$members.1:
+        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      values.$members.0:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
+        "0xaC79765A73eB9dcBd3c427181E6819902AE25b48"
      values.$threshold:
-        1
+        3
      values.multisigThreshold:
-        "1 of 1 (100%)"
+        "3 of 4 (75%)"
      receivedPermissions:
+        [{"permission":"interact","from":"0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."}]
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1.to:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
+        "0x5E2FC552288857cfE709C398Ecac448314dE1320"
      issuedPermissions.1.via.0:
-        {"address":"0x5E2FC552288857cfE709C398Ecac448314dE1320"}
      issuedPermissions.0.to:
-        "0x5BEF09f138921eF7985d83AAB97da1dB6E4dd190"
+        "0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
      values.batcherHash:
-        "0x5BEF09f138921eF7985d83AAB97da1dB6E4dd190"
+        "0x12a593227Efb69EA634e2169E2c0A8246BB0B1B3"
      values.unsafeBlockSigner:
-        "0xA940a669DAe672111FD02Df597Cf7De7Cf758fAD"
+        "0x373771221e39e1Ca16e981179CEcF1bE38ac70d9"
    }
```

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.1.to:
-        "0x34Faa77b4D1686E399c96deF0de31D30572eaa9F"
+        "0xC3515A4bb0028E7548819df04160e2248d86eDE8"
      issuedPermissions.0.to:
-        "0x8c6F6580C846634C5DA08c40AE308DE23006a679"
+        "0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
      values.$pastUpgrades.2:
+        ["2025-04-05T09:19:11.000Z","0xbd8864ebf2f77f87a58470897b837b3003f982efa5d088b49a1373038e3da0df",["0xf31575705C047eC4D3Eb05F0917B9aA404179e3A"]]
      values.$pastUpgrades.1:
+        ["2025-04-05T09:01:59.000Z","0x92cdc220f2e504336fecf2a06ac21865e046c90315e6902d04597397628505b8",["0xA9D78F579f1B30194F3c2Ca1987A9B91A33BDF08"]]
      values.$upgradeCount:
-        1
+        3
+++ severity: HIGH
      values.challenger:
-        "0x34Faa77b4D1686E399c96deF0de31D30572eaa9F"
+        "0xC3515A4bb0028E7548819df04160e2248d86eDE8"
      values.CHALLENGER:
-        "0x34Faa77b4D1686E399c96deF0de31D30572eaa9F"
+        "0xC3515A4bb0028E7548819df04160e2248d86eDE8"
+++ severity: HIGH
      values.proposer:
-        "0x8c6F6580C846634C5DA08c40AE308DE23006a679"
+        "0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
      values.PROPOSER:
-        "0x8c6F6580C846634C5DA08c40AE308DE23006a679"
+        "0x5B08eCA5C0cc5Ea1EBF03881c30EbF800f76F5a6"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract Automata Multisig 1 (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      name:
-        "AutomataUpgradeMultisig"
+        "Automata Multisig 1"
    }
```

```diff
    contract Automata (0x08A650c7ADF9c79a7d4157FCb8E670D9645e3A91) {
    +++ description: None
      name:
+        "Automata"
    }
```

```diff
    contract Automata Multisig 2 (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      name:
-        "AutomataOpsMultisig"
+        "Automata Multisig 2"
    }
```

```diff
    contract AltLayer 3 (0xa8AC7D03BEb92Fa3E6030AEB21629D00Ffb66dD7) {
    +++ description: None
      name:
+        "AltLayer 3"
    }
```

```diff
    contract AltLayer 1 (0xaC79765A73eB9dcBd3c427181E6819902AE25b48) {
    +++ description: None
      name:
+        "AltLayer 1"
    }
```

```diff
    contract AltLayer 2 (0xB5b01E638CEF6AE50462A487d70005D6fe85eCf2) {
    +++ description: None
      name:
+        "AltLayer 2"
    }
```

Generated with discovered.json: 0x484a8c3ed3a7166d5176d36fe7018d1a0c0e772a

# Diff at Thu, 27 Mar 2025 11:14:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21715439
- current block number: 21715439

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x9338f57f1bd031d698b1d74942afe6033fd571ad

# Diff at Wed, 19 Mar 2025 13:04:25 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21715439
- current block number: 21715439

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract undefined (0x34Faa77b4D1686E399c96deF0de31D30572eaa9F) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0x8c6F6580C846634C5DA08c40AE308DE23006a679) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x0a90996c48fb5d31a055a5f7658f0edd9234068d

# Diff at Tue, 04 Mar 2025 11:25:26 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21715439
- current block number: 21715439

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0xd7d440114f27b754de7b358088c61f16edaf4111

# Diff at Tue, 04 Mar 2025 10:38:58 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21715439
- current block number: 21715439

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        20323396
    }
```

```diff
    contract AutomataUpgradeMultisig (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      sinceBlock:
+        20323376
    }
```

```diff
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      sinceBlock:
+        20323388
    }
```

```diff
    contract AutomataOpsMultisig (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      sinceBlock:
+        21709637
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        20323392
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      sinceBlock:
+        20323379
    }
```

```diff
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        20323394
    }
```

```diff
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        20323395
    }
```

```diff
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        20323391
    }
```

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        20323398
    }
```

```diff
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        20323382
    }
```

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        20323393
    }
```

```diff
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        20323377
    }
```

Generated with discovered.json: 0x2af773e8e7f4c6a5cb006f2c20c3263d27300dad

# Diff at Wed, 26 Feb 2025 10:32:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21715439
- current block number: 21715439

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0x2bf90bb52825a68624e172f1f493556925b02606

# Diff at Fri, 21 Feb 2025 14:05:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21715439
- current block number: 21715439

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x1214977a5b12d39fc3898882d7e1526bc86aaa6d

# Diff at Fri, 21 Feb 2025 08:59:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21715439
- current block number: 21715439

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

Generated with discovered.json: 0x5cca80d24a430f13676117104569f56f2db8e6f4

# Diff at Mon, 10 Feb 2025 19:03:41 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21715439
- current block number: 21715439

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x99e06c43a4fe31a0dce4806b6f97767f90a6053d

# Diff at Tue, 04 Feb 2025 12:30:49 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21715439
- current block number: 21715439

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21715439 (main branch discovery), not current.

```diff
    contract AutomataUpgradeMultisig (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AutomataOpsMultisig (0x5E2FC552288857cfE709C398Ecac448314dE1320) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xb906696e8af033abaa34cee8305694ad7cf14f01

# Diff at Mon, 27 Jan 2025 11:06:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@43cb526d71ed01f024dced9d5aea2a30cf306714 block: 21265411
- current block number: 21715439

## Description

Automata adds an EOA as SystemConfig owner.

## Watched changes

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.via.0:
+        {"address":"0x5E2FC552288857cfE709C398Ecac448314dE1320"}
      values.owner:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
+        "0x5E2FC552288857cfE709C398Ecac448314dE1320"
    }
```

```diff
+   Status: CREATED
    contract AutomataOpsMultisig (0x5E2FC552288857cfE709C398Ecac448314dE1320)
    +++ description: None
```

## Source code changes

```diff
.../ethereum/.flat/AutomataOpsMultisig/Safe.sol    | 1088 ++++++++++++++++++++
 .../.flat/AutomataOpsMultisig/SafeProxy.p.sol      |   37 +
 2 files changed, 1125 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21265411 (main branch discovery), not current.

```diff
    contract AutomataUpgradeMultisig (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      name:
-        "AutomataMultisig"
+        "AutomataUpgradeMultisig"
    }
```

Generated with discovered.json: 0x40446be24fe195940d4df25c7158c6d34d980dc9

# Diff at Mon, 20 Jan 2025 11:09:17 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21265411
- current block number: 21265411

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21265411 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
    }
```

```diff
    contract AutomataMultisig (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8) {
    +++ description: None
      receivedPermissions.8.target:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      receivedPermissions.8.from:
+        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      receivedPermissions.7.target:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      receivedPermissions.7.from:
+        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      receivedPermissions.6.target:
-        "0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      receivedPermissions.6.from:
+        "0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      receivedPermissions.5.target:
-        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      receivedPermissions.5.from:
+        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      receivedPermissions.4.target:
-        "0xa74b7baF04867E62B7824268e96144E503A23666"
      receivedPermissions.4.from:
+        "0xa74b7baF04867E62B7824268e96144E503A23666"
      receivedPermissions.3.target:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      receivedPermissions.3.from:
+        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      receivedPermissions.2.target:
-        "0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      receivedPermissions.2.from:
+        "0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      receivedPermissions.1.target:
-        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      receivedPermissions.1.from:
+        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      receivedPermissions.0.target:
-        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      receivedPermissions.0.from:
+        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      directlyReceivedPermissions.0.target:
-        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
      directlyReceivedPermissions.0.from:
+        "0x7617f4a55d62b9EE49578D9C90593e58E607415F"
    }
```

```diff
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3) {
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
      issuedPermissions.1.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.target:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      issuedPermissions.0.to:
+        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      issuedPermissions.0.description:
+        "can upgrade the parameters of DA challenges like the bond size or refund percentages, potentially making challenges infeasable or insecure."
    }
```

```diff
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.1.target:
-        "0x5BEF09f138921eF7985d83AAB97da1dB6E4dd190"
      issuedPermissions.1.to:
+        "0x5BEF09f138921eF7985d83AAB97da1dB6E4dd190"
      issuedPermissions.0.target:
-        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      issuedPermissions.0.to:
+        "0x49eC5Bd8C9cC35Ce26b87E534d2E36980621dDD2"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F) {
    +++ description: None
      directlyReceivedPermissions.8.target:
-        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      directlyReceivedPermissions.8.from:
+        "0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5"
      directlyReceivedPermissions.7.target:
-        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      directlyReceivedPermissions.7.from:
+        "0xDf87154Ed6cF332931b70014bA3d9dF423074FfF"
      directlyReceivedPermissions.6.target:
-        "0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      directlyReceivedPermissions.6.from:
+        "0xdbf381984c4515Fe3285D3C55fDfb3054C52c261"
      directlyReceivedPermissions.5.target:
-        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      directlyReceivedPermissions.5.from:
+        "0xD52ba64CBE1e3B44167f810622fBef36bE24d95c"
      directlyReceivedPermissions.4.target:
-        "0xa74b7baF04867E62B7824268e96144E503A23666"
      directlyReceivedPermissions.4.from:
+        "0xa74b7baF04867E62B7824268e96144E503A23666"
      directlyReceivedPermissions.3.target:
-        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      directlyReceivedPermissions.3.from:
+        "0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00"
      directlyReceivedPermissions.2.target:
-        "0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      directlyReceivedPermissions.2.from:
+        "0x08c5DCDD5e46d31CC1591ee15b084663507597f3"
      directlyReceivedPermissions.1.target:
-        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      directlyReceivedPermissions.1.from:
+        "0x00bd00c5C7F60e222D9CB8040270Ba929241A280"
      directlyReceivedPermissions.0.target:
-        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
      directlyReceivedPermissions.0.from:
+        "0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6"
    }
```

```diff
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
    }
```

```diff
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.target:
-        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
      issuedPermissions.0.to:
+        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
    }
```

```diff
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.1.target:
-        "0x8c6F6580C846634C5DA08c40AE308DE23006a679"
      issuedPermissions.1.to:
+        "0x8c6F6580C846634C5DA08c40AE308DE23006a679"
      issuedPermissions.0.target:
-        "0x34Faa77b4D1686E399c96deF0de31D30572eaa9F"
      issuedPermissions.0.to:
+        "0x34Faa77b4D1686E399c96deF0de31D30572eaa9F"
    }
```

```diff
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.target:
-        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
      issuedPermissions.0.to:
+        "0xa5822fb7E3Fb516E518e2629E6786e93858e41F4"
    }
```

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x03eC1C43434E2f910A2fb984906cd2470fdb39c8"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x2ba4b0a64c6945eb82f5b38d0daaf7f2f162ff3f

# Diff at Wed, 08 Jan 2025 08:58:30 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21265411
- current block number: 21265411

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21265411 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x50304b726686499b9eb9cbf73708268f5d6658b8

# Diff at Mon, 25 Nov 2024 14:36:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21265411

## Description

Standard opstack L2 in alt-DA mode with unused DAChallenge contract (and unreferenced DisputeGame but instead L2OutputOracle).

## Initial discovery

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x00bd00c5C7F60e222D9CB8040270Ba929241A280)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AutomataMultisig (0x03eC1C43434E2f910A2fb984906cd2470fdb39c8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DataAvailabilityChallenge (0x08c5DCDD5e46d31CC1591ee15b084663507597f3)
    +++ description: The DataAvailabilityChallenge contract is used to challenge the full availability of data behind commimted transaction data hashes. See the technology section for more details.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x72934D7AEDC1A2d889ca89Aaf064CD9455E64d00)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x7617f4a55d62b9EE49578D9C90593e58E607415F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x825C858149F1E775a0f4Aeb172037B970bE7B736)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0xa74b7baF04867E62B7824268e96144E503A23666)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xD52ba64CBE1e3B44167f810622fBef36bE24d95c)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xdbf381984c4515Fe3285D3C55fDfb3054C52c261)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xDf87154Ed6cF332931b70014bA3d9dF423074FfF)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xE639919b92AB6DD238aEACc6F2A8d6e355D17bd5)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract AddressManager (0xF1C911e0c1E6dd08c8a7C80c9890e2037e0504c6)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

