Generated with discovered.json: 0x868a5ca209b3347f68eb7cc2d7cda720614f17d9

# Diff at Fri, 04 Dec 2026 11:27:56 GMT:

- id: 2af5e552
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1765381225
- current timestamp: 1765381225

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381225 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x25aBB510386A658c622280f488844BD3b485DC32) [global/ProxyAdmin] {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["addressManager"]}
    }
```

```diff
    contract SystemConfig (base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      unknownControl:
+        {"unaccountedFields":["sequencerInbox","unsafeBlockSigner"]}
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x727a91e8251A262A4ad5F2D5811c6cD862961759) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      unknownControl:
+        {"unaccountedFields":["OTHER_MESSENGER","PORTAL","ResolvedDelegateProxy_addressManager"]}
    }
```

```diff
    contract OptimismPortal (base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      unknownControl:
+        {"unaccountedFields":["L2_ORACLE","SYSTEM_CONFIG","l2Sender"]}
    }
```

```diff
    contract L1StandardBridge (base:0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","l2TokenBridge","messenger"]}
    }
```

Generated with discovered.json: 0x2171cb26a89a8f71481884878a130f008ff5494f

# Diff at Fri, 16 Oct 2026 09:37:50 GMT:

- id: 46e617fb
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1765381225
- current timestamp: 1765381225

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381225 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x25aBB510386A658c622280f488844BD3b485DC32) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37) [opstack/SystemConfig] {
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
    contract OptimismPortal (base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0xd13ab2cbd94eac558acd6da4617512ba0b8bdf4f

# Diff at Wed, 23 Sep 2026 05:49:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1765381225
- current timestamp: 1765381225

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381225 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x25aBB510386A658c622280f488844BD3b485DC32) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      directlyReceivedPermissions.4.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.4.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      deployerAddress:
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

```diff
    contract AddressManager (base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
      deployerAddress:
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

```diff
    contract SystemConfig (base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37) [opstack/SystemConfig] {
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
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x727a91e8251A262A4ad5F2D5811c6cD862961759) [opstack/L1CrossDomainMessenger] {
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
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

```diff
    contract OptimismPortal (base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) [opstack/OptimismPortal] {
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
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
      receivedPermissions.7.role:
-        ".$admin"
+        "admin"
      receivedPermissions.7.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      deployerAddress:
+        "base:0x45ed27b6c656959Ea3ee4aFDf28cc43f6218b118"
    }
```

```diff
    contract L1StandardBridge (base:0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) [opstack/L1StandardBridge] {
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
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

```diff
    contract L2OutputOracle (base:0xCC61c26901E719B73273C1484e337cBAB84369EF) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x66cdacb7ee63d044769108a364e635bea065ba30dc12d4e5ec83f8b90c228d3a"
+        "0x65b523b48251ad41db7075a6e59bdce8db8d0e4c14ef45e73579daa710818045"
      deployerAddress:
+        "base:0xEcCe2Bf8dA6BE92e1D8b6A11156445AFa5113211"
    }
```

Generated with discovered.json: 0x614260329ec853e97b78d5818a58387e77d7dead

# Diff at Mon, 21 Sep 2026 11:24:07 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1765381225
- current timestamp: 1765381225

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381225 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x25aBB510386A658c622280f488844BD3b485DC32) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (base:0x727a91e8251A262A4ad5F2D5811c6cD862961759) [opstack/L1CrossDomainMessenger] {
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
    contract OptimismPortal (base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (base:0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) [opstack/L1StandardBridge] {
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

Generated with discovered.json: 0xad4b3b575aec5b106d18cdb9f9fc83dc71554301

# Diff at Fri, 18 Sep 2026 10:24:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1765381225
- current timestamp: 1765381225

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381225 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x25aBB510386A658c622280f488844BD3b485DC32) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37) [opstack/SystemConfig] {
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
    contract L1CrossDomainMessenger (base:0x727a91e8251A262A4ad5F2D5811c6cD862961759) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal (base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (base:0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (base:0xCC61c26901E719B73273C1484e337cBAB84369EF) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

Generated with discovered.json: 0x5891416761a053c14d3bcecb6750b483561128bd

# Diff at Tue, 09 Jun 2026 12:43:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1765381225
- current timestamp: 1765381225

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765381225 (main branch discovery), not current.

```diff
    EOA  (base:0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"base:0xCC61c26901E719B73273C1484e337cBAB84369EF","role":".CHALLENGER"}
      receivedPermissions.1:
-        {"permission":"guard","from":"base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","role":".GUARDIAN"}
      receivedPermissions.2:
+        {"permission":"interact","from":"base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".GUARDIAN"}
      receivedPermissions.3:
+        {"permission":"interact","from":"base:0xCC61c26901E719B73273C1484e337cBAB84369EF","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".CHALLENGER"}
    }
```

```diff
    EOA  (base:0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xded8016d250c8c0c25750b3aabe5ec2dea11a345

# Diff at Wed, 10 Dec 2025 15:41:39 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@87479478fee0d2fb1eb3c2a36f88a2ceeb4087df block: 1759481403
- current timestamp: 1765381225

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

Generated with discovered.json: 0xebd835c1c6a1da645415356b70a1bdbb57a30c7b

# Diff at Fri, 03 Oct 2025 08:51:10 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@e647409961cd173771dcfcaeb808991c99e73911 block: 1756804792
- current timestamp: 1759481403

## Description

Member removed from multisig.

## Watched changes

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.2:
-        "base:0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0xe61ff020295884117f9744e66f61cd27dee65d88

# Diff at Tue, 02 Sep 2025 09:21:15 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@1144aeaf984988c003c97be3791eeda76896f8ca block: 1755014032
- current timestamp: 1756804792

## Description

Multisig changes.

## Watched changes

```diff
    contract Conduit Multisig 3 (base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.2:
-        "base:0x860e06Fe384D1A3340111e7D142E02642178c053"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 10 (40%)"
    }
```

Generated with discovered.json: 0x84b1fcfd93f9b75d16d19a942f4fa9038d4956a6

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x9196abd0c1c0ba23ca77dd2dad66143278ef45c5

# Diff at Tue, 12 Aug 2025 15:54:08 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1748585791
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

Generated with discovered.json: 0x6c2c126d9fadcb9b7fe8721c3f2cbd1e5f14feaa

# Diff at Mon, 14 Jul 2025 12:44:31 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 30898222
- current block number: 30898222

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30898222 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "base:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      address:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      values.addressManager:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
+        "base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      values.owner:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      implementationNames.0x25aBB510386A658c622280f488844BD3b485DC32:
-        "ProxyAdmin"
      implementationNames.base:0x25aBB510386A658c622280f488844BD3b485DC32:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E) {
    +++ description: None
      address:
-        "0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E"
+        "base:0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E"
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
+        "base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      values.owner:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      implementationNames.0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668:
-        "AddressManager"
      implementationNames.base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668:
+        "AddressManager"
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
    EOA  (0x39f15b577F4F9eD6b819169Ac9fa0bE6eD857258) {
    +++ description: None
      address:
-        "0x39f15b577F4F9eD6b819169Ac9fa0bE6eD857258"
+        "base:0x39f15b577F4F9eD6b819169Ac9fa0bE6eD857258"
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
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      values.$admin:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      values.$implementation:
-        "0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"
+        "base:0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"
      values.$pastUpgrades.0.2.0:
-        "0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"
+        "base:0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"
      values.batcherHash:
-        "0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
+        "base:0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
      values.owner:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.sequencerInbox:
-        "0x39f15b577F4F9eD6b819169Ac9fa0bE6eD857258"
+        "base:0x39f15b577F4F9eD6b819169Ac9fa0bE6eD857258"
      values.unsafeBlockSigner:
-        "0xf64605AEe9402BC964f37Fd5d355F7420099bb6E"
+        "base:0xf64605AEe9402BC964f37Fd5d355F7420099bb6E"
      implementationNames.0x52c901666Cfc8AeE9b46A3b7C101688351529B37:
-        "Proxy"
      implementationNames.0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC:
-        "SystemConfig"
      implementationNames.base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37:
+        "Proxy"
      implementationNames.base:0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x727a91e8251A262A4ad5F2D5811c6cD862961759"
+        "base:0x727a91e8251A262A4ad5F2D5811c6cD862961759"
      values.$admin:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      values.$implementation:
-        "0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"
+        "base:0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"
      values.$pastUpgrades.0.2.0:
-        "0x727a91e8251A262A4ad5F2D5811c6cD862961759"
+        "base:0x727a91e8251A262A4ad5F2D5811c6cD862961759"
      values.$pastUpgrades.1.2.0:
-        "0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"
+        "base:0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.PORTAL:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      values.ResolvedDelegateProxy_addressManager:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
+        "base:0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      implementationNames.0x727a91e8251A262A4ad5F2D5811c6cD862961759:
-        "ResolvedDelegateProxy"
      implementationNames.0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3:
-        "L1CrossDomainMessenger"
      implementationNames.base:0x727a91e8251A262A4ad5F2D5811c6cD862961759:
+        "ResolvedDelegateProxy"
      implementationNames.base:0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      values.$admin:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      values.$implementation:
-        "0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"
+        "base:0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"
      values.$pastUpgrades.0.2.0:
-        "0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"
+        "base:0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"
      values.GUARDIAN:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.L2_ORACLE:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
+        "base:0xCC61c26901E719B73273C1484e337cBAB84369EF"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "base:0x000000000000000000000000000000000000dEaD"
      values.SYSTEM_CONFIG:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      implementationNames.0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E:
-        "Proxy"
      implementationNames.0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9:
-        "OptimismPortal"
      implementationNames.base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E:
+        "Proxy"
      implementationNames.base:0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9:
+        "OptimismPortal"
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
    EOA  (0x81175155D85377C337d92f1FA52Da166C3A4E7Ac) {
    +++ description: None
      address:
-        "0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
+        "base:0x81175155D85377C337d92f1FA52Da166C3A4E7Ac"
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
    EOA  (0xA0737fea60F0601A192E3d2c98865A883ab0bda2) {
    +++ description: None
      address:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "base:0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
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
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
+        "base:0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      values.$admin:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      values.$implementation:
-        "0xc69e1cbd4D68Fa9588F04030C7c03e1BC38D1Cb1"
+        "base:0xc69e1cbd4D68Fa9588F04030C7c03e1BC38D1Cb1"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x727a91e8251A262A4ad5F2D5811c6cD862961759"
+        "base:0x727a91e8251A262A4ad5F2D5811c6cD862961759"
      values.MESSENGER:
-        "0x727a91e8251A262A4ad5F2D5811c6cD862961759"
+        "base:0x727a91e8251A262A4ad5F2D5811c6cD862961759"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      implementationNames.0xbA256039AEdaD407692D8Deb366308BE6Bb2515C:
-        "L1ChugSplashProxy"
      implementationNames.0xc69e1cbd4D68Fa9588F04030C7c03e1BC38D1Cb1:
-        "L1StandardBridge"
      implementationNames.base:0xbA256039AEdaD407692D8Deb366308BE6Bb2515C:
+        "L1ChugSplashProxy"
      implementationNames.base:0xc69e1cbd4D68Fa9588F04030C7c03e1BC38D1Cb1:
+        "L1StandardBridge"
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
+        "base:0xCC61c26901E719B73273C1484e337cBAB84369EF"
      values.$admin:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "base:0x25aBB510386A658c622280f488844BD3b485DC32"
      values.$implementation:
-        "0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"
+        "base:0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"
      values.$pastUpgrades.0.2.0:
-        "0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"
+        "base:0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"
      values.CHALLENGER:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "base:0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      values.PROPOSER:
-        "0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E"
+        "base:0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E"
      implementationNames.0xCC61c26901E719B73273C1484e337cBAB84369EF:
-        "Proxy"
      implementationNames.0xA39D53FCa52Efe9a034D1EC61E30151621F9b945:
-        "L2OutputOracle"
      implementationNames.base:0xCC61c26901E719B73273C1484e337cBAB84369EF:
+        "Proxy"
      implementationNames.base:0xA39D53FCa52Efe9a034D1EC61E30151621F9b945:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77) {
    +++ description: None
      address:
-        "0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
+        "base:0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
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
    EOA  (0xf64605AEe9402BC964f37Fd5d355F7420099bb6E) {
    +++ description: None
      address:
-        "0xf64605AEe9402BC964f37Fd5d355F7420099bb6E"
+        "base:0xf64605AEe9402BC964f37Fd5d355F7420099bb6E"
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

Generated with discovered.json: 0x61072aeb755b4d5a6b5da875108cc8b14da59b7f

# Diff at Mon, 16 Jun 2025 08:41:29 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 30898222
- current block number: 30898222

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30898222 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","role":"admin"}
      directlyReceivedPermissions.4.from:
-        "base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      directlyReceivedPermissions.3.from:
-        "base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "base:0x727a91e8251A262A4ad5F2D5811c6cD862961759"
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x25aBB510386A658c622280f488844BD3b485DC32"
    }
```

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"guard","from":"base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","role":".GUARDIAN"}
      receivedPermissions.7.permission:
-        "guard"
+        "upgrade"
      receivedPermissions.7.role:
-        ".GUARDIAN"
+        "admin"
      receivedPermissions.7.via:
+        [{"address":"base:0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.6.from:
-        "base:0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.5.from:
-        "base:0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "base:0x727a91e8251A262A4ad5F2D5811c6cD862961759"
    }
```

Generated with discovered.json: 0x8fd78fa597a012b7652963391845b95091d3a90b

# Diff at Fri, 30 May 2025 06:17:31 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 30222889
- current block number: 30898222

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
discovery. Values are for block 30222889 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x57e0bee242bf01ffd89a0039fef441dfe8092e99

# Diff at Fri, 23 May 2025 09:41:14 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 30222889
- current block number: 30222889

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222889 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.from:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      directlyReceivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.from:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
+        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      directlyReceivedPermissions.1.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E) {
    +++ description: None
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.6.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.5.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.5.from:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.5.via:
-        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.5.role:
+        ".GUARDIAN"
      receivedPermissions.4.from:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.from:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.from:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
+        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      receivedPermissions.2.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.role:
+        ".CHALLENGER"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

Generated with discovered.json: 0x2cbd4f05dd73caa6118264e722ab71c380ddedc6

# Diff at Tue, 29 Apr 2025 08:19:23 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 27754702
- current block number: 27754702

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27754702 (main branch discovery), not current.

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","description":"set and change address mappings.","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}]
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77","via":[]},{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}]
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[]},{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}]
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}]
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[]},{"permission":"propose","to":"0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E","via":[]},{"permission":"upgrade","to":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}]
    }
```

Generated with discovered.json: 0xf072a0bad5156a6887176fd8fe83ffc81f7eac9e

# Diff at Thu, 27 Mar 2025 11:16:09 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 27754702
- current block number: 27754702

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27754702 (main branch discovery), not current.

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0xb51e548f799325f7d281e5194f4fe574cf76342e

# Diff at Tue, 18 Mar 2025 11:52:45 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8a389387016e20fe96cd5cb775e4b943b3aaa832 block: 25121106
- current block number: 27754702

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

Generated with discovered.json: 0xb5aa2f5f1c0bb37ec23efb9a1d4d76cba8a7c51f

# Diff at Tue, 18 Mar 2025 08:15:14 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 25121106
- current block number: 25121106

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract Conduit Multisig 3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      name:
-        "ConduitMultisig3"
+        "Conduit Multisig 3"
    }
```

Generated with discovered.json: 0xc77ab921ec0496331f8cfa01b36ba6570e7a367f

# Diff at Tue, 04 Mar 2025 11:27:14 GMT:

- chain: base
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 25121106
- current block number: 25121106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        true
      values.opStackDA.isUsingCelestia:
+        true
    }
```

Generated with discovered.json: 0xf6752241fd05936c055d295128ca8976af6ea3fc

# Diff at Tue, 04 Mar 2025 10:40:35 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 25121106
- current block number: 25121106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      sinceBlock:
+        11445413
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        11445409
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        11445425
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        11445431
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        11445419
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
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        11445428
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        11445422
    }
```

Generated with discovered.json: 0x7494a6176ae605628d8fcd95c9d6855e42d2063b

# Diff at Wed, 26 Feb 2025 10:33:22 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 25121106
- current block number: 25121106

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x0f48705e9518639e246406c9f90df065c430611d

# Diff at Fri, 21 Feb 2025 14:13:37 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 25121106
- current block number: 25121106

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xead027afa505b5623df151dde429f54bb65ac40a

# Diff at Fri, 21 Feb 2025 09:00:52 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 25121106
- current block number: 25121106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

Generated with discovered.json: 0x2b2db1931c1e31bcb530ef0e2618078cfc21207f

# Diff at Mon, 10 Feb 2025 19:05:24 GMT:

- chain: base
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 25121106
- current block number: 25121106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xd0125312e0466d2c5bc093609133cfee74d28c80

# Diff at Tue, 04 Feb 2025 12:34:02 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 25121106
- current block number: 25121106

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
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
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.3.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.2.permission:
-        "configure"
+        "interact"
      receivedPermissions.2.from:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      receivedPermissions.2.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "set and change address mappings."
      receivedPermissions.2.via:
+        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.1.permission:
-        "configure"
+        "guard"
      receivedPermissions.1.from:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.1.description:
-        "set and change address mappings."
      receivedPermissions.1.via:
-        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
    }
```

Generated with discovered.json: 0x5e3d125284f483dd9cd4747694d83ca277459d0c

# Diff at Mon, 20 Jan 2025 11:10:39 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 25121106
- current block number: 25121106

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 25121106 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.4.target:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      directlyReceivedPermissions.4.from:
+        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      directlyReceivedPermissions.3.target:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      directlyReceivedPermissions.3.from:
+        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      directlyReceivedPermissions.2.target:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      directlyReceivedPermissions.2.from:
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      directlyReceivedPermissions.1.target:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      directlyReceivedPermissions.1.from:
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      directlyReceivedPermissions.0.target:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      directlyReceivedPermissions.0.from:
+        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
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
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.1.target:
-        "0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
      issuedPermissions.1.to:
+        "0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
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
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.7.target:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      receivedPermissions.7.from:
+        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      receivedPermissions.6.target:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      receivedPermissions.6.from:
+        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      receivedPermissions.5.target:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.5.from:
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.4.target:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.4.from:
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.3.target:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.3.from:
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.2.target:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.2.from:
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.1.target:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      receivedPermissions.1.from:
+        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      receivedPermissions.0.target:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      receivedPermissions.0.from:
+        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      directlyReceivedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
      directlyReceivedPermissions.0.from:
+        "0x25aBB510386A658c622280f488844BD3b485DC32"
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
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

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.1.target:
-        "0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E"
      issuedPermissions.1.to:
+        "0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E"
      issuedPermissions.0.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.to:
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
    }
```

Generated with discovered.json: 0xa498f2732cec0f394ca39474db1284fbffed3f12

# Diff at Thu, 16 Jan 2025 12:46:23 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b471de2d691e0c6d99ad89859efde79edd3d4dfb block: 22016633
- current block number: 25121106

## Description

ConduitMultisig3 signer change.

## Watched changes

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.7:
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.6:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.5:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.4:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.3:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.2:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.1:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.$members.0:
-        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
+        "0x50930d652266EF4127FA3A1906B7Cb9951076628"
      values.multisigThreshold:
-        "3 of 7 (43%)"
+        "3 of 8 (38%)"
    }
```

Generated with discovered.json: 0xf2983a73343f66270efcace00d7d02ff7a1dfb31

# Diff at Wed, 08 Jan 2025 09:09:49 GMT:

- chain: base
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 22016633
- current block number: 22016633

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22016633 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x0662edc2080a5bdee8daac6b6ed2bae93af6aa79

# Diff at Tue, 05 Nov 2024 16:03:43 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5e6ce51851b57187ccdd52c4944a82e2a8ab1e88 block: 21872215
- current block number: 22016633

## Description

Single signer added to ConduitMultisig3 (3/7).

## Watched changes

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.6:
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.5:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.4:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.3:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.2:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.1:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.$members.0:
-        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
+        "0xF3313C48BD8E17b823d5498D62F37019dFEA647D"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 7 (43%)"
    }
```

Generated with discovered.json: 0x96c911030b597d8f0dabd979da13cda0dcc70307

# Diff at Sat, 02 Nov 2024 07:50:02 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@93f317513d51e26ce3003e34f6a9147b7f41eb7a block: 21526119
- current block number: 21872215

## Description

ConduitMultisig3 added member and kept threshold, now 3/6.

## Watched changes

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      values.$members.5:
+        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
      values.$members.4:
-        "0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"
+        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
      values.$members.3:
-        "0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C"
+        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
      values.$members.2:
-        "0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038"
+        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
      values.$members.1:
-        "0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f"
+        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
      values.$members.0:
-        "0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe"
+        "0xA0737fea60F0601A192E3d2c98865A883ab0bda2"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0x64203a489316357f5818264b29e8be7581c370d6

# Diff at Fri, 01 Nov 2024 12:11:13 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21526119
- current block number: 21526119

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21526119 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.3.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.6.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0x8283e3349fd291d4e679072fa6edb2668b9212a9

# Diff at Tue, 29 Oct 2024 13:23:44 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 21526119
- current block number: 21526119

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21526119 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0xdbe6d374de0ddd30e17c9c2b7963290858d7acec

# Diff at Fri, 25 Oct 2024 07:33:17 GMT:

- chain: base
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@ae2c410e7fd6561c1946613ca693d2dc0322c23d block: 20763805
- current block number: 21526119

## Description

Renamed upgrader to ConduitMultisig3.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763805 (main branch discovery), not current.

```diff
    contract ConduitMultisig3 (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      name:
-        "StackMultisig"
+        "ConduitMultisig3"
    }
```

Generated with discovered.json: 0x86baefa1fdf40dc6fcf47933d92829878b4fd42a

# Diff at Mon, 21 Oct 2024 12:52:18 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20763805
- current block number: 20763805

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763805 (main branch discovery), not current.

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

Generated with discovered.json: 0xa9b90b3b1b6cbf4a58ab8a21feca30fb03d5d0bf

# Diff at Mon, 21 Oct 2024 11:14:07 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20763805
- current block number: 20763805

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763805 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"]
      values.$pastUpgrades.0.1:
-        ["0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"]
+        "0x4566594bfb88df599197022433abb97bca60e2440a8440befa2d6d4eeb5bf167"
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.1.2:
+        ["0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"]
      values.$pastUpgrades.1.1:
-        ["0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"]
+        "0x96c9ee37516c6364471bcb425d12ab64dd1738936c45159e147828304afed9ff"
      values.$pastUpgrades.0.2:
+        ["0x727a91e8251A262A4ad5F2D5811c6cD862961759"]
      values.$pastUpgrades.0.1:
-        ["0x727a91e8251A262A4ad5F2D5811c6cD862961759"]
+        "0xc046607991072863d54134a45616c828b4e3773c03db24ac175061b7c8686971"
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.0.2:
+        ["0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"]
      values.$pastUpgrades.0.1:
-        ["0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"]
+        "0x356a647542cea792b4465f9e252049a0a338b054224787839dab296a67ef4589"
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.0.2:
+        ["0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"]
      values.$pastUpgrades.0.1:
-        ["0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"]
+        "0x38550f715e17517e66a485cef19071067b33a9907fad334e14e4f9b74ddf7fde"
    }
```

Generated with discovered.json: 0x20e3dfd1febf333ed6a2b3956888914202dcf287

# Diff at Wed, 16 Oct 2024 11:45:11 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20763805
- current block number: 20763805

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763805 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
+        "0xeC4Db0b5a1d70167034Da00e3D7Bc5B2CA05Fc77"
      issuedPermissions.1.via.0:
-        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.via.0:
-        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      roles:
-        ["Challenger","Guardian"]
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xCC61c26901E719B73273C1484e337cBAB84369EF","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xbA256039AEdaD407692D8Deb366308BE6Bb2515C","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.5.target:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.4.target:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.4.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.3.permission:
-        "upgrade"
+        "guard"
      receivedPermissions.3.via:
-        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.2.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.2.via:
-        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.2.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.target:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
+        "set and change address mappings."
      receivedPermissions.1.via:
+        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.0.permission:
-        "configure"
+        "challenge"
      receivedPermissions.0.target:
-        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
+        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
      receivedPermissions.0.description:
-        "set and change address mappings."
      receivedPermissions.0.via:
-        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0x28750b59d304e6ce7d3866eF9a0DbFBCfaE56A6E","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.via.0:
-        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

Generated with discovered.json: 0x7b05601a377487508bd2e7188f63e8bcf4123fd5

# Diff at Mon, 14 Oct 2024 10:59:46 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20763805
- current block number: 20763805

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763805 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xdc86a850f11dc2b5c0472a05d0e3c14f239baf2c3b1ab19631591b0827985380"]
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x0a47b6d41e108156a5ce873322c843aad6040edbe7cf3d7e3473abb4d01e7e44","0x5afa3e86b6524528383af0276ca7f40885c1eb2ae2e9932f65dabc6b58a99643"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b","0x6d9fd2364c536d73c3e3064034991a037e4e43313e72fb130782bf63ca586437"]
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x0a47b6d41e108156a5ce873322c843aad6040edbe7cf3d7e3473abb4d01e7e44","0xd7fe53899c31d6d8e73b6724694736dc3c3c4ebc8f4ddbe989fe9d3dba26692d"]
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31","0x9acaa683f4e228c0e24b38c1b79cf896a311a7b85c6f036e915d0fb8593a3ca5"]
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x0a47b6d41e108156a5ce873322c843aad6040edbe7cf3d7e3473abb4d01e7e44","0x66cdacb7ee63d044769108a364e635bea065ba30dc12d4e5ec83f8b90c228d3a"]
    }
```

Generated with discovered.json: 0x6444adfa8ab8cebaefc1bfd139eb7aa007363ea9

# Diff at Wed, 09 Oct 2024 13:11:14 GMT:

- chain: base
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20763805
- current block number: 20763805

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20763805 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x7bfe86d38551a675cb584d7730ff722e714e9da9

# Diff at Mon, 07 Oct 2024 16:03:05 GMT:

- chain: base
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@7c3e632caf56b943789c1bfa1021d4f65d503045 block: 19927649
- current block number: 20763805

## Description

Config related (discoveryDrivenData).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19927649 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      directlyReceivedPermissions.3.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.via.0:
-        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
      template:
+        "opstack/SystemConfig"
      descriptions:
+        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      fieldMeta:
+        {"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      template:
+        "opstack/L1CrossDomainMessenger"
      descriptions:
+        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      categories:
+        ["Core"]
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      roles.1:
+        "Guardian"
      roles.0:
-        "Guardian"
+        "Challenger"
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0xCC61c26901E719B73273C1484e337cBAB84369EF","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.4.target:
-        "0xCC61c26901E719B73273C1484e337cBAB84369EF"
+        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      receivedPermissions.4.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
      receivedPermissions.3.target:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
+        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
      receivedPermissions.2.target:
-        "0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
      receivedPermissions.1.permission:
-        "upgrade"
+        "configure"
      receivedPermissions.1.via:
-        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      receivedPermissions.1.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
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
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      template:
+        "opstack/L2OutputOracle"
      descriptions:
+        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
    }
```

Generated with discovered.json: 0x37587e71382dd1e5ca9d841ff7eb94c50ff3fcb6

# Diff at Tue, 01 Oct 2024 11:13:25 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 19927649
- current block number: 19927649

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19927649 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-05T23:11:37.000Z",["0x34E6305Fe21a0Ed945177dcD36D7E6084F9f1BcC"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-05T23:10:15.000Z",["0x727a91e8251A262A4ad5F2D5811c6cD862961759"]],["2024-03-05T23:12:19.000Z",["0xb079375dDB17FaBae0F3Ed6B9950f6cD626cE2a3"]]]
      values.$upgradeCount:
+        2
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades:
+        [["2024-03-05T23:12:45.000Z",["0x1D9e8EcF1b3D0e773c2dE9f9B864d38322e5adb9"]]]
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-05T23:12:33.000Z",["0xA39D53FCa52Efe9a034D1EC61E30151621F9b945"]]]
    }
```

Generated with discovered.json: 0x7b2e62e4308a06a63048c582ee71da2354b9aeec

# Diff at Wed, 18 Sep 2024 07:30:56 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6e2d68b26301ad9eaaf8acc0e8b480482b8cc712 block: 15661242
- current block number: 19927649

## Description

Shape related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      template:
+        "opstack/OptimismPortal"
      descriptions:
+        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      roles:
+        ["Guardian"]
    }
```

Generated with discovered.json: 0x901e7495e893d7530117a915b119450806557380

# Diff at Sun, 08 Sep 2024 17:20:01 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"configure","target":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[]}]
      receivedPermissions:
-        [{"permission":"configure","target":"0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"},{"permission":"upgrade","target":"0x52c901666Cfc8AeE9b46A3b7C101688351529B37"},{"permission":"upgrade","target":"0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"},{"permission":"upgrade","target":"0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"},{"permission":"upgrade","target":"0xCC61c26901E719B73273C1484e337cBAB84369EF"}]
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"},{"permission":"upgrade","target":"0x52c901666Cfc8AeE9b46A3b7C101688351529B37"},{"permission":"upgrade","target":"0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E"},{"permission":"upgrade","target":"0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"},{"permission":"upgrade","target":"0xCC61c26901E719B73273C1484e337cBAB84369EF"}]
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0:
+        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0:
+        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0:
+        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0x25aBB510386A658c622280f488844BD3b485DC32, inheriting its permissions."]
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0xCC61c26901E719B73273C1484e337cBAB84369EF","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0xbA256039AEdaD407692D8Deb366308BE6Bb2515C","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x52c901666Cfc8AeE9b46A3b7C101688351529B37","via":[{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]}
      receivedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"
      receivedPermissions.0.via:
+        [{"address":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x25aBB510386A658c622280f488844BD3b485DC32"}]
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0:
+        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x25aBB510386A658c622280f488844BD3b485DC32"
+        "0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104"
      issuedPermissions.0.via.0:
+        {"address":"0x25aBB510386A658c622280f488844BD3b485DC32","delay":0}
    }
```

Generated with discovered.json: 0xd7a79cbecce20001566e438856473596f747cc95

# Diff at Fri, 30 Aug 2024 08:17:23 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      receivedPermissions.4.via:
-        []
      receivedPermissions.3.via:
-        []
      receivedPermissions.2.via:
-        []
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: It can act on behalf of 0x25aBB510386A658c622280f488844BD3b485DC32, inheriting its permissions.
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x8bbe4fe3f43fc4235577f3fe243ae729e5d91d88

# Diff at Fri, 23 Aug 2024 09:57:42 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xcff758436dc5b5c007a522685e14cd7640226511

# Diff at Wed, 21 Aug 2024 10:08:02 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x52c901666Cfc8AeE9b46A3b7C101688351529B37","0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","0xCC61c26901E719B73273C1484e337cBAB84369EF","0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"],"configure":["0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104","via":[]}]
      receivedPermissions:
+        [{"permission":"configure","target":"0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668","via":[]},{"permission":"upgrade","target":"0x52c901666Cfc8AeE9b46A3b7C101688351529B37","via":[]},{"permission":"upgrade","target":"0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","via":[]},{"permission":"upgrade","target":"0xbA256039AEdaD407692D8Deb366308BE6Bb2515C","via":[]},{"permission":"upgrade","target":"0xCC61c26901E719B73273C1484e337cBAB84369EF","via":[]}]
    }
```

```diff
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x25aBB510386A658c622280f488844BD3b485DC32","via":[]}]
    }
```

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x25aBB510386A658c622280f488844BD3b485DC32","via":[]}]
    }
```

```diff
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x25aBB510386A658c622280f488844BD3b485DC32","via":[]}]
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: It can act on behalf of 0x25aBB510386A658c622280f488844BD3b485DC32, inheriting its permissions.
      assignedPermissions:
-        {"configure":["0x25aBB510386A658c622280f488844BD3b485DC32"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x25aBB510386A658c622280f488844BD3b485DC32","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x25aBB510386A658c622280f488844BD3b485DC32","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x25aBB510386A658c622280f488844BD3b485DC32","via":[]}]
    }
```

Generated with discovered.json: 0x6710ac5371dd31aa8f50608cf458e3a3adf96a0c

# Diff at Fri, 09 Aug 2024 12:04:10 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      assignedPermissions.upgrade.3:
-        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
+        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
      assignedPermissions.upgrade.0:
-        "0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"
+        "0x52c901666Cfc8AeE9b46A3b7C101688351529B37"
    }
```

Generated with discovered.json: 0xdb8ac947564f70b1ef58373ba56b00ee46657737

# Diff at Fri, 09 Aug 2024 10:14:09 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x52c901666Cfc8AeE9b46A3b7C101688351529B37","0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","0xCC61c26901E719B73273C1484e337cBAB84369EF","0xbA256039AEdaD407692D8Deb366308BE6Bb2515C"]
      assignedPermissions.owner:
-        ["0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"]
      assignedPermissions.upgrade:
+        ["0xbA256039AEdaD407692D8Deb366308BE6Bb2515C","0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E","0xCC61c26901E719B73273C1484e337cBAB84369EF","0x52c901666Cfc8AeE9b46A3b7C101688351529B37"]
      assignedPermissions.configure:
+        ["0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668"]
    }
```

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: It can act on behalf of 0x25aBB510386A658c622280f488844BD3b485DC32, inheriting its permissions.
      assignedPermissions.owner:
-        ["0x25aBB510386A658c622280f488844BD3b485DC32"]
      assignedPermissions.configure:
+        ["0x25aBB510386A658c622280f488844BD3b485DC32"]
      values.$multisigThreshold:
-        "3 of 5 (60%)"
      values.getOwners:
-        ["0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe","0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f","0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038","0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C","0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"]
      values.getThreshold:
-        3
      values.$members:
+        ["0x4D8007a0E9f293e62E2b0F43C6Cf4C4B9e135BAe","0x3840f487A17A41100DD1Bf0946c34f132a57Fd5f","0xa0C600a6e85bf225958FFAcC70B5FDDF9A059038","0xefCf0c8faFB425997870f845e26fC6cA6EE6dD5C","0xa4000bDD2bB92ce6750b31F1eeda47Bd1cB8e6e4"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xb955e8fb34fbf6d31fb982960afcb1f6897603f9

# Diff at Thu, 18 Jul 2024 10:35:09 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 15661242
- current block number: 15661242

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 15661242 (main branch discovery), not current.

```diff
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104) {
    +++ description: None
      descriptions:
+        ["It can act on behalf of 0x25aBB510386A658c622280f488844BD3b485DC32, inheriting its permissions."]
    }
```

Generated with discovered.json: 0x992cf31c5a0e43c61f9e58b150539897a2eeb6e1

# Diff at Tue, 11 Jun 2024 13:17:38 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4b482f34b787e8546115b599d38d66643fc47a24 block: 12893975
- current block number: 15661242

## Description

Provide description of changes. This section will be preserved.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 12893975 (main branch discovery), not current.

```diff
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37) {
    +++ description: None
      values.resourceConfig:
-        [20000000,10,8,1000000000,1000000,"340282366920938463463374607431768211455"]
+        {"maxResourceLimit":20000000,"elasticityMultiplier":10,"baseFeeMaxChangeDenominator":8,"minimumBaseFee":1000000000,"systemTxMaxGas":1000000,"maximumBaseFee":"340282366920938463463374607431768211455"}
    }
```

Generated with discovered.json: 0x25698f6aa8b455f39fab9dd5b810ec5ebe52c1ec

# Diff at Fri, 05 Apr 2024 09:13:03 GMT:

- chain: base
- author: sekuba (<sekuba@users.noreply.github.com>)
- current block number: 12759508

## Description

Standard OP Stack with no significant diff.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (0x25aBB510386A658c622280f488844BD3b485DC32)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x31f09c4a4151EeBB1c0Ac10003bF3b06f4Aa5668)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x52c901666Cfc8AeE9b46A3b7C101688351529B37)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x727a91e8251A262A4ad5F2D5811c6cD862961759)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x752BE2A1c6DBe40884D7851CDC58c9cA54DCBD3E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StackMultisig (0x7dCe2FEE5e30EFf298cD3d9B92649f00EBDfc104)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xbA256039AEdaD407692D8Deb366308BE6Bb2515C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xCC61c26901E719B73273C1484e337cBAB84369EF)
    +++ description: None
```

