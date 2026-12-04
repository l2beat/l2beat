Generated with discovered.json: 0x3e87d1868f024d490b2b2c56580c62b95a9d5390

# Diff at Fri, 04 Dec 2026 11:27:41 GMT:

- id: bcbf8346
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1765381169
- current timestamp: 1765381169

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (base:0x4A2b7478B9646c06C3517E6f06e1232684143C00) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      unknownControl:
+        {"unaccountedFields":["OTHER_MESSENGER","PORTAL","ResolvedDelegateProxy_addressManager"]}
    }
```

```diff
    contract ProxyAdmin (base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) [global/ProxyAdmin] {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["addressManager"]}
    }
```

```diff
    contract SystemConfig (base:0xa096dD38362bd2cE3C696474329989960722A7Fd) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      unknownControl:
+        {"unaccountedFields":["sequencerInbox","unsafeBlockSigner"]}
    }
```

```diff
    contract OptimismPortal (base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      unknownControl:
+        {"unaccountedFields":["L2_ORACLE","SYSTEM_CONFIG","l2Sender"]}
    }
```

```diff
    contract L1StandardBridge (base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","l2TokenBridge","messenger"]}
    }
```

Generated with discovered.json: 0xe8758201e87ffecaf0b421f3236b8bc40cbce8e0

# Diff at Fri, 16 Oct 2026 09:37:45 GMT:

- id: 536c6fd3
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1765381169
- current timestamp: 1765381169

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    contract AddressManager (base:0x5416B7421c42B9218B29f688C47a46020c23cF0d) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (base:0xa096dD38362bd2cE3C696474329989960722A7Fd) [opstack/SystemConfig] {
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
    contract OptimismPortal (base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x8fb9ade27bf93dc1b333dc0acb420e7962d4f863

# Diff at Wed, 23 Sep 2026 05:45:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1765381169
- current timestamp: 1765381169

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (base:0x4A2b7478B9646c06C3517E6f06e1232684143C00) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x6d9fd2364c536d73c3e3064034991a037e4e43313e72fb130782bf63ca586437"
+        "0xd6f7c894f75437d6c2180add520c292ea5f128949f59c3ae80360f1719eabdee"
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
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

```diff
    contract AddressManager (base:0x5416B7421c42B9218B29f688C47a46020c23cF0d) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
      deployerAddress:
+        "base:0x45ed27b6c656959Ea3ee4aFDf28cc43f6218b118"
    }
```

```diff
    contract ProxyAdmin (base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      directlyReceivedPermissions.5.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

```diff
    contract L2OutputOracle (base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x66cdacb7ee63d044769108a364e635bea065ba30dc12d4e5ec83f8b90c228d3a"
+        "0x65b523b48251ad41db7075a6e59bdce8db8d0e4c14ef45e73579daa710818045"
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

```diff
    contract SystemConfig (base:0xa096dD38362bd2cE3C696474329989960722A7Fd) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x5afa3e86b6524528383af0276ca7f40885c1eb2ae2e9932f65dabc6b58a99643"
+        "0xa9547aa844d0fb425a7d92f4c903d18f9e1930168ac142a5ae24368b83434d2b"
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
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

```diff
    EOA (base:0xb02b6c8e9970D7Fd54a000a95AC4fBAA3bb11288) {
    +++ description: None
      receivedPermissions.5.role:
-        ".$admin"
+        "admin"
      receivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismPortal (base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0xd7fe53899c31d6d8e73b6724694736dc3c3c4ebc8f4ddbe989fe9d3dba26692d"
+        "0x596910fefe000e69c74e5c83f0b0b816ab462ccce3a5470fa4b046cc66a7893e"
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
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

```diff
    contract L1StandardBridge (base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x9acaa683f4e228c0e24b38c1b79cf896a311a7b85c6f036e915d0fb8593a3ca5"
+        "0xbeb1439f0b909d37320c956187d02f95268700a154fb9c4ffe57a7a51778d519"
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
      deployerAddress:
+        "base:0x4de843F9c5C47150F11646B24F2c17B9E933B5b2"
    }
```

Generated with discovered.json: 0x46a14ae4e4e61cb77aea30791866c0a8ffba6da5

# Diff at Mon, 21 Sep 2026 11:23:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1765381169
- current timestamp: 1765381169

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (base:0x4A2b7478B9646c06C3517E6f06e1232684143C00) [opstack/L1CrossDomainMessenger] {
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
    contract ProxyAdmin (base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (base:0xa096dD38362bd2cE3C696474329989960722A7Fd) [opstack/SystemConfig] {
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
    contract OptimismPortal (base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) [opstack/L1StandardBridge] {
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

Generated with discovered.json: 0x1d9e5e5cd21cf6434e17790035dbcb2b38f2c5e6

# Diff at Fri, 18 Sep 2026 10:24:48 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1765381169
- current timestamp: 1765381169

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (base:0x4A2b7478B9646c06C3517E6f06e1232684143C00) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (base:0x5416B7421c42B9218B29f688C47a46020c23cF0d) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract SystemConfig (base:0xa096dD38362bd2cE3C696474329989960722A7Fd) [opstack/SystemConfig] {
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
    contract OptimismPortal (base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xc21ca50b373c82f6982fc5bcfe197179b70bb6d2

# Diff at Fri, 12 Jun 2026 10:18:45 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1765381169
- current timestamp: 1765381169

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    EOA  (base:0xb02b6c8e9970D7Fd54a000a95AC4fBAA3bb11288) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x0cfa939fe8b3c0e2161956bdae6d23ba37f8b9e6

# Diff at Tue, 09 Jun 2026 12:43:32 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1765381169
- current timestamp: 1765381169

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381169 (main branch discovery), not current.

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2","role":".CHALLENGER"}
      receivedPermissions.1.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.1.role:
-        ".GUARDIAN"
+        ".CHALLENGER"
      receivedPermissions.1.from:
-        "base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
+        "base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      receivedPermissions.1.permission:
-        "guard"
+        "interact"
      receivedPermissions.2:
+        {"permission":"interact","from":"base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".GUARDIAN"}
    }
```

```diff
    EOA  (base:0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (base:0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

Generated with discovered.json: 0x1bf0e468ee41e26ad3f19381b18bf503920f0427

# Diff at Wed, 10 Dec 2025 15:40:46 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@87479478fee0d2fb1eb3c2a36f88a2ceeb4087df block: 1759481381
- current timestamp: 1765381169

## Description

Conduit msig change.

## Watched changes

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.0:
+        "base:0x2103c69696CB2D3779f5445393808239034E911c"
      values.$members.0:
-        "base:0xFe0ab87ebE03DD0bF52DaF34Dfda6639c335e2d4"
+        "base:0x65D1d44B8B2fE15d45A03708E0835C7E98a56007"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x974bdfa0ee2c93923e17c8ce6837d0c7924ddd14

# Diff at Fri, 03 Oct 2025 08:50:48 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1755014032
- current timestamp: 1759481381

## Description

Member removed from multisig.

## Watched changes

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.2:
-        "base:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.$members.3:
-        "base:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 9 (44%)"
      receivedPermissions.2:
-        {"permission":"interact","from":"base:0x5416B7421c42B9218B29f688C47a46020c23cF0d","description":"set and change address mappings.","role":".owner","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
      receivedPermissions.4:
-        {"permission":"upgrade","from":"base:0x4A2b7478B9646c06C3517E6f06e1232684143C00","role":"admin","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2","role":"admin","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
      receivedPermissions.6:
-        {"permission":"upgrade","from":"base:0xa096dD38362bd2cE3C696474329989960722A7Fd","role":"admin","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
      receivedPermissions.7:
-        {"permission":"upgrade","from":"base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514","role":"admin","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","role":".$admin","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
      directlyReceivedPermissions:
-        [{"permission":"act","from":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15","role":".owner"}]
    }
```

```diff
    contract ProxyAdmin (base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      values.owner:
-        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0xb02b6c8e9970D7Fd54a000a95AC4fBAA3bb11288"
    }
```

Generated with discovered.json: 0xc588d22316830de661abc248028acb8be078ab2a

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x8411845d75362e358fba6b8e4f6f9bdad25cf3ca

# Diff at Tue, 12 Aug 2025 15:54:00 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1752577633
- current timestamp: 1755014032

## Description

Conduit Multisig signer added.

## Watched changes

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.0:
+        "base:0xFe0ab87ebE03DD0bF52DaF34Dfda6639c335e2d4"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x722652457998d86283ce8c65c81de8545610c895

# Diff at Tue, 15 Jul 2025 11:24:13 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe7c3b2343ca7836e6a947e456ab91a6f0f6f592 block: 30898189
- current block number: 32894143

## Description

archive this disco (project archived).

## Watched changes

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
-        true
+        false
    }
```

Generated with discovered.json: 0x6b65119d166e5b65ad88f3cc52dacace0f88770f

# Diff at Mon, 14 Jul 2025 12:44:29 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 30898189
- current block number: 30898189

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30898189 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "base:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f) {
    +++ description: None
      address:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "base:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
    }
```

```diff
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x4A2b7478B9646c06C3517E6f06e1232684143C00"
+        "base:0x4A2b7478B9646c06C3517E6f06e1232684143C00"
      values.$admin:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      values.$implementation:
-        "0x55b6A23e45611e5856beC4b97c433908Ef84d8c5"
+        "base:0x55b6A23e45611e5856beC4b97c433908Ef84d8c5"
      values.$pastUpgrades.0.2.0:
-        "0x4A2b7478B9646c06C3517E6f06e1232684143C00"
+        "base:0x4A2b7478B9646c06C3517E6f06e1232684143C00"
      values.$pastUpgrades.1.2.0:
-        "0x55b6A23e45611e5856beC4b97c433908Ef84d8c5"
+        "base:0x55b6A23e45611e5856beC4b97c433908Ef84d8c5"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.PORTAL:
-        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
+        "base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      values.ResolvedDelegateProxy_addressManager:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
+        "base:0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      implementationNames.0x4A2b7478B9646c06C3517E6f06e1232684143C00:
-        "ResolvedDelegateProxy"
      implementationNames.0x55b6A23e45611e5856beC4b97c433908Ef84d8c5:
-        "L1CrossDomainMessenger"
      implementationNames.base:0x4A2b7478B9646c06C3517E6f06e1232684143C00:
+        "ResolvedDelegateProxy"
      implementationNames.base:0x55b6A23e45611e5856beC4b97c433908Ef84d8c5:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe) {
    +++ description: None
      address:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "base:0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
    }
```

```diff
    EOA  (0x50930d652266EF4127FA3A1906B7Cb9951076628) {
    +++ description: None
      address:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "base:0x50930d652266EF4127FA3A1906B7Cb9951076628"
    }
```

```diff
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
+        "base:0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      values.owner:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      implementationNames.0x5416B7421c42B9218B29f688C47a46020c23cF0d:
-        "AddressManager"
      implementationNames.base:0x5416B7421c42B9218B29f688C47a46020c23cF0d:
+        "AddressManager"
    }
```

```diff
    EOA  (0x718048A655428f0D7Afa9fC693Aa08D35669138c) {
    +++ description: None
      address:
-        "0x718048A655428f0D7Afa9fC693Aa08D35669138c"
+        "base:0x718048A655428f0D7Afa9fC693Aa08D35669138c"
    }
```

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      address:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "base:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
      values.$members.1:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "base:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.$members.2:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "base:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.$members.3:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "base:0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.4:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "base:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.5:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "base:0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.6:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "base:0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.7:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "base:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.8:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "base:0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.9:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "base:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      implementationNames.0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104:
+        "GnosisSafeProxy"
      implementationNames.base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x7f445dCaD2E3A675381a396d6Bf6C6fbA6a76757) {
    +++ description: None
      address:
-        "0x7f445dCaD2E3A675381a396d6Bf6C6fbA6a76757"
+        "base:0x7f445dCaD2E3A675381a396d6Bf6C6fbA6a76757"
    }
```

```diff
    EOA  (0x81175155D85377C337d92f1FA52Da166C3A4E7Ac) {
    +++ description: None
      address:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "base:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
    }
```

```diff
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      address:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      values.addressManager:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
+        "base:0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      values.owner:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      implementationNames.0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15:
-        "ProxyAdmin"
      implementationNames.base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x860e06Fe384D1A3340111e7D142E02642178c053) {
    +++ description: None
      address:
-        "0x860e06Fe384D1A3340111e7D142E02642178c053"
+        "base:0x860e06Fe384D1A3340111e7D142E02642178c053"
    }
```

```diff
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
+        "base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      values.$admin:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      values.$implementation:
-        "0xC3B5Ddf3C1Bf4b6cF905533E0584288EF179E805"
+        "base:0xC3B5Ddf3C1Bf4b6cF905533E0584288EF179E805"
      values.$pastUpgrades.0.2.0:
-        "0xC3B5Ddf3C1Bf4b6cF905533E0584288EF179E805"
+        "base:0xC3B5Ddf3C1Bf4b6cF905533E0584288EF179E805"
      values.CHALLENGER:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.PROPOSER:
-        "0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B"
+        "base:0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B"
      implementationNames.0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2:
-        "Proxy"
      implementationNames.0xC3B5Ddf3C1Bf4b6cF905533E0584288EF179E805:
-        "L2OutputOracle"
      implementationNames.base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2:
+        "Proxy"
      implementationNames.base:0xC3B5Ddf3C1Bf4b6cF905533E0584288EF179E805:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0) {
    +++ description: None
      address:
-        "0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0"
+        "base:0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0"
    }
```

```diff
    EOA  (0xA0737fea60F0601A192E3d2c98865A883ab0bda2) {
    +++ description: None
      address:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "base:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
    }
```

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
+        "base:0xa096dD38362bd2cE3C696474329989960722A7Fd"
      values.$admin:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      values.$implementation:
-        "0x157B6514c57D506A589b72F076d9F87b24E23Eac"
+        "base:0x157B6514c57D506A589b72F076d9F87b24E23Eac"
      values.$pastUpgrades.0.2.0:
-        "0x157B6514c57D506A589b72F076d9F87b24E23Eac"
+        "base:0x157B6514c57D506A589b72F076d9F87b24E23Eac"
      values.batcherHash:
-        "0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0"
+        "base:0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0"
      values.owner:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.sequencerInbox:
-        "0x718048A655428f0D7Afa9fC693Aa08D35669138c"
+        "base:0x718048A655428f0D7Afa9fC693Aa08D35669138c"
      values.unsafeBlockSigner:
-        "0x7f445dCaD2E3A675381a396d6Bf6C6fbA6a76757"
+        "base:0x7f445dCaD2E3A675381a396d6Bf6C6fbA6a76757"
      implementationNames.0xa096dD38362bd2cE3C696474329989960722A7Fd:
-        "Proxy"
      implementationNames.0x157B6514c57D506A589b72F076d9F87b24E23Eac:
-        "SystemConfig"
      implementationNames.base:0xa096dD38362bd2cE3C696474329989960722A7Fd:
+        "Proxy"
      implementationNames.base:0x157B6514c57D506A589b72F076d9F87b24E23Eac:
+        "SystemConfig"
    }
```

```diff
    EOA  (0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038) {
    +++ description: None
      address:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "base:0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
    }
```

```diff
    EOA  (0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4) {
    +++ description: None
      address:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "base:0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
    }
```

```diff
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
+        "base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      values.$admin:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      values.$implementation:
-        "0x764b431e61972Ae785b504B373efb139F38A7694"
+        "base:0x764b431e61972Ae785b504B373efb139F38A7694"
      values.$pastUpgrades.0.2.0:
-        "0x764b431e61972Ae785b504B373efb139F38A7694"
+        "base:0x764b431e61972Ae785b504B373efb139F38A7694"
      values.GUARDIAN:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.L2_ORACLE:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
+        "base:0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "base:0x000000000000000000000000000000000000dEaD"
      values.SYSTEM_CONFIG:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
+        "base:0xa096dD38362bd2cE3C696474329989960722A7Fd"
      implementationNames.0xb765Df9d2925a82678F4B7bc60eF5294c1604514:
-        "Proxy"
      implementationNames.0x764b431e61972Ae785b504B373efb139F38A7694:
-        "OptimismPortal"
      implementationNames.base:0xb765Df9d2925a82678F4B7bc60eF5294c1604514:
+        "Proxy"
      implementationNames.base:0x764b431e61972Ae785b504B373efb139F38A7694:
+        "OptimismPortal"
    }
```

```diff
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
+        "base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
      values.$admin:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
+        "base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      values.$implementation:
-        "0x5c94e4b101EF3bC8554890c7D33Fae938Be737c0"
+        "base:0x5c94e4b101EF3bC8554890c7D33Fae938Be737c0"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x4A2b7478B9646c06C3517E6f06e1232684143C00"
+        "base:0x4A2b7478B9646c06C3517E6f06e1232684143C00"
      values.MESSENGER:
-        "0x4A2b7478B9646c06C3517E6f06e1232684143C00"
+        "base:0x4A2b7478B9646c06C3517E6f06e1232684143C00"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      implementationNames.0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B:
-        "L1ChugSplashProxy"
      implementationNames.0x5c94e4b101EF3bC8554890c7D33Fae938Be737c0:
-        "L1StandardBridge"
      implementationNames.base:0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B:
+        "L1ChugSplashProxy"
      implementationNames.base:0x5c94e4b101EF3bC8554890c7D33Fae938Be737c0:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C) {
    +++ description: None
      address:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "base:0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
    }
```

```diff
    EOA  (0xF3313C48BD8E17b823d5498D62F37019dFEA647D) {
    +++ description: None
      address:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "base:0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
    }
```

```diff
    EOA  (0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B) {
    +++ description: None
      address:
-        "0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B"
+        "base:0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B"
    }
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

Generated with discovered.json: 0xb6ce5763eccfd66b333bd9e8360e28a21dde3fc0

# Diff at Mon, 16 Jun 2025 08:41:27 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 30898189
- current block number: 30898189

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30898189 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
    }
```

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"upgrade","from":"base:0x4A2b7478B9646c06C3517E6f06e1232684143C00","role":"admin","via":[{"address":"base:0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}
    }
```

```diff
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"base:0x4A2b7478B9646c06C3517E6f06e1232684143C00","role":"admin"}
    }
```

Generated with discovered.json: 0xa620062ac43d3fe5515a6bc5e413406f9e34f5d3

# Diff at Fri, 30 May 2025 06:16:33 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 30222868
- current block number: 30898189

## Description

signer change.

## Watched changes

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.9:
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.8:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.7:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.6:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.5:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 10 (40%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222868 (main branch discovery), not current.

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x0df3f9589b0dd8c16d7fe6f21857f333fc951d2e

# Diff at Fri, 23 May 2025 09:41:14 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 30222868
- current block number: 30222868

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222868 (main branch discovery), not current.

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        ".GUARDIAN"
      receivedPermissions.4.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.4.from:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
+        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      receivedPermissions.4.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.4.via:
+        [{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]
      receivedPermissions.3.from:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
+        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      receivedPermissions.3.description:
-        "set and change address mappings."
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.3.via:
-        [{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.2.from:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
+        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      receivedPermissions.2.description:
+        "set and change address mappings."
      receivedPermissions.2.role:
+        ".owner"
      receivedPermissions.1.permission:
-        "upgrade"
+        "challenge"
      receivedPermissions.1.from:
-        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
+        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      receivedPermissions.1.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.1.via:
-        [{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]
      receivedPermissions.1.role:
+        ".CHALLENGER"
      receivedPermissions.0.permission:
-        "challenge"
+        "upgrade"
      receivedPermissions.0.from:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
+        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
      receivedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.0.role:
+        ".$admin"
      receivedPermissions.0.via:
+        [{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.2.from:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
+        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      directlyReceivedPermissions.2.description:
-        "set and change address mappings."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.1.from:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
+        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      directlyReceivedPermissions.1.description:
+        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    EOA  (0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    EOA  (0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B) {
    +++ description: None
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

Generated with discovered.json: 0xe850d25bb50bb582c7c34c7a0ddb2198ec83f0c3

# Diff at Tue, 29 Apr 2025 08:19:22 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 27754690
- current block number: 27754690

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27754690 (main branch discovery), not current.

```diff
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","description":"set and change address mappings.","via":[{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}]
    }
```

```diff
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[]},{"permission":"propose","to":"0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B","via":[]},{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}]
    }
```

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0","via":[]},{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}]
    }
```

```diff
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[]},{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}]
    }
```

```diff
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]}]
    }
```

Generated with discovered.json: 0x76577971578e9e373406d33dab4b530a4d40f77a

# Diff at Thu, 27 Mar 2025 11:16:07 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 27754690
- current block number: 27754690

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27754690 (main branch discovery), not current.

```diff
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x2f90e46249770e85d2893e5faae4700c562c2222

# Diff at Tue, 18 Mar 2025 11:52:34 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8a389387016e20fe96cd5cb775e4b943b3aaa832 block: 25215421
- current block number: 27754690

## Description

Conduit MS signer change.

## Watched changes

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.8:
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.7:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.6:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.5:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.4:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.3:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.2:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.$members.1:
-        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.0:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.$threshold:
-        3
+        4
      values.multisigThreshold:
-        "3 of 8 (38%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0x8b316ef87a5bac9bac8d2beb10cff7f26d77b32a

# Diff at Tue, 18 Mar 2025 08:15:10 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 25215421
- current block number: 25215421

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      name:
-        "ConduitMultisig3"
+        "Conduit Multisig 3"
    }
```

Generated with discovered.json: 0xa68c83775b62b6fe82f8cf9f53783ac2ac5edae1

# Diff at Tue, 04 Mar 2025 11:27:12 GMT:

- chain: base
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 25215421
- current block number: 25215421

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x9a5798cbfc966046ac64a5561f3631196556b049

# Diff at Tue, 04 Mar 2025 10:40:33 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 25215421
- current block number: 25215421

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        16265097
    }
```

```diff
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        16265096
    }
```

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      sinceBlock:
+        10917529
    }
```

```diff
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      sinceBlock:
+        16265097
    }
```

```diff
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        16265097
    }
```

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        16265097
    }
```

```diff
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        16265097
    }
```

```diff
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        16265097
    }
```

Generated with discovered.json: 0x0bfca3ddcfbc51012f5e7d801591f845096663bd

# Diff at Wed, 26 Feb 2025 10:33:21 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 25215421
- current block number: 25215421

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0x149b62fe64b5d4a275e87d05da5232c97f770028

# Diff at Fri, 21 Feb 2025 14:13:11 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 25215421
- current block number: 25215421

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x863927bf0a6929672a9bfa34cbb56cf0a3c3577e

# Diff at Fri, 21 Feb 2025 09:00:50 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 25215421
- current block number: 25215421

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

Generated with discovered.json: 0x5aba87cb756d040154a89d7aca544052ab57686e

# Diff at Mon, 10 Feb 2025 19:05:22 GMT:

- chain: base
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 25215421
- current block number: 25215421

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        true
    }
```

Generated with discovered.json: 0x1b9ec7685636b9b11ecacc48d76e97b517fe2dfd

# Diff at Tue, 04 Feb 2025 12:34:00 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 25215421
- current block number: 25215421

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
+        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.2.from:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
+        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      receivedPermissions.2.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "set and change address mappings."
      receivedPermissions.2.via:
+        [{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
+        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.via:
-        [{"address":"0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"}]
    }
```

```diff
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xbd20c81d1e26eac4a9aabd37f48d2932920f4987

# Diff at Mon, 20 Jan 2025 11:10:38 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 25215421
- current block number: 25215421

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25215421 (main branch discovery), not current.

```diff
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.7.target:
-        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
      receivedPermissions.7.from:
+        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
      receivedPermissions.6.target:
-        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      receivedPermissions.6.from:
+        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      receivedPermissions.5.target:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      receivedPermissions.5.from:
+        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      receivedPermissions.4.target:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      receivedPermissions.4.from:
+        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      receivedPermissions.3.target:
-        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      receivedPermissions.3.from:
+        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      receivedPermissions.2.target:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      receivedPermissions.2.from:
+        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      receivedPermissions.1.target:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      receivedPermissions.1.from:
+        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      receivedPermissions.0.target:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      receivedPermissions.0.from:
+        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      directlyReceivedPermissions.0.target:
-        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
      directlyReceivedPermissions.0.from:
+        "0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15"
    }
```

```diff
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15) {
    +++ description: None
      directlyReceivedPermissions.4.target:
-        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
      directlyReceivedPermissions.4.from:
+        "0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B"
      directlyReceivedPermissions.3.target:
-        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      directlyReceivedPermissions.3.from:
+        "0xb765Df9d2925a82678F4B7bc60eF5294c1604514"
      directlyReceivedPermissions.2.target:
-        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      directlyReceivedPermissions.2.from:
+        "0xa096dD38362bd2cE3C696474329989960722A7Fd"
      directlyReceivedPermissions.1.target:
-        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      directlyReceivedPermissions.1.from:
+        "0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2"
      directlyReceivedPermissions.0.target:
-        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
      directlyReceivedPermissions.0.from:
+        "0x5416B7421c42B9218B29f688C47a46020c23cF0d"
    }
```

```diff
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.1.target:
-        "0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B"
      issuedPermissions.1.to:
+        "0xfB04981fa938f03b82B4Ca8F5B1FAAA1A547306B"
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
    }
```

```diff
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.1.target:
-        "0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0"
      issuedPermissions.1.to:
+        "0x9C5657Fd52b200b3fE7652ADF20659ec071DD8b0"
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
    }
```

```diff
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xbc3b082bb8d644921e00d9f00e443b733a78955e

# Diff at Sat, 18 Jan 2025 17:10:15 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 25215421

## Description

Initial discovery run: Standard opstack L3 Optimium on Base with 100% known shapes, practically no canonical TVL. The data commitments are correctly encoded for alt-DA mode with EigenDA (0x00 id byte) as target.

## Initial discovery

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x4A2b7478B9646c06C3517E6f06e1232684143C00)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract AddressManager (0x5416B7421c42B9218B29f688C47a46020c23cF0d)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x85519ecD4E4c59E62B68dB2082dB1F5c75da1E15)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x88dBaaeCDa265241a1BABe4A0ce69ad4957da8a2)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xa096dD38362bd2cE3C696474329989960722A7Fd)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0xb765Df9d2925a82678F4B7bc60eF5294c1604514)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xBbea8Cc549702F67cc082d2cAA9842Ba3767536B)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

