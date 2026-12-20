Generated with discovered.json: 0x4a4a466346e41766f9f015a91e2d8131603bd8cc

# Diff at Mon, 14 Dec 2026 17:52:52 GMT:

- id: eec5f6e3
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1777390951
- current timestamp: 1777390951

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract ProxyAdmin (eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L2OutputOracle (eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract EthernityMultisig (eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Gelato Multisig (eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x4200000000000000000000000000000000000015","eth:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

Generated with discovered.json: 0x47543a9830c57558da1858611ba842b43f90df14

# Diff at Fri, 16 Oct 2026 09:37:46 GMT:

- id: 9a15b9fe
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1777390951
- current timestamp: 1777390951

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) [opstack/SystemConfig] {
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
    contract AddressManager (eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x567d028b27d7082b7e0f38981f5dd5f07ad0d204

# Diff at Wed, 23 Sep 2026 05:46:20 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1777390951
- current timestamp: 1777390951

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      directlyReceivedPermissions.7.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.7.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) [opstack/L1CrossDomainMessenger] {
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
    contract AddressManager (eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) [opstack/L1StandardBridge] {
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
    contract Gelato Multisig (eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) [GnosisSafe] {
    +++ description: None
      receivedPermissions.12.role:
-        ".$admin"
+        "admin"
      receivedPermissions.12.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) [opstack/OptimismPortal] {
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

Generated with discovered.json: 0x7f3a0cf3c07c87187170d38c9f50cc01811e5964

# Diff at Mon, 21 Sep 2026 11:24:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1777390951
- current timestamp: 1777390951

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) [opstack/L1CrossDomainMessenger] {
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
    contract L1StandardBridge (eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) [opstack/L1StandardBridge] {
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
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xa4d91a6f65d5ba889297f1441b6ae33f4ce62920

# Diff at Fri, 18 Sep 2026 10:24:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1777390951
- current timestamp: 1777390951

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

Generated with discovered.json: 0x1b4301ab4160921c6e6cc48a3d906bb46a721b25

# Diff at Tue, 09 Jun 2026 12:43:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1777390951
- current timestamp: 1777390951

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    EOA  (eth:0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract Gelato Multisig (eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4","role":".challenger"}
      receivedPermissions.1.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.1.role:
-        ".CHALLENGER"
+        ".challenger"
      receivedPermissions.1.permission:
-        "challenge"
+        "interact"
      receivedPermissions.2.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.2.role:
-        ".guardian"
+        ".CHALLENGER"
      receivedPermissions.2.from:
-        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.3.from:
-        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

```diff
    EOA  (eth:0xF49212F977986347b73345D382a811e148751eED) {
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

Generated with discovered.json: 0xa27f206440e2c59083397012005f9188425ac1bd

# Diff at Fri, 15 May 2026 12:35:53 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1777390951
- current timestamp: 1777390951

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    EOA  (eth:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682) {
    +++ description: None
      sourceHashes.0:
-        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
+        "0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"
    }
```

Generated with discovered.json: 0xe151369bff3ad0ce74ed8e0b4941a062cc758165

# Diff at Fri, 08 May 2026 07:51:18 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777390951
- current timestamp: 1777390951

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0xe038348a5096e5fabd6264cc71bf88fecdd70c4a0e6c891d657ad0ce2e952342"
    }
```

```diff
    contract L2OutputOracle (eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
    }
```

```diff
    contract SuperchainConfig (eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xd11ebc38ae875b9412d457a72f0a1fcd3e10098f5c74ff8d7139c4afd4edcf27"
+        "0x218b85a795c700ed4b19eab9e684d629273bacbc230c95f2624c012f2052a159"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x6bee26e08bb3e482693649b598e8c0423de9025ebebdc773e9a2f9aa6f362478"
+        "0x96785d7bfc102ca5008d9c4af7edfdce509f5f73c3b0779a902afc7725a0b633"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
    }
```

```diff
    EOA  (eth:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682) {
    +++ description: None
      sourceHashes.0:
-        "0x41c6ce964a4ef3e910f9ddf78152734dae8d1b1094ffc8334c50249a3b112bbf"
+        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
    }
```

```diff
    contract L1StandardBridge (eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x0c1c0a5eff46fa1b105a2cabe6ce2b7a7fbac2f58af57392b196f8fe5768bd2a"
+        "0xa49036e4a5541250bcfbe69936ca385f921272eb68f775edc58fe130309709b7"
    }
```

```diff
    contract EthernityMultisig (eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract Gelato Multisig (eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0x8c9491e689f31c280886abc8ea05ec6ac8d5394be56da8048ab9efeca67c4a3c"
+        "0xb8308c5a25dabece9395ce1b347859fe230530cb210e57358cc39bcef21ae017"
    }
```

Generated with discovered.json: 0x3baa498a027276124bff808236b14e664ca33606

# Diff at Tue, 05 May 2026 10:22:09 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777390951
- current timestamp: 1777390951

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777390951 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract ProxyAdmin (eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract L2OutputOracle (eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract SuperchainConfig (eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract AddressManager (eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract L1StandardBridge (eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract EthernityMultisig (eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract Gelato Multisig (eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      deployerAddress:
+        "eth:0x28bB9385A588EF4747264D19B9A9F1603591680c"
    }
```

```diff
    contract OptimismPortal (eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

Generated with discovered.json: 0xc7c55816dd5ef776db698e851f2ce5cc3e8cee41

# Diff at Tue, 28 Apr 2026 15:44:02 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@0695512a70f7175257fb7756eb2008702d3f0dc5 block: 1774433960
- current timestamp: 1777390951

## Description

Gelato Multisig (`eth:0xBeA2Bc85...`) member rotation: 5 signers removed (`0x349f3839`, `0xB65540bB`, `0x58edE8C6`, `0x28bB9385`, `0x5bE3E96C`), 1 added (`0x6a0A93Cd`). Threshold dropped 4→3 and total signers 9→5 (44% → 60%). Shared multisig — same change observed on `ink`, `lisk`, `everclear`, `reya`, and `educhain` (arb1).

## Watched changes

```diff
-   Status: DELETED
    EOA  (eth:0x28bB9385A588EF4747264D19B9A9F1603591680c)
    +++ description: None
```

```diff
-   Status: DELETED
    EOA  (eth:0xB65540bBA534E88EB4a5062D0E6519C07063b259)
    +++ description: None
```

```diff
    contract Gelato Multisig (eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      values.$members.0:
-        "eth:0x349f3839012DB2271e1BeC68F1668471D175Adb9"
      values.$members.1:
-        "eth:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
      values.$members.2:
-        "eth:0x58edE8C66A15f23c61b8EadD1191FdaD904f7a87"
      values.$members.3:
-        "eth:0x28bB9385A588EF4747264D19B9A9F1603591680c"
      values.$members.5:
-        "eth:0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "eth:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682"
      values.$threshold:
-        4
+        3
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "3 of 5 (60%)"
    }
```

```diff
+   Status: CREATED
    EOA  (eth:0x6a0A93Cd6d6FB7a36bF6234ef4650Bf9474e7682)
    +++ description: None
```

Generated with discovered.json: 0xaedb966d080e5987d0c5f660aaf14d3ca1013237

# Diff at Wed, 25 Mar 2026 10:20:23 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5f335de80b3c24849b3bcc1271bae84dc6e931f7 block: 1764334089
- current timestamp: 1774433960

## Description

A Gelato Multisig signer (0x28bB9385A588EF4747264D19B9A9F1603591680c) has set an EIP-7702 delegation to an EIP7702StatelessDeleGator contract.
## Watched changes

```diff
    EOA  (eth:0x28bB9385A588EF4747264D19B9A9F1603591680c) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x41c6ce964a4ef3e910f9ddf78152734dae8d1b1094ffc8334c50249a3b112bbf"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0x28bB9385A588EF4747264D19B9A9F1603591680c","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x4831558cc7e858c354d05912425f7b608f63f175997992468f288e0d88c4cc50","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0xa7f4804346b36086192e28731f9a6cd727625525

# Diff at Fri, 28 Nov 2025 12:49:30 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@279d1ad356551e0a039b2400b6ca3bfd5e1e0974 block: 1752570443
- current timestamp: 1764334089

## Description

EOA delegated to 7702 Calibur wallet.

## Watched changes

```diff
    EOA  (eth:0xB65540bBA534E88EB4a5062D0E6519C07063b259) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      template:
+        "uniswap/calibur7702"
      sourceHashes:
+        ["0xb3eb47d8d57eba02013e5d347d05147f7ac072ef2e5e4e1f9a5c6fbced93f8b0"]
      values:
+        {"$implementation":"eth:0x000000009B1D0aF20D8C6d0A44e162d11F9b8f00","CUSTOM_STORAGE_ROOT":"0x3b86514c5c56b21f08d8e56ab090292e07c2483b3e667a2a45849dcb71368600","domainBytes":"0xc7e4f5b2d381bdfacf8506a24542052ab4e951573cab4ce34bb1c9509c84cbbf06c015bd22b4c69690933c1058878ebdfef31f9aaae40bbe86d8a09fe1b2972c0000000000000000000000000000000000000000000000000000000000000001000000000000000000000000b65540bba534e88eb4a5062d0e6519c07063b259000000000000000000000000000000009b1d0af20d8c6d0a44e162d11f9b8f00","domainSeparator":"0xae1ae59b43b99665a7d7de7c1ca92017a6e8c484587869daf07b2bd3a6aa0301","eip712Domain":{"fields":"0x1f","name":"Calibur","version":"1.0.0","chainId":1,"verifyingContract":"eth:0xB65540bBA534E88EB4a5062D0E6519C07063b259","salt":"0x000000000000000000000000000000009b1d0af20d8c6d0a44e162d11f9b8f00","extensions":[]},"ENTRY_POINT":"eth:0x4337084D9E255Ff0702461CF8895CE9E3b5Ff108","keyAt":[],"keyCount":0,"keyHashes":0,"namespaceAndVersion":"Uniswap.Calibur.1.0.0"}
    }
```

Generated with discovered.json: 0xe3aee33aa186d8c58accaaf6b4dabed987555666

# Diff at Tue, 04 Nov 2025 11:32:39 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1752570443
- current timestamp: 1752570443

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1752570443 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x958268b83f73163b36af36fa55f5c0905421c07369bff2791652da02fa692a42"
+        "0xd11ebc38ae875b9412d457a72f0a1fcd3e10098f5c74ff8d7139c4afd4edcf27"
    }
```

Generated with discovered.json: 0xdd0bae03aeab90c0cd26aac31d9cd0e9e6b4c2c5

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xf85c77dbc01857bc2ab4089df2e6e3f0b82185e4

# Diff at Tue, 15 Jul 2025 09:07:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe7c3b2343ca7836e6a947e456ab91a6f0f6f592 block: 21802884
- current block number: 22923582

## Description

Gelato MS: one signer removed, one changed.

## Watched changes

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      values.$members.2:
-        "eth:0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
+        "eth:0x58edE8C66A15f23c61b8EadD1191FdaD904f7a87"
      values.$members.8:
-        "eth:0xf83bC4688979b13Da02CB94c76cEB169540760b5"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0x92943551dfea16fa561f473120b5c7527be16074

# Diff at Mon, 14 Jul 2025 12:45:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0x26dcD660CFe0ae991053dA73077914F95C15E79D"
+        "eth:0x26dcD660CFe0ae991053dA73077914F95C15E79D"
      values.$pastUpgrades.0.2.0:
-        "0x26dcD660CFe0ae991053dA73077914F95C15E79D"
+        "eth:0x26dcD660CFe0ae991053dA73077914F95C15E79D"
      values.messenger:
-        "0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      values.MESSENGER:
-        "0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      implementationNames.0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA:
-        "Proxy"
      implementationNames.0x26dcD660CFe0ae991053dA73077914F95C15E79D:
-        "L1ERC721Bridge"
      implementationNames.eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA:
+        "Proxy"
      implementationNames.eth:0x26dcD660CFe0ae991053dA73077914F95C15E79D:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e) {
    +++ description: None
      address:
-        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
+        "eth:0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
    }
```

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      address:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.addressManager:
-        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
+        "eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      values.owner:
-        "0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      implementationNames.0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f:
-        "ProxyAdmin"
      implementationNames.eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f:
+        "ProxyAdmin"
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0xC12C14d46a53a0BBAA1e71Ae42bA4fAb079E7933"
+        "eth:0xC12C14d46a53a0BBAA1e71Ae42bA4fAb079E7933"
      values.$pastUpgrades.0.2.0:
-        "0xC12C14d46a53a0BBAA1e71Ae42bA4fAb079E7933"
+        "eth:0xC12C14d46a53a0BBAA1e71Ae42bA4fAb079E7933"
+++ severity: HIGH
      values.challenger:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.CHALLENGER:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+++ severity: HIGH
      values.proposer:
-        "0xF49212F977986347b73345D382a811e148751eED"
+        "eth:0xF49212F977986347b73345D382a811e148751eED"
      values.PROPOSER:
-        "0xF49212F977986347b73345D382a811e148751eED"
+        "eth:0xF49212F977986347b73345D382a811e148751eED"
      implementationNames.0x0eB331B615030819464225Ecd373e5FFBE502DC4:
-        "Proxy"
      implementationNames.0xC12C14d46a53a0BBAA1e71Ae42bA4fAb079E7933:
-        "L2OutputOracle"
      implementationNames.eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4:
+        "Proxy"
      implementationNames.eth:0xC12C14d46a53a0BBAA1e71Ae42bA4fAb079E7933:
+        "L2OutputOracle"
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0xD3fc43F83E0f287b9438cE323AC0Da8dEf28c65b"
+        "eth:0xD3fc43F83E0f287b9438cE323AC0Da8dEf28c65b"
      values.$pastUpgrades.0.2.0:
-        "0xD3fc43F83E0f287b9438cE323AC0Da8dEf28c65b"
+        "eth:0xD3fc43F83E0f287b9438cE323AC0Da8dEf28c65b"
      values.guardian:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      implementationNames.0x14B768F93f256Ad8D2d018930DBdAe61306c4752:
-        "Proxy"
      implementationNames.0xD3fc43F83E0f287b9438cE323AC0Da8dEf28c65b:
-        "SuperchainConfig"
      implementationNames.eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752:
+        "Proxy"
      implementationNames.eth:0xD3fc43F83E0f287b9438cE323AC0Da8dEf28c65b:
+        "SuperchainConfig"
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0xe9670A42Fd1433c29Eda37eE63EF96A3277A9b93"
+        "eth:0xe9670A42Fd1433c29Eda37eE63EF96A3277A9b93"
      values.$pastUpgrades.0.2.0:
-        "0xe9670A42Fd1433c29Eda37eE63EF96A3277A9b93"
+        "eth:0xe9670A42Fd1433c29Eda37eE63EF96A3277A9b93"
      values.batcherHash:
-        "0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF"
+        "eth:0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF"
      values.batchInbox:
-        "0xfF00000000000000000000000000000000000183"
+        "eth:0xfF00000000000000000000000000000000000183"
      values.disputeGameFactory:
-        "0xFcdb270B674911D321F1014c347EaBB1c55134FB"
+        "eth:0xFcdb270B674911D321F1014c347EaBB1c55134FB"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      values.l1ERC721Bridge:
-        "0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      values.l1StandardBridge:
-        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      values.optimismMintableERC20Factory:
-        "0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      values.optimismPortal:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      values.owner:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.sequencerInbox:
-        "0xfF00000000000000000000000000000000000183"
+        "eth:0xfF00000000000000000000000000000000000183"
      values.unsafeBlockSigner:
-        "0xD1705B4FFFc540EDeD73046ee1F3A8Db10d143f8"
+        "eth:0xD1705B4FFFc540EDeD73046ee1F3A8Db10d143f8"
      implementationNames.0x20c3035C92bdB4C461242571EeAc59EeD03Df931:
-        "Proxy"
      implementationNames.0xe9670A42Fd1433c29Eda37eE63EF96A3277A9b93:
-        "SystemConfig"
      implementationNames.eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931:
+        "Proxy"
      implementationNames.eth:0xe9670A42Fd1433c29Eda37eE63EF96A3277A9b93:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0xcfB7B0E4f49782CE44A2f590180ecE5Ea3FF43e5"
+        "eth:0xcfB7B0E4f49782CE44A2f590180ecE5Ea3FF43e5"
      values.$pastUpgrades.0.2.0:
-        "0xcfB7B0E4f49782CE44A2f590180ecE5Ea3FF43e5"
+        "eth:0xcfB7B0E4f49782CE44A2f590180ecE5Ea3FF43e5"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      values.PORTAL:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      values.ResolvedDelegateProxy_addressManager:
-        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
+        "eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      values.superchainConfig:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      values.systemConfig:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      implementationNames.0x226A1e4A3D8e64A9De8423F9344348c179C72CB2:
-        "ResolvedDelegateProxy"
      implementationNames.0xcfB7B0E4f49782CE44A2f590180ecE5Ea3FF43e5:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0xcfB7B0E4f49782CE44A2f590180ecE5Ea3FF43e5:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0x28bB9385A588EF4747264D19B9A9F1603591680c) {
    +++ description: None
      address:
-        "0x28bB9385A588EF4747264D19B9A9F1603591680c"
+        "eth:0x28bB9385A588EF4747264D19B9A9F1603591680c"
    }
```

```diff
    EOA  (0x349f3839012DB2271e1BeC68F1668471D175Adb9) {
    +++ description: None
      address:
-        "0x349f3839012DB2271e1BeC68F1668471D175Adb9"
+        "eth:0x349f3839012DB2271e1BeC68F1668471D175Adb9"
    }
```

```diff
    EOA  (0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF) {
    +++ description: None
      address:
-        "0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF"
+        "eth:0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0x7f3710c09FcB168d11E4761c8e2683f3d207b202"
+        "eth:0x7f3710c09FcB168d11E4761c8e2683f3d207b202"
      values.$pastUpgrades.0.2.0:
-        "0x7f3710c09FcB168d11E4761c8e2683f3d207b202"
+        "eth:0x7f3710c09FcB168d11E4761c8e2683f3d207b202"
      values.bridge:
-        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      values.BRIDGE:
-        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      implementationNames.0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914:
-        "Proxy"
      implementationNames.0x7f3710c09FcB168d11E4761c8e2683f3d207b202:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914:
+        "Proxy"
      implementationNames.eth:0x7f3710c09FcB168d11E4761c8e2683f3d207b202:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
+        "eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      values.owner:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      implementationNames.0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9:
-        "AddressManager"
      implementationNames.eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9:
+        "AddressManager"
    }
```

```diff
    EOA  (0x547D0F472309e4239b296D01e03bEDc101241a26) {
    +++ description: None
      address:
-        "0x547D0F472309e4239b296D01e03bEDc101241a26"
+        "eth:0x547D0F472309e4239b296D01e03bEDc101241a26"
    }
```

```diff
    EOA  (0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d) {
    +++ description: None
      address:
-        "0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "eth:0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
    }
```

```diff
    EOA  (0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2) {
    +++ description: None
      address:
-        "0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
+        "eth:0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
    }
```

```diff
    EOA  (0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52) {
    +++ description: None
      address:
-        "0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
+        "eth:0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0x4AEC9D641b46124f89dcf3a0C16f75053a8B836c"
+        "eth:0x4AEC9D641b46124f89dcf3a0C16f75053a8B836c"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      values.MESSENGER:
-        "0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      values.systemConfig:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      implementationNames.0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3:
-        "L1ChugSplashProxy"
      implementationNames.0x4AEC9D641b46124f89dcf3a0C16f75053a8B836c:
-        "L1StandardBridge"
      implementationNames.eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x4AEC9D641b46124f89dcf3a0C16f75053a8B836c:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621) {
    +++ description: None
      address:
-        "0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
+        "eth:0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
    }
```

```diff
    EOA  (0xB65540bBA534E88EB4a5062D0E6519C07063b259) {
    +++ description: None
      address:
-        "0xB65540bBA534E88EB4a5062D0E6519C07063b259"
+        "eth:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      address:
-        "0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      implementationNames.0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      address:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x349f3839012DB2271e1BeC68F1668471D175Adb9"
+        "eth:0x349f3839012DB2271e1BeC68F1668471D175Adb9"
      values.$members.1:
-        "0xB65540bBA534E88EB4a5062D0E6519C07063b259"
+        "eth:0xB65540bBA534E88EB4a5062D0E6519C07063b259"
      values.$members.2:
-        "0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
+        "eth:0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
      values.$members.3:
-        "0x28bB9385A588EF4747264D19B9A9F1603591680c"
+        "eth:0x28bB9385A588EF4747264D19B9A9F1603591680c"
      values.$members.4:
-        "0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
+        "eth:0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
      values.$members.5:
-        "0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "eth:0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
      values.$members.6:
-        "0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
+        "eth:0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
      values.$members.7:
-        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
+        "eth:0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
      values.$members.8:
-        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
+        "eth:0xf83bC4688979b13Da02CB94c76cEB169540760b5"
      values.$members.9:
-        "0x547D0F472309e4239b296D01e03bEDc101241a26"
+        "eth:0x547D0F472309e4239b296D01e03bEDc101241a26"
      implementationNames.0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0xD1705B4FFFc540EDeD73046ee1F3A8Db10d143f8) {
    +++ description: None
      address:
-        "0xD1705B4FFFc540EDeD73046ee1F3A8Db10d143f8"
+        "eth:0xD1705B4FFFc540EDeD73046ee1F3A8Db10d143f8"
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      values.$admin:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      values.$implementation:
-        "0x8956B5301DbB0e410b97006DdC07a8f360062D04"
+        "eth:0x8956B5301DbB0e410b97006DdC07a8f360062D04"
      values.$pastUpgrades.0.2.0:
-        "0x8956B5301DbB0e410b97006DdC07a8f360062D04"
+        "eth:0x8956B5301DbB0e410b97006DdC07a8f360062D04"
      values.guardian:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
+        "eth:0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.l2Oracle:
-        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      values.systemConfig:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      implementationNames.0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9:
-        "Proxy"
      implementationNames.0x8956B5301DbB0e410b97006DdC07a8f360062D04:
-        "OptimismPortal"
      implementationNames.eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9:
+        "Proxy"
      implementationNames.eth:0x8956B5301DbB0e410b97006DdC07a8f360062D04:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0xF49212F977986347b73345D382a811e148751eED) {
    +++ description: None
      address:
-        "0xF49212F977986347b73345D382a811e148751eED"
+        "eth:0xF49212F977986347b73345D382a811e148751eED"
    }
```

```diff
    EOA  (0xf83bC4688979b13Da02CB94c76cEB169540760b5) {
    +++ description: None
      address:
-        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
+        "eth:0xf83bC4688979b13Da02CB94c76cEB169540760b5"
    }
```

```diff
    EOA  (0xfF00000000000000000000000000000000000183) {
    +++ description: None
      address:
-        "0xfF00000000000000000000000000000000000183"
+        "eth:0xfF00000000000000000000000000000000000183"
    }
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

Generated with discovered.json: 0x42c894f993c802d6c15ee55d73b951b52211fcac

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0xfd0cc4f41579af19ceed01fb711f7ead330db005

# Diff at Fri, 04 Jul 2025 12:18:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
+        "eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
    }
```

```diff
    EOA  (0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.1.from:
-        "ethereum:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.2.from:
-        "ethereum:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.3.from:
-        "ethereum:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      receivedPermissions.4.from:
-        "ethereum:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      receivedPermissions.5.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.5.from:
-        "ethereum:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
+        "eth:0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      receivedPermissions.6.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.6.from:
-        "ethereum:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "eth:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      receivedPermissions.7.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.7.from:
-        "ethereum:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.8.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.8.from:
-        "ethereum:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "eth:0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.9.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.9.from:
-        "ethereum:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "eth:0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      receivedPermissions.10.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.10.from:
-        "ethereum:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
+        "eth:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
      receivedPermissions.11.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.11.from:
-        "ethereum:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "eth:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      receivedPermissions.12.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.12.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.12.from:
-        "ethereum:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "eth:0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      receivedPermissions.13.via.1.address:
-        "ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
+        "eth:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"
      receivedPermissions.13.via.0.address:
-        "ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
+        "eth:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      receivedPermissions.13.from:
-        "ethereum:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "eth:0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
    }
```

```diff
    EOA  (0xF49212F977986347b73345D382a811e148751eED) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.1.from:
-        "ethereum:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "eth:0x0eB331B615030819464225Ecd373e5FFBE502DC4"
    }
```

Generated with discovered.json: 0xe14fddf7efd6c8c975db74b7cd6588fd80b8e315

# Diff at Mon, 16 Jun 2025 08:41:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "ethereum:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "ethereum:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
    }
```

```diff
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.13:
+        {"permission":"upgrade","from":"ethereum:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA","role":"admin","via":[{"address":"ethereum:0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"ethereum:0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.12.from:
-        "ethereum:0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "ethereum:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      receivedPermissions.11.from:
-        "ethereum:0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "ethereum:0x226A1e4A3D8e64A9De8423F9344348c179C72CB2"
    }
```

Generated with discovered.json: 0x8b917c888abdf1b2cda39072d8571a64be18061b

# Diff at Fri, 30 May 2025 06:58:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 21802884
- current block number: 21802884

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x2cd630b5ff2b1d2be1ff93d93be7441b63e1ed92

# Diff at Fri, 23 May 2025 09:40:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21802884
- current block number: 21802884

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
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
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.12:
+        {"permission":"upgrade","from":"0x14B768F93f256Ad8D2d018930DBdAe61306c4752","role":"admin","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.11.from:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.from:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.from:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.from:
-        "0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
+        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.from:
-        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
+        "0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        ".guardian"
      receivedPermissions.5.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.5.from:
-        "0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
+        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      receivedPermissions.5.via:
-        [{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]
      receivedPermissions.5.role:
+        ".guardian"
      receivedPermissions.4.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.4.from:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      receivedPermissions.4.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.4.role:
+        ".$admin"
      receivedPermissions.4.via:
+        [{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]
      receivedPermissions.3.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.3.from:
-        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
+        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.3.via:
-        [{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]
      receivedPermissions.3.role:
+        ".CHALLENGER"
      receivedPermissions.2.role:
+        ".challenger"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xF49212F977986347b73345D382a811e148751eED) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x0eB331B615030819464225Ecd373e5FFBE502DC4","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

Generated with discovered.json: 0xc8f218cb740b3b4ba9df33f11cadf4f7dbbef1d9

# Diff at Tue, 29 Apr 2025 08:19:02 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21802884
- current block number: 21802884

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[]},{"permission":"propose","to":"0xF49212F977986347b73345D382a811e148751eED","via":[]},{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[]},{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF","via":[]},{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"set and change address mappings.","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[]},{"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}]
    }
```

Generated with discovered.json: 0x44f27fae2733646a53635f3c1f9ecf1e4760f2a7

# Diff at Thu, 27 Mar 2025 11:14:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21802884
- current block number: 21802884

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x179e7852ae37cb70cef736fd5780a08b1cc329db

# Diff at Wed, 19 Mar 2025 13:04:37 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xF49212F977986347b73345D382a811e148751eED) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xaecc22c349f84e7a6d8afb1524ce729f8431248e

# Diff at Tue, 18 Mar 2025 08:12:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21802884
- current block number: 21802884

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract Gelato Multisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      name:
-        "GelatoMultisig"
+        "Gelato Multisig"
    }
```

Generated with discovered.json: 0xc323fba942427fa17b12b103161c509fa151b62f

# Diff at Tue, 04 Mar 2025 11:25:39 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0xb243b567494978534a0b770d1b23e135eb590012

# Diff at Tue, 04 Mar 2025 10:39:08 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        20519437
    }
```

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      sinceBlock:
+        20519437
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        20519437
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        20519437
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        20519437
    }
```

```diff
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        20519437
    }
```

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        20519437
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        20519437
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        20519437
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      sinceBlock:
+        20519437
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      sinceBlock:
+        19521321
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        20519437
    }
```

Generated with discovered.json: 0xe39d5284b7dc64806c99272586868e3ef7802220

# Diff at Wed, 26 Feb 2025 10:32:34 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21802884
- current block number: 21802884

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x7cbafc5bfbb7b1f5460716fe4815ae361ff211aa

# Diff at Fri, 21 Feb 2025 14:06:35 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21802884
- current block number: 21802884

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      severity:
+        "HIGH"
    }
```

Generated with discovered.json: 0x40557f3c27f8635b7058333392727d19df8b4999

# Diff at Fri, 21 Feb 2025 08:59:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

Generated with discovered.json: 0x5a9b41eac22d1194a959c8bfc4a755a03216ae18

# Diff at Mon, 10 Feb 2025 19:03:55 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21802884
- current block number: 21802884

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21802884 (main branch discovery), not current.

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0x00973ecc6c527059032bd501781758b5d5587296

# Diff at Sat, 08 Feb 2025 16:07:25 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef01ea79812e0d524af00be3fae1170cef6fd662 block: 21693095
- current block number: 21802884

## Description

EOA gov removed --> Gelato.

## Watched changes

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.0.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.2.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.2:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.1.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.2.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.0.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.1:
-        {"permission":"interact","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"set and change address mappings.","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.0.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.1:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.0.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      values.$members.1:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      values.multisigThreshold:
-        "1 of 2 (50%)"
+        "1 of 1 (100%)"
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.2:
-        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
      issuedPermissions.1.to:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

Generated with discovered.json: 0x212125d3c7fcbb0eddc6945f4d91be21113ca25d

# Diff at Tue, 04 Feb 2025 12:31:24 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21693095
- current block number: 21693095

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21693095 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.4.permission:
-        "guard"
+        "interact"
      receivedPermissions.4.from:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      receivedPermissions.4.description:
+        "set and change address mappings."
      receivedPermissions.4.via:
+        [{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.permission:
-        "configure"
+        "guard"
      receivedPermissions.2.from:
-        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
+        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      receivedPermissions.2.description:
-        "set and change address mappings."
      receivedPermissions.2.via:
-        [{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
+        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

Generated with discovered.json: 0x9716cff7d69a202efc143b5e91d342cbce20a15b

# Diff at Fri, 24 Jan 2025 08:14:34 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fff69b1db37918a5360f1e3b59d2f37be25d166f block: 21628387
- current block number: 21693095

## Description

EthernityMultisig member added (1/2).

## Watched changes

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.1:
+        {"permission":"configure","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"set and change address mappings.","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      values.$members.1:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      values.$members.0:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      values.multisigThreshold:
-        "1 of 1 (100%)"
+        "1 of 2 (50%)"
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"0x20c3035C92bdB4C461242571EeAc59EeD03Df931","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.7:
+        {"permission":"upgrade","from":"0x14B768F93f256Ad8D2d018930DBdAe61306c4752","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","from":"0x0eB331B615030819464225Ecd373e5FFBE502DC4","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA","via":[{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]}
      receivedPermissions.4:
+        {"permission":"guard","from":"0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"}
      receivedPermissions.3.from:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
+        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.2.permission:
-        "guard"
+        "configure"
      receivedPermissions.2.from:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
+        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.2.via:
+        [{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"},{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"}]
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.2:
+        {"permission":"upgrade","to":"0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb","via":[{"address":"0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea"},{"address":"0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"}]}
    }
```

Generated with discovered.json: 0x2fd89e7f46bdb502e33cfecafa2d8d61b689e3d0

# Diff at Mon, 20 Jan 2025 11:09:29 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628387
- current block number: 21628387

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628387 (main branch discovery), not current.

```diff
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      directlyReceivedPermissions.7.from:
+        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      directlyReceivedPermissions.6.target:
-        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      directlyReceivedPermissions.6.from:
+        "0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3"
      directlyReceivedPermissions.5.target:
-        "0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      directlyReceivedPermissions.5.from:
+        "0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914"
      directlyReceivedPermissions.4.target:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      directlyReceivedPermissions.4.from:
+        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      directlyReceivedPermissions.3.target:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      directlyReceivedPermissions.3.from:
+        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      directlyReceivedPermissions.2.target:
-        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      directlyReceivedPermissions.2.from:
+        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      directlyReceivedPermissions.1.target:
-        "0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      directlyReceivedPermissions.1.from:
+        "0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA"
      directlyReceivedPermissions.0.target:
-        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
      directlyReceivedPermissions.0.from:
+        "0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9"
    }
```

```diff
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.1.target:
-        "0xF49212F977986347b73345D382a811e148751eED"
      issuedPermissions.1.to:
+        "0xF49212F977986347b73345D382a811e148751eED"
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

```diff
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.2.via.1.delay:
-        0
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.1.target:
-        "0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF"
      issuedPermissions.1.to:
+        "0x43Ca061Ea80FBB4A2b5515F4be4e953b191147aF"
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
    }
```

```diff
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.1.description:
-        "set and change address mappings."
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.via.1.delay:
-        0
      issuedPermissions.0.via.1.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
      directlyReceivedPermissions.0.from:
+        "0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f"
    }
```

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      receivedPermissions.3.target:
-        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      receivedPermissions.3.from:
+        "0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9"
      receivedPermissions.2.target:
-        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.2.from:
+        "0x14B768F93f256Ad8D2d018930DBdAe61306c4752"
      receivedPermissions.1.target:
-        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      receivedPermissions.1.from:
+        "0x20c3035C92bdB4C461242571EeAc59EeD03Df931"
      receivedPermissions.0.target:
-        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
      receivedPermissions.0.from:
+        "0x0eB331B615030819464225Ecd373e5FFBE502DC4"
    }
```

```diff
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.1.via.1.delay:
-        0
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x633AC9c23250377cC1A36f374764ABd13051eF59"
      issuedPermissions.0.target:
-        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
      issuedPermissions.0.to:
+        "0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb"
    }
```

Generated with discovered.json: 0xa2d562e15d4fc6b581c1004b63102dd863ddf064

# Diff at Wed, 15 Jan 2025 07:28:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 21129680
- current block number: 21628387

## Description

Two signers added to Gelato MS, now 4/10.

## Watched changes

```diff
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb) {
    +++ description: None
      values.$members.9:
+        "0x547D0F472309e4239b296D01e03bEDc101241a26"
      values.$members.8:
+        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
      values.$members.7:
-        "0x547D0F472309e4239b296D01e03bEDc101241a26"
+        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
      values.$members.6:
-        "0xf83bC4688979b13Da02CB94c76cEB169540760b5"
+        "0x88De44422E1b1c30bc530c35aEdb9f5aD0e6fD52"
      values.$members.5:
-        "0x01a0A7BaAAca31AFB5b770FeFD69CE4917D9c32e"
+        "0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
      values.$members.4:
-        "0xBc0ca6865d6883a83D4aDDD6b862aE042d855E0d"
+        "0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
      values.$members.3:
-        "0x5bE3E96Cdc3A97628bD7308d3588B9a474F4A54d"
+        "0x28bB9385A588EF4747264D19B9A9F1603591680c"
      values.$members.2:
-        "0x691C2EF68e25E620fa6cAdE2728f6aE34F37aAD2"
+        "0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
      values.$members.1:
-        "0x28bB9385A588EF4747264D19B9A9F1603591680c"
+        "0xB65540bBA534E88EB4a5062D0E6519C07063b259"
      values.$members.0:
-        "0xB0C2CBFfCd4C31AFFEe14993b6d48f99D285f621"
+        "0x349f3839012DB2271e1BeC68F1668471D175Adb9"
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x8548d34d8a1fbb08c6c2da4fc0066684fd970276

# Diff at Wed, 08 Jan 2025 09:00:14 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21129680
- current block number: 21129680

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21129680 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0xd38b72b316b50c6a6ae5cf75b0a9a9a0bef1d787

# Diff at Wed, 06 Nov 2024 16:04:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21129680

## Description

Standard OP stack Rollup with L2OutputOracle and FaultDisputeGame deployed in parallel (only L2OutputOracle used).

Also eoa admin. :()

0.99 debank l2 code similarity.

## Initial discovery

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x00050ae93fBFaf5823A4ae229E4651F7F7A02FfA)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x0bc380347A0B7aF5453492CAF20e1E38bc0Abc2f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x0eB331B615030819464225Ecd373e5FFBE502DC4)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x14B768F93f256Ad8D2d018930DBdAe61306c4752)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x20c3035C92bdB4C461242571EeAc59EeD03Df931)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x226A1e4A3D8e64A9De8423F9344348c179C72CB2)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x45BEaf3Bd26b76796692b1Ef1E67469B84ADB914)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract AddressManager (0x464Ca56D40f94E8A50eFa7F5b90c59D956a0efC9)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x908C324c35fF36F64236A7CDa4D50f3003E9C5C3)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract EthernityMultisig (0xB68361AAac2Bc8a4b8BFe36B8C6d0B429b5930ea)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GelatoMultisig (0xBeA2Bc852a160B8547273660E22F4F08C2fa9Bbb)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xDA29f0B4da6c23f6c1aF273945c290C0268c4ea9)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

