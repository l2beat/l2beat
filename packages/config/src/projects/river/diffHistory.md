Generated with discovered.json: 0xd1817dee698db8de86dabcbcbeef25393562c791

# Diff at Tue, 15 Dec 2026 09:20:03 GMT:

- id: f3c719d7
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1786656108
- current timestamp: 1796906280

## Description

RiverMultisig: a signer's EOA became an EIP-7702 account delegating to MetaMask's EIP7702StatelessDeleGator 1.3.0. Only its own key validates signatures, but the account can now also act through ERC-4337 user operations and through delegations it signs in MetaMask's DelegationManager, for example to approve Safe transactions. The same EOA signs for MantaMultisig.

## Watched changes

```diff
    EOA (eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0xed60d2a38008eb1e8f38d7c5705b4f8088144e4f4ca6f6725fd30d249f46f8ac","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

Generated with discovered.json: 0x5d6b4891971074f88f64acba8d4b35f987ea6428

# Diff at Mon, 14 Dec 2026 17:53:14 GMT:

- id: c153157f
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1786656108
- current timestamp: 1786656108

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786656108 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2OutputOracle (eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract ProxyAdmin (eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract AddressManager (eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x9751087036a842c7a5ea853bd006853e3fba0071

# Diff at Mon, 07 Dec 2026 10:11:29 GMT:

- id: 80f85946
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1786656108
- current timestamp: 1786656108

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786656108 (main branch discovery), not current.

```diff
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x4321aff381c9af87b6ffb32643cc154fcce865ac

# Diff at Fri, 16 Oct 2026 09:37:50 GMT:

- id: 7eaecf19
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1786656108
- current timestamp: 1786656108

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786656108 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract AddressManager (eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) [opstack/SystemConfig] {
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

Generated with discovered.json: 0x2940a4d7e8af66a2d0af8a7a583e1348c7beb441

# Diff at Wed, 23 Sep 2026 05:49:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1786656108
- current timestamp: 1786656108

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786656108 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A) [opstack/L1CrossDomainMessenger] {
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
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) [GnosisSafe] {
    +++ description: None
      receivedPermissions.6.role:
-        ".$admin"
+        "admin"
      receivedPermissions.6.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44) [global/ProxyAdmin] {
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
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) [opstack/OptimismPortal] {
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
    contract AddressManager (eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) [opstack/SystemConfig] {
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

Generated with discovered.json: 0xa58d6bdd5c737928ede49160130a94ea8bebd2e7

# Diff at Mon, 21 Sep 2026 11:24:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1786656108
- current timestamp: 1786656108

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786656108 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A) [opstack/L1CrossDomainMessenger] {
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
    contract L1StandardBridge (eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) [opstack/L1StandardBridge] {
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
    contract ProxyAdmin (eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) [opstack/SystemConfig] {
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

Generated with discovered.json: 0xcad32e3d51b676c8933e9cd6ea200cba199423a8

# Diff at Fri, 18 Sep 2026 10:24:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1786656108
- current timestamp: 1786656108

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786656108 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) [opstack/SystemConfig] {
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

Generated with discovered.json: 0xe17b74d95c45b03db1c5824a1e7316f60501f275

# Diff at Thu, 13 Aug 2026 21:23:07 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8be200f5fe2231607b3283aa3e1ba9da3c89bcd5 block: 1739873519
- current timestamp: 1786656108

## Description

RiverMultisig: two signers added, one removed; threshold 4 of 6 → 4 of 7.

## Watched changes

```diff
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
      values.$members.1:
+        "eth:0x62ea938a30826c8794C8B8BbA775B91cAE3B849A"
      values.$members.5:
-        "eth:0xFeCd10Bf45192D319B13F1C04Dc4175AFbE2a1B8"
      values.multisigThreshold:
-        "4 of 6 (67%)"
+        "4 of 7 (57%)"
    }
```

Generated with discovered.json: 0xcabf0dc182593bcf2a68fd195fcd7a9005a468c0

# Diff at Tue, 09 Jun 2026 12:43:38 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1739873519
- current timestamp: 1739873519

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1739873519 (main branch discovery), not current.

```diff
    EOA  (eth:0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17) {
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
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c","role":".guardian"}
      receivedPermissions.1.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.1.from:
-        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.1.permission:
-        "guard"
+        "interact"
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

```diff
    EOA  (eth:0x318Cf0B120595B1bE66a823a83362dbae7434D3d) {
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
    EOA  (eth:0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xebcf06ef815ae7b7da6adedf694817a0952826e8

# Diff at Fri, 08 May 2026 07:51:52 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1739873519
- current timestamp: 1739873519

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1739873519 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xb5cdeba050b0d5fed747efec2a9d555a5ed7bb2ec4261d47d68083a1bbe20e11"
    }
```

```diff
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L2OutputOracle (eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
    }
```

```diff
    contract L1StandardBridge (eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0xb10826d619883150b87a259a32e62c5e0b477760d05f8bb62024341d936d808f"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0xe038348a5096e5fabd6264cc71bf88fecdd70c4a0e6c891d657ad0ce2e952342"
    }
```

```diff
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0x90ab8a3636fafa5cb0ab4305b2d912546ceb47ebc3abed324bfa1727a9c74acc"
+        "0x17d0373eeff972d4df23ee0a276d0045e806e9939f4b765929b8185d385eca86"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
    }
```

```diff
    contract SuperchainConfig (eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"
+        "0x0ac0fae0ed2876181efd8e1d628f619f4723b088e8afe466f00e008d69b13375"
    }
```

Generated with discovered.json: 0x946c90a993ccc3b95f6a9209fef961b82f2e62af

# Diff at Tue, 05 May 2026 10:22:39 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1739873519
- current timestamp: 1739873519

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1739873519 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract RiverMultisig (eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      deployerAddress:
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract L2OutputOracle (eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract L1StandardBridge (eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract ProxyAdmin (eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract OptimismPortal (eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract AddressManager (eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract SuperchainConfig (eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

```diff
    contract SystemConfig (eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x146E193c6561AF700a9EAb38Fa1e2994596240d2"
    }
```

Generated with discovered.json: 0xd35432804dbd008829fbaee6cb219aee9642c805

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x4849ab7daad3083eadc278ea18ccc1e50c55fa15

# Diff at Mon, 14 Jul 2025 12:46:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x1282EA0dB437d4e08e33Ca9000689Ed3b65520fb) {
    +++ description: None
      address:
-        "0x1282EA0dB437d4e08e33Ca9000689Ed3b65520fb"
+        "eth:0x1282EA0dB437d4e08e33Ca9000689Ed3b65520fb"
    }
```

```diff
    EOA  (0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      address:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    EOA  (0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17) {
    +++ description: None
      address:
-        "0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
+        "eth:0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
    }
```

```diff
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0x71fA82Ea96672797954C28032b337aA40AAFC99f"
+        "eth:0x71fA82Ea96672797954C28032b337aA40AAFC99f"
      values.$pastUpgrades.0.2.0:
-        "0x71fA82Ea96672797954C28032b337aA40AAFC99f"
+        "eth:0x71fA82Ea96672797954C28032b337aA40AAFC99f"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      values.PORTAL:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      values.ResolvedDelegateProxy_addressManager:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      values.superchainConfig:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      implementationNames.0x22B0cd077c937b9912772B38519b6d2d91541c1A:
-        "ResolvedDelegateProxy"
      implementationNames.0x71fA82Ea96672797954C28032b337aA40AAFC99f:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x71fA82Ea96672797954C28032b337aA40AAFC99f:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      address:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
+        "eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.$members.1:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "eth:0xbf853295743511e8DC5F03809d209C33fC136d24"
      values.$members.3:
-        "0xF2547bDBB1a0D1F3c13ab7D36CF8B95453316DD8"
+        "eth:0xF2547bDBB1a0D1F3c13ab7D36CF8B95453316DD8"
      values.$members.4:
-        "0x83c0B44160688B9BC4C1Ab7b1fe202B7d30D6802"
+        "eth:0x83c0B44160688B9BC4C1Ab7b1fe202B7d30D6802"
      values.$members.5:
-        "0xFeCd10Bf45192D319B13F1C04Dc4175AFbE2a1B8"
+        "eth:0xFeCd10Bf45192D319B13F1C04Dc4175AFbE2a1B8"
      implementationNames.0x2876c43B17A5750CBea5E2A3C42718374E21D5a2:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0x19652082F846171168Daf378C4fD3ee85a0D4A60"
+        "eth:0x19652082F846171168Daf378C4fD3ee85a0D4A60"
      values.$pastUpgrades.0.2.0:
-        "0x19652082F846171168Daf378C4fD3ee85a0D4A60"
+        "eth:0x19652082F846171168Daf378C4fD3ee85a0D4A60"
+++ severity: HIGH
      values.challenger:
-        "0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
+        "eth:0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
      values.CHALLENGER:
-        "0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
+        "eth:0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
+++ severity: HIGH
      values.proposer:
-        "0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
+        "eth:0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
      values.PROPOSER:
-        "0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
+        "eth:0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
      implementationNames.0x29E7177837652ca00f05fbD2e8aA867d207B2EF8:
-        "Proxy"
      implementationNames.0x19652082F846171168Daf378C4fD3ee85a0D4A60:
-        "L2OutputOracle"
      implementationNames.eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8:
+        "Proxy"
      implementationNames.eth:0x19652082F846171168Daf378C4fD3ee85a0D4A60:
+        "L2OutputOracle"
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
+        "eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0x0Da314776B267D898dEE57F6Ede357ae28b3b83c"
+        "eth:0x0Da314776B267D898dEE57F6Ede357ae28b3b83c"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      values.MESSENGER:
-        "0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      implementationNames.0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03:
-        "L1ChugSplashProxy"
      implementationNames.0x0Da314776B267D898dEE57F6Ede357ae28b3b83c:
-        "L1StandardBridge"
      implementationNames.eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x0Da314776B267D898dEE57F6Ede357ae28b3b83c:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x318Cf0B120595B1bE66a823a83362dbae7434D3d) {
    +++ description: None
      address:
-        "0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
+        "eth:0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
    }
```

```diff
    EOA Caldera (0x356000Cec4fC967f8FC372381D983426760A0391) {
    +++ description: None
      address:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "eth:0x356000Cec4fC967f8FC372381D983426760A0391"
    }
```

```diff
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
+        "eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0x44637A4292E0CD2B17A55d5F6B2F05AFcAcD0586"
+        "eth:0x44637A4292E0CD2B17A55d5F6B2F05AFcAcD0586"
      values.$pastUpgrades.0.2.0:
-        "0x44637A4292E0CD2B17A55d5F6B2F05AFcAcD0586"
+        "eth:0x44637A4292E0CD2B17A55d5F6B2F05AFcAcD0586"
      values.messenger:
-        "0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      values.MESSENGER:
-        "0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      implementationNames.0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96:
-        "Proxy"
      implementationNames.0x44637A4292E0CD2B17A55d5F6B2F05AFcAcD0586:
-        "L1ERC721Bridge"
      implementationNames.eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96:
+        "Proxy"
      implementationNames.eth:0x44637A4292E0CD2B17A55d5F6B2F05AFcAcD0586:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1) {
    +++ description: None
      address:
-        "0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1"
+        "eth:0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1"
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      address:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.addressManager:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      values.owner:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
+        "eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      implementationNames.0x566c7DB023111D897F16b602B2B57f0F12f7bF44:
-        "ProxyAdmin"
      implementationNames.eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x83c0B44160688B9BC4C1Ab7b1fe202B7d30D6802) {
    +++ description: None
      address:
-        "0x83c0B44160688B9BC4C1Ab7b1fe202B7d30D6802"
+        "eth:0x83c0B44160688B9BC4C1Ab7b1fe202B7d30D6802"
    }
```

```diff
    EOA  (0x9BE0c82d5bA973a9e6861695626D4F9983e80C88) {
    +++ description: None
      address:
-        "0x9BE0c82d5bA973a9e6861695626D4F9983e80C88"
+        "eth:0x9BE0c82d5bA973a9e6861695626D4F9983e80C88"
    }
```

```diff
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0xCEa36be2e9724d88cB107C552c602a8025DB88bA"
+        "eth:0xCEa36be2e9724d88cB107C552c602a8025DB88bA"
      values.$pastUpgrades.0.2.0:
-        "0xCEa36be2e9724d88cB107C552c602a8025DB88bA"
+        "eth:0xCEa36be2e9724d88cB107C552c602a8025DB88bA"
      values.guardian:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
+        "eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      values.l2Oracle:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      values.systemConfig:
-        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      implementationNames.0x9fDEEa19836A413C04e9672d3d09f482278e863c:
-        "Proxy"
      implementationNames.0xCEa36be2e9724d88cB107C552c602a8025DB88bA:
-        "OptimismPortal"
      implementationNames.eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c:
+        "Proxy"
      implementationNames.eth:0xCEa36be2e9724d88cB107C552c602a8025DB88bA:
+        "OptimismPortal"
    }
```

```diff
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      values.owner:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      implementationNames.0xA80349b0D79bf3154ae54066410d20eb7B8697Ac:
-        "AddressManager"
      implementationNames.eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac:
+        "AddressManager"
    }
```

```diff
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
+        "eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
+        "eth:0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
      values.$pastUpgrades.0.2.0:
-        "0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
+        "eth:0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
      values.bridge:
-        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
+        "eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      values.BRIDGE:
-        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
+        "eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      implementationNames.0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C:
-        "Proxy"
      implementationNames.0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C:
+        "Proxy"
      implementationNames.eth:0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0x068E44eB31e111028c41598E4535be7468674D0A"
+        "eth:0x068E44eB31e111028c41598E4535be7468674D0A"
      values.$pastUpgrades.0.2.0:
-        "0x068E44eB31e111028c41598E4535be7468674D0A"
+        "eth:0x068E44eB31e111028c41598E4535be7468674D0A"
      values.guardian:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
+        "eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      implementationNames.0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A:
-        "Proxy"
      implementationNames.0x068E44eB31e111028c41598E4535be7468674D0A:
-        "SuperchainConfig"
      implementationNames.eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A:
+        "Proxy"
      implementationNames.eth:0x068E44eB31e111028c41598E4535be7468674D0A:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0xbf853295743511e8DC5F03809d209C33fC136d24) {
    +++ description: None
      address:
-        "0xbf853295743511e8DC5F03809d209C33fC136d24"
+        "eth:0xbf853295743511e8DC5F03809d209C33fC136d24"
    }
```

```diff
    EOA  (0xF2547bDBB1a0D1F3c13ab7D36CF8B95453316DD8) {
    +++ description: None
      address:
-        "0xF2547bDBB1a0D1F3c13ab7D36CF8B95453316DD8"
+        "eth:0xF2547bDBB1a0D1F3c13ab7D36CF8B95453316DD8"
    }
```

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      values.$admin:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      values.$implementation:
-        "0xffbA8944650e26653823658d76A122946F27e2f2"
+        "eth:0xffbA8944650e26653823658d76A122946F27e2f2"
      values.$pastUpgrades.0.2.0:
-        "0xffbA8944650e26653823658d76A122946F27e2f2"
+        "eth:0xffbA8944650e26653823658d76A122946F27e2f2"
      values.batcherHash:
-        "0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1"
+        "eth:0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1"
      values.batchInbox:
-        "0x9BE0c82d5bA973a9e6861695626D4F9983e80C88"
+        "eth:0x9BE0c82d5bA973a9e6861695626D4F9983e80C88"
      values.l1CrossDomainMessenger:
-        "0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      values.l1ERC721Bridge:
-        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
+        "eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      values.l1StandardBridge:
-        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
+        "eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      values.l2OutputOracle:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      values.optimismMintableERC20Factory:
-        "0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
+        "eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      values.optimismPortal:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      values.owner:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
+        "eth:0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      values.sequencerInbox:
-        "0x9BE0c82d5bA973a9e6861695626D4F9983e80C88"
+        "eth:0x9BE0c82d5bA973a9e6861695626D4F9983e80C88"
      values.unsafeBlockSigner:
-        "0x1282EA0dB437d4e08e33Ca9000689Ed3b65520fb"
+        "eth:0x1282EA0dB437d4e08e33Ca9000689Ed3b65520fb"
      implementationNames.0xf565303B5326C8653E78e5f73a2984f6F778C9E8:
-        "Proxy"
      implementationNames.0xffbA8944650e26653823658d76A122946F27e2f2:
-        "SystemConfig"
      implementationNames.eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8:
+        "Proxy"
      implementationNames.eth:0xffbA8944650e26653823658d76A122946F27e2f2:
+        "SystemConfig"
    }
```

```diff
    EOA  (0xFeCd10Bf45192D319B13F1C04Dc4175AFbE2a1B8) {
    +++ description: None
      address:
-        "0xFeCd10Bf45192D319B13F1C04Dc4175AFbE2a1B8"
+        "eth:0xFeCd10Bf45192D319B13F1C04Dc4175AFbE2a1B8"
    }
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

Generated with discovered.json: 0x24f74fa63bf058d7ba15ecc0e627ce97632c8a04

# Diff at Mon, 14 Jul 2025 08:02:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x40bf548cbd6c8fdc6c94c0d027057d3f4f2bcc30

# Diff at Fri, 04 Jul 2025 12:19:17 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    EOA  (0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      receivedPermissions.1.from:
-        "ethereum:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
    }
```

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.1.from:
-        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.2.from:
-        "ethereum:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      receivedPermissions.3.from:
-        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.4.from:
-        "ethereum:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.5.from:
-        "ethereum:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.6.from:
-        "ethereum:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
+        "eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.7.from:
-        "ethereum:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
+        "eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.8.from:
-        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.9.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.9.from:
-        "ethereum:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
+        "eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      receivedPermissions.10.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.10.from:
-        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.11.via.0.address:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      receivedPermissions.11.from:
-        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
+        "eth:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
    }
```

```diff
    EOA  (0x318Cf0B120595B1bE66a823a83362dbae7434D3d) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      receivedPermissions.1.from:
-        "ethereum:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
    }
```

```diff
    EOA  (0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "eth:0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
+        "eth:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "eth:0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
+        "eth:0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
+        "eth:0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "eth:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
+        "eth:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "eth:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "eth:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
    }
```

Generated with discovered.json: 0x98022a4defa2c09c6aaf01b02a9c5a7b10eb140e

# Diff at Mon, 16 Jun 2025 08:42:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
    }
```

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c","role":"admin","via":[{"address":"ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}
      receivedPermissions.10.from:
-        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.9.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.9.from:
-        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.9.role:
-        "admin"
+        ".guardian"
      receivedPermissions.9.via:
-        [{"address":"ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.8.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.8.from:
-        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "ethereum:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      receivedPermissions.8.role:
-        ".guardian"
+        "admin"
      receivedPermissions.8.via:
+        [{"address":"ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.7.from:
-        "ethereum:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
+        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.6.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.6.from:
-        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.6.role:
-        "admin"
+        ".guardian"
      receivedPermissions.6.via:
-        [{"address":"ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.5.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.5.from:
-        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "ethereum:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
      receivedPermissions.5.role:
-        ".guardian"
+        "admin"
      receivedPermissions.5.via:
+        [{"address":"ethereum:0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "ethereum:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      directlyReceivedPermissions.5.from:
-        "ethereum:0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
+        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "ethereum:0x22B0cd077c937b9912772B38519b6d2d91541c1A"
    }
```

Generated with discovered.json: 0x3bdbd7b3c412dc87b3eb93d35c441485d046b684

# Diff at Fri, 30 May 2025 07:14:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 21872580
- current block number: 21872580

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xcf165594d0ba7d11b7d5300929fd0317539f0c24

# Diff at Fri, 23 May 2025 09:41:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21872580
- current block number: 21872580

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    EOA  (0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x29E7177837652ca00f05fbD2e8aA867d207B2EF8","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.5.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.5.from:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.5.via:
+        [{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.4.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.4.from:
-        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
+        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.4.via:
-        [{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.4.role:
+        ".guardian"
      receivedPermissions.3.permission:
-        "interact"
+        "guard"
      receivedPermissions.3.from:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.3.description:
-        "set and change address mappings."
      receivedPermissions.3.via:
-        [{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.3.role:
+        ".guardian"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.2.role:
+        ".owner"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x318Cf0B120595B1bE66a823a83362dbae7434D3d) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"challenge","from":"0x29E7177837652ca00f05fbD2e8aA867d207B2EF8","role":".CHALLENGER"}
      receivedPermissions.0.role:
+        ".challenger"
    }
```

```diff
    EOA  (0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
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
      directlyReceivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.2.from:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      directlyReceivedPermissions.2.description:
-        "set and change address mappings."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.1.from:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
+        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      directlyReceivedPermissions.1.description:
+        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

Generated with discovered.json: 0x5f6551d081e48bd9383a4386437f1d75c741267b

# Diff at Tue, 29 Apr 2025 08:19:10 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21872580
- current block number: 21872580

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x318Cf0B120595B1bE66a823a83362dbae7434D3d","via":[]},{"permission":"propose","to":"0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17","via":[]},{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[]},{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","description":"set and change address mappings.","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[]},{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1","via":[]},{"permission":"upgrade","to":"0x2876c43B17A5750CBea5E2A3C42718374E21D5a2","via":[{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]}]
    }
```

Generated with discovered.json: 0x89b6782c5e204fa86e94d92325a1cf11cfd0b270

# Diff at Thu, 27 Mar 2025 11:14:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21872580
- current block number: 21872580

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x7c1783c2bd6415d99cba5629bc4efc96548f7465

# Diff at Wed, 19 Mar 2025 13:05:20 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract undefined (0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0x318Cf0B120595B1bE66a823a83362dbae7434D3d) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xac3f01099e7d3873dff12940a41a441d8cd65809

# Diff at Tue, 04 Mar 2025 11:26:14 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        true
      values.opStackDA.isUsingCelestia:
+        true
    }
```

Generated with discovered.json: 0x64941c81a2c712f51405f4a42817052383caf693

# Diff at Tue, 04 Mar 2025 10:39:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        19905422
    }
```

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      sinceBlock:
+        19885979
    }
```

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        19905422
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        19905422
    }
```

```diff
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        19905422
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      sinceBlock:
+        19905422
    }
```

```diff
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        19905422
    }
```

```diff
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        19905422
    }
```

```diff
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        19905422
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        19905422
    }
```

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        19905422
    }
```

Generated with discovered.json: 0xbb60a4e2518e26ffd4d900fa314a404c59678762

# Diff at Wed, 26 Feb 2025 10:33:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21872580
- current block number: 21872580

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xe82236554915662e3c571846cf27648571f826da

# Diff at Fri, 21 Feb 2025 14:10:45 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21872580
- current block number: 21872580

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x2d3e749b52375eb789551b6845c77a433a1affb9

# Diff at Fri, 21 Feb 2025 08:59:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21872580
- current block number: 21872580

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21872580 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0x3b7fb3649627e96691898dbde222c9681e20f7ac

# Diff at Tue, 18 Feb 2025 10:12:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@aff7e43e1c06f559de916763e04088cc23b3e08e block: 21065199
- current block number: 21872580

## Description

DA switched from Ethereum blobs to Celestia without any L1 config changes.

## Watched changes

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
+        true
      values.opStackDA.isSequencerSendingBlobTx:
-        true
+        false
    }
```

Generated with discovered.json: 0xa76d39631544f0a506652c3bee93d041bce61481

# Diff at Mon, 10 Feb 2025 19:04:31 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21065199
- current block number: 21065199

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065199 (main branch discovery), not current.

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xe943f8dd3583502722cc4f719e19ec8c441cc2a3

# Diff at Tue, 04 Feb 2025 12:31:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21065199
- current block number: 21065199

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065199 (main branch discovery), not current.

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
+        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.2.from:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
+        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.2.via:
+        [{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
+        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.0.permission:
-        "configure"
+        "guard"
      receivedPermissions.0.from:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
+        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.0.description:
-        "set and change address mappings."
      receivedPermissions.0.via:
-        [{"address":"0x566c7DB023111D897F16b602B2B57f0F12f7bF44"}]
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x93eaf9d738aeacdd3bfc58e0481bd3163c34253b

# Diff at Mon, 20 Jan 2025 11:09:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21065199
- current block number: 21065199

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065199 (main branch discovery), not current.

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      receivedPermissions.10.target:
-        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.10.from:
+        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.9.target:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.9.from:
+        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.8.target:
-        "0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      receivedPermissions.8.from:
+        "0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      receivedPermissions.7.target:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.7.from:
+        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.6.target:
-        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      receivedPermissions.6.from:
+        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      receivedPermissions.5.target:
-        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      receivedPermissions.5.from:
+        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      receivedPermissions.4.target:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      receivedPermissions.4.from:
+        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      receivedPermissions.3.target:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.3.from:
+        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      receivedPermissions.2.target:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.2.from:
+        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      receivedPermissions.1.target:
-        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.1.from:
+        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      receivedPermissions.0.target:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      receivedPermissions.0.from:
+        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      directlyReceivedPermissions.0.target:
-        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
      directlyReceivedPermissions.0.from:
+        "0x566c7DB023111D897F16b602B2B57f0F12f7bF44"
    }
```

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.1.target:
-        "0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
      issuedPermissions.1.to:
+        "0x1F7D2BCe97a04D2f935C62b53fE04fed373d2d17"
      issuedPermissions.0.target:
-        "0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
      issuedPermissions.0.to:
+        "0x318Cf0B120595B1bE66a823a83362dbae7434D3d"
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      directlyReceivedPermissions.7.from:
+        "0xf565303B5326C8653E78e5f73a2984f6F778C9E8"
      directlyReceivedPermissions.6.target:
-        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      directlyReceivedPermissions.6.from:
+        "0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A"
      directlyReceivedPermissions.5.target:
-        "0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      directlyReceivedPermissions.5.from:
+        "0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C"
      directlyReceivedPermissions.4.target:
-        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      directlyReceivedPermissions.4.from:
+        "0x9fDEEa19836A413C04e9672d3d09f482278e863c"
      directlyReceivedPermissions.3.target:
-        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      directlyReceivedPermissions.3.from:
+        "0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96"
      directlyReceivedPermissions.2.target:
-        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      directlyReceivedPermissions.2.from:
+        "0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03"
      directlyReceivedPermissions.1.target:
-        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      directlyReceivedPermissions.1.from:
+        "0x29E7177837652ca00f05fbD2e8aA867d207B2EF8"
      directlyReceivedPermissions.0.target:
-        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
      directlyReceivedPermissions.0.from:
+        "0xA80349b0D79bf3154ae54066410d20eb7B8697Ac"
    }
```

```diff
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
    }
```

```diff
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
    }
```

```diff
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.1.target:
-        "0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1"
      issuedPermissions.1.to:
+        "0x52ee324F2bCD0c5363d713eb9f62D1eE47266ac1"
      issuedPermissions.0.target:
-        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.to:
+        "0x2876c43B17A5750CBea5E2A3C42718374E21D5a2"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

Generated with discovered.json: 0xded3e9d919f2a510130d674ab3c36c26dfb54526

# Diff at Wed, 08 Jan 2025 09:06:05 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21065199
- current block number: 21065199

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065199 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0xd3f5101021fa1005c519200785335101fd2eebd6

# Diff at Fri, 01 Nov 2024 12:23:56 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21065199
- current block number: 21065199

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065199 (main branch discovery), not current.

```diff
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2) {
    +++ description: None
      receivedPermissions.5.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44) {
    +++ description: None
      directlyReceivedPermissions.2.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      description:
-        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

Generated with discovered.json: 0xd2f7b93ed8fd9d4dbbc53e8f9f7aa2147a03e54b

# Diff at Tue, 29 Oct 2024 13:17:14 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 21065199
- current block number: 21065199

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065199 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x5789122cc0991021cb1662e4b442d7f565cacc87

# Diff at Mon, 28 Oct 2024 16:03:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9545db26ac342c1f6a432443f18ae63a0ab49007 block: 21065033
- current block number: 21065199

## Description

River superchainconf is fake.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21065033 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      template:
-        "opstack/SuperchainConfig"
+        "opstack/SuperchainConfigFake"
      description:
-        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

Generated with discovered.json: 0x615f65ab4c1ad5ea94c1073a72ef795e4569689b

# Diff at Mon, 28 Oct 2024 15:30:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21065033

## Description

Initial discovery: Standard OP stack rollup.

## Initial discovery

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x22B0cd077c937b9912772B38519b6d2d91541c1A)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract RiverMultisig (0x2876c43B17A5750CBea5E2A3C42718374E21D5a2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x29E7177837652ca00f05fbD2e8aA867d207B2EF8)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x2d51D580Cae0a644a5328E665c768C2A4c0E4a03)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x42AABA8A896ca6C987068Ac9a9112c2e4dcA4c96)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x566c7DB023111D897F16b602B2B57f0F12f7bF44)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x9fDEEa19836A413C04e9672d3d09f482278e863c)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract AddressManager (0xA80349b0D79bf3154ae54066410d20eb7B8697Ac)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0xB5984cCf496a8FC2d921A5a425Bd5F7a740BE89C)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xb6aFBB2A7299e968c9f98f8b518bD89e670a420A)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xf565303B5326C8653E78e5f73a2984f6F778C9E8)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

