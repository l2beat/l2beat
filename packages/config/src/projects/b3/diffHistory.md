Generated with discovered.json: 0x34cdcad6f91b7524403272747e307ae1983fbb3e

# Diff at Fri, 04 Dec 2026 11:27:39 GMT:

- id: 94824ae2
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@1592265b6835d314c7a8bab42453ffec48c63ba8 block: 1782746440
- current timestamp: 1782746440

## Description

List address fields the permission model does not read (unknownControl.unaccountedFields).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746440 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A) [global/ProxyAdmin] {
    +++ description: None
      unknownControl:
+        {"unaccountedFields":["addressManager"]}
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      unknownControl:
+        {"unaccountedFields":["OTHER_MESSENGER","PORTAL","ResolvedDelegateProxy_addressManager","otherMessenger","portal","superchainConfig","systemConfig"]}
    }
```

```diff
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      unknownControl:
+        {"unaccountedFields":["l2Oracle","l2Sender","superchainConfig","systemConfig"]}
    }
```

```diff
    contract L1ERC721Bridge (base:0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","messenger","otherBridge","superchainConfig"]}
    }
```

```diff
    contract L1StandardBridge (base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      unknownControl:
+        {"unaccountedFields":["MESSENGER","OTHER_BRIDGE","l2TokenBridge","messenger","otherBridge","superchainConfig","systemConfig"]}
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      unknownControl:
+        {"unaccountedFields":["BRIDGE","bridge"]}
    }
```

```diff
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      unknownControl:
+        {"unaccountedFields":["batchInbox","disputeGameFactory","gasPayingToken","l1CrossDomainMessenger","l1ERC721Bridge","l1StandardBridge","optimismMintableERC20Factory","optimismPortal","sequencerInbox","unsafeBlockSigner"]}
    }
```

Generated with discovered.json: 0x316fcac30998171185947446eb269031ea242faa

# Diff at Fri, 16 Oct 2026 09:37:44 GMT:

- id: b280cde5
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1782746440
- current timestamp: 1782746440

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746440 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) [opstack/SystemConfig] {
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
    contract AddressManager (base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xd86bcae62d7db0fcc496865a477db86e8309fa65

# Diff at Wed, 23 Sep 2026 05:45:25 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1782746440
- current timestamp: 1782746440

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746440 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
      directlyReceivedPermissions.5.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract B3Multisig (base:0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5.role:
-        ".$admin"
+        "admin"
      receivedPermissions.5.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) [opstack/L1CrossDomainMessenger] {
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
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) [opstack/OptimismPortal] {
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
    contract L1StandardBridge (base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) [opstack/L1StandardBridge] {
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
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) [opstack/SystemConfig] {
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
    contract AddressManager (base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x2b64c87bdff837e5a964e07a0af91bc658947c6f

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1782746440
- current timestamp: 1782746440

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746440 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) [opstack/L1CrossDomainMessenger] {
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
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1StandardBridge (base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) [opstack/L1StandardBridge] {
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
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) [opstack/SystemConfig] {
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

Generated with discovered.json: 0x7564d1aa9514fa0536c0e3f99e1226367ca0c4d2

# Diff at Fri, 18 Sep 2026 10:24:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1782746440
- current timestamp: 1782746440

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782746440 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract L2OutputOracle (base:0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract L1StandardBridge (base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) [opstack/SystemConfig] {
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
    contract AddressManager (base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (base:0xe736142a3e957660cBae61AC4bD61e5b65635140) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xe31f7ae49ca1d457ae754457141efa52183a858a

# Diff at Mon, 29 Jun 2026 15:22:35 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1771857552
- current timestamp: 1782746440

## Description

Caldera Multisig 2 (shared with ham, syndicateframe): one signer removed, one rotated. Threshold 3/6 → 3/5.

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "base:0xEC114946E7213d113c9B9481028271B5E9e09371"
      values.$members.1:
-        "base:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
+        "base:0xFcB26a1DbFafF84b91f1b7D9026DA63007b88D3c"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x4341d2f7bbd5f9e2a06ec051478ae1a9daf8e2ea

# Diff at Tue, 09 Jun 2026 12:43:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1771857552
- current timestamp: 1771857552

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771857552 (main branch discovery), not current.

```diff
    EOA  (base:0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794","role":".guardian"}
      receivedPermissions.1.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.1.from:
-        "base:0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      receivedPermissions.1.permission:
-        "guard"
+        "interact"
      receivedPermissions.2:
+        {"permission":"interact","from":"base:0xe736142a3e957660cBae61AC4bD61e5b65635140","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

```diff
    EOA  (base:0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d) {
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
    EOA  (base:0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff) {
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

Generated with discovered.json: 0x387743559e07a7d0321c5c01921b72b95a2c1703

# Diff at Fri, 08 May 2026 07:51:07 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1771857552
- current timestamp: 1771857552

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771857552 (main branch discovery), not current.

```diff
    contract B3Multisig (base:0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x6bee26e08bb3e482693649b598e8c0423de9025ebebdc773e9a2f9aa6f362478"
+        "0x96785d7bfc102ca5008d9c4af7edfdce509f5f73c3b0779a902afc7725a0b633"
    }
```

```diff
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0x268c4512b5cec8430ffcee3078214e3356c1983d934c7fc35982efd9e197dda3"
+        "0xf28054b5c17d120d35afd0c7409270f5f47f6fa8970c160846a4a45b06e0ef00"
    }
```

```diff
    contract L1ERC721Bridge (base:0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x213ec4c2cba8ee3e5261dea43660185830da2ba624da6cd1bcd3c342732b576e"
+        "0xd0dd332a2d8a1744ff5624e4887d8066eff715d8d942a81e754ccc7dc10a59e6"
    }
```

```diff
    contract L2OutputOracle (base:0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
    }
```

```diff
    contract L1StandardBridge (base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x820ad9099a42cd2ff75db54e775ccd8dc8cd7e806ced5e4e2a0db4d047133cdd"
+        "0x8e88c32f990f66bf61e299ebc07f488ebda50da99f63d3535991138ffbf24d38"
    }
```

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
    }
```

```diff
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
+        "0xf8af5fdaaf16ec345343ad2eabe18d487adc66afd28888f82f5a8535f6ea3fc2"
    }
```

```diff
    contract SuperchainConfig (base:0xe736142a3e957660cBae61AC4bD61e5b65635140) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
    }
```

Generated with discovered.json: 0x07af5e14a1ca9ddd6dc3170a911e5bf2a2a3ed08

# Diff at Tue, 05 May 2026 10:21:59 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1771857552
- current timestamp: 1771857552

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771857552 (main branch discovery), not current.

```diff
    contract ProxyAdmin (base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
    +++ description: None
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract B3Multisig (base:0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      deployerAddress:
+        "base:0xd5F1e5a466C154f46670EedffbC671CFD01c7f76"
    }
```

```diff
    contract L1CrossDomainMessenger (base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract OptimismPortal (base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract L1ERC721Bridge (base:0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract L2OutputOracle (base:0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract L1StandardBridge (base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      deployerAddress:
+        "base:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
    }
```

```diff
    contract OptimismMintableERC20Factory (base:0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract AddressManager (base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

```diff
    contract SuperchainConfig (base:0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "base:0xf511a0f2Ac31b041Ae853CEAddA81012A3366ccb"
    }
```

Generated with discovered.json: 0xd3e68d4b47dead09f4ad60d2ddaefe329eed3aa0

# Diff at Mon, 23 Feb 2026 14:40:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@223ad9100b05447b13e88b350a283f0fcdd967a4 block: 1771495900
- current timestamp: 1771857552

## Description

Caldera signer rotation: one member removed from Caldera Multisig 2 and threshold increased from 2 to 3, changing from "2 of 7 (29%)" to "3 of 6 (50%)".

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      values.$members.4:
-        "base:0xe62a4A1e6D237d6fc40d88F819D5cE580a996A6b"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 7 (29%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0xdb474c11fb5b60f86be269a879a790ab615773b4

# Diff at Thu, 19 Feb 2026 10:12:45 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@2b96f087639b90912cc82e06e34e7b0beefda5ab block: 1770993136
- current timestamp: 1771495900

## Description

One member removed from the Caldera Multisig 2, reducing signers from 8 to 7. Threshold remains at 2.

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      values.$members.4:
-        "base:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.multisigThreshold:
-        "2 of 8 (25%)"
+        "2 of 7 (29%)"
    }
```

Generated with discovered.json: 0x8eb1c71fc5229c00dda64e88f61ae6496d961ef9

# Diff at Fri, 13 Feb 2026 14:33:22 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@e1a04313e06de62db68bde894bcda2e7a6630a45 block: 1770736053
- current timestamp: 1770993136

## Description

Caldera Multisig 2: One signer rotated - member at position 5 removed, new member added at position 0.

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      values.$members.0:
+        "base:0xEC114946E7213d113c9B9481028271B5E9e09371"
      values.$members.5:
-        "base:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
    }
```

Generated with discovered.json: 0x7cf57a7eb8633bf539cc3684e4356bdbbcd7f3a8

# Diff at Tue, 10 Feb 2026 15:08:39 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f50179f538296b663a83471c3dbf59e9be12a4a3 block: 1758875688
- current timestamp: 1770736053

## Description

Two new members added to Caldera Multisig 2, threshold changed from 2 of 6 to 2 of 8.

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      values.$members.0:
+        "base:0xbCDb12b7a5bDe037e342a6BE7fd5582b9D93C232"
      values.$members.1:
+        "base:0x62ea938a30826c8794C8B8BbA775B91cAE3B849A"
      values.multisigThreshold:
-        "2 of 6 (33%)"
+        "2 of 8 (25%)"
    }
```

Generated with discovered.json: 0xbde48e94552719f6150f9d31a4591899a235af24

# Diff at Tue, 04 Nov 2025 11:32:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1758875688
- current timestamp: 1758875688

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758875688 (main branch discovery), not current.

```diff
    contract SystemConfig (base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x8594410431f0c8cc86d641b9954c3ad91e81fecc79f25ec8d62b294c44201533"
+        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
    }
```

Generated with discovered.json: 0x995d002c0b4b4b2ca039c6e2d9246e7c35f70fe9

# Diff at Fri, 26 Sep 2025 08:35:56 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@331e0b266e6f6c50461cccad15ef48f094014214 block: 1757661407
- current timestamp: 1758875688

## Description

Caldera multisig threshold change.

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      values.$members.0:
+        "base:0x9e14B1baFCEB80B67934aBE4fB00a7291aCfBcD0"
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "2 of 6 (33%)"
    }
```

Generated with discovered.json: 0x83f9217c3d4927f1fa5f384be4a230e674dedff2

# Diff at Fri, 12 Sep 2025 07:18:36 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@b19dd572d1bb478c9bacfee5598e38f6eee363a0 block: 1747235189
- current timestamp: 1757661407

## Description

multisig change.

## Watched changes

```diff
    contract Caldera Multisig 2 (base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      values.$members.0:
+        "base:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.$members.1:
+        "base:0xe62a4A1e6D237d6fc40d88F819D5cE580a996A6b"
      values.$members.0:
-        "base:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "base:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0xf69f46d0d600293569ae43d21f6e8e19a9d81b22

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x13a19882ad2fbdb74a9104e1cc836015b3aa06d4

# Diff at Mon, 14 Jul 2025 12:44:25 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 30222921
- current block number: 30222921

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222921 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "base:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
    +++ description: None
      address:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.addressManager:
-        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
+        "base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
      values.owner:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
+        "base:0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      implementationNames.0x102e24084a003feEbe57B536a3B4E29eD6AC855A:
-        "ProxyAdmin"
      implementationNames.base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A) {
    +++ description: None
      address:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "base:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      address:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
+        "base:0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0xb8468fbf63dfbbb62e79b0B890849Fe55Fd09Ef2"
+        "base:0xb8468fbf63dfbbb62e79b0B890849Fe55Fd09Ef2"
      values.$members.1:
-        "0xb268354DC49Cf984306ba8bdcB7c0b1a95f31901"
+        "base:0xb268354DC49Cf984306ba8bdcB7c0b1a95f31901"
      values.$members.2:
-        "0x7B5B1d9d8a51461208a59FAa4c7E58624bB7f02D"
+        "base:0x7B5B1d9d8a51461208a59FAa4c7E58624bB7f02D"
      values.$members.3:
-        "0x28C0a3F0DCE25Cf013Dc86ce1AaDccB8B0758d93"
+        "base:0x28C0a3F0DCE25Cf013Dc86ce1AaDccB8B0758d93"
      values.$members.4:
-        "0x5A17352926d9681990D08771804287c2577e11C7"
+        "base:0x5A17352926d9681990D08771804287c2577e11C7"
      implementationNames.0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.base:0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce:
+        "GnosisSafeProxy"
      implementationNames.base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A) {
    +++ description: None
      address:
-        "0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A"
+        "base:0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A"
    }
```

```diff
    EOA  (0x28C0a3F0DCE25Cf013Dc86ce1AaDccB8B0758d93) {
    +++ description: None
      address:
-        "0x28C0a3F0DCE25Cf013Dc86ce1AaDccB8B0758d93"
+        "base:0x28C0a3F0DCE25Cf013Dc86ce1AaDccB8B0758d93"
    }
```

```diff
    EOA Caldera (0x356000Cec4fC967f8FC372381D983426760A0391) {
    +++ description: None
      address:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "base:0x356000Cec4fC967f8FC372381D983426760A0391"
    }
```

```diff
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
+        "base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0xce1E945A3426f0521eB9D1Ccc63D6d204bC49D40"
+        "base:0xce1E945A3426f0521eB9D1Ccc63D6d204bC49D40"
      values.$pastUpgrades.0.2.0:
-        "0xce1E945A3426f0521eB9D1Ccc63D6d204bC49D40"
+        "base:0xce1E945A3426f0521eB9D1Ccc63D6d204bC49D40"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
+        "base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      values.PORTAL:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
+        "base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      values.ResolvedDelegateProxy_addressManager:
-        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
+        "base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
      values.superchainConfig:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "base:0xe736142a3e957660cBae61AC4bD61e5b65635140"
      values.systemConfig:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
+        "base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      implementationNames.0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867:
-        "ResolvedDelegateProxy"
      implementationNames.0xce1E945A3426f0521eB9D1Ccc63D6d204bC49D40:
-        "L1CrossDomainMessenger"
      implementationNames.base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867:
+        "ResolvedDelegateProxy"
      implementationNames.base:0xce1E945A3426f0521eB9D1Ccc63D6d204bC49D40:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
+        "base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0x602267995C801D85b4b854817D0a2231f64C3D7D"
+        "base:0x602267995C801D85b4b854817D0a2231f64C3D7D"
      values.$pastUpgrades.0.2.0:
-        "0x602267995C801D85b4b854817D0a2231f64C3D7D"
+        "base:0x602267995C801D85b4b854817D0a2231f64C3D7D"
      values.guardian:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
+        "base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      values.l2Oracle:
-        "0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
+        "base:0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "base:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "base:0xe736142a3e957660cBae61AC4bD61e5b65635140"
      values.systemConfig:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
+        "base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      implementationNames.0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794:
-        "Proxy"
      implementationNames.0x602267995C801D85b4b854817D0a2231f64C3D7D:
-        "OptimismPortal"
      implementationNames.base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794:
+        "Proxy"
      implementationNames.base:0x602267995C801D85b4b854817D0a2231f64C3D7D:
+        "OptimismPortal"
    }
```

```diff
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
+        "base:0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0xd2227e78ee343a0d6166B4Bd5a18Ebb286c8Cc05"
+        "base:0xd2227e78ee343a0d6166B4Bd5a18Ebb286c8Cc05"
      values.$pastUpgrades.0.2.0:
-        "0xd2227e78ee343a0d6166B4Bd5a18Ebb286c8Cc05"
+        "base:0xd2227e78ee343a0d6166B4Bd5a18Ebb286c8Cc05"
      values.messenger:
-        "0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
+        "base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
      values.MESSENGER:
-        "0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
+        "base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "base:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "base:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "base:0xe736142a3e957660cBae61AC4bD61e5b65635140"
      implementationNames.0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A:
-        "Proxy"
      implementationNames.0xd2227e78ee343a0d6166B4Bd5a18Ebb286c8Cc05:
-        "L1ERC721Bridge"
      implementationNames.base:0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A:
+        "Proxy"
      implementationNames.base:0xd2227e78ee343a0d6166B4Bd5a18Ebb286c8Cc05:
+        "L1ERC721Bridge"
    }
```

```diff
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
+        "base:0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0x0167E10be3293266c7F0f1b42E1a8906E638d0cb"
+        "base:0x0167E10be3293266c7F0f1b42E1a8906E638d0cb"
      values.$pastUpgrades.0.2.0:
-        "0x0167E10be3293266c7F0f1b42E1a8906E638d0cb"
+        "base:0x0167E10be3293266c7F0f1b42E1a8906E638d0cb"
+++ severity: HIGH
      values.challenger:
-        "0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
+        "base:0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
      values.CHALLENGER:
-        "0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
+        "base:0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
+++ severity: HIGH
      values.proposer:
-        "0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
+        "base:0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
      values.PROPOSER:
-        "0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
+        "base:0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
      implementationNames.0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595:
-        "Proxy"
      implementationNames.0x0167E10be3293266c7F0f1b42E1a8906E638d0cb:
-        "L2OutputOracle"
      implementationNames.base:0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595:
+        "Proxy"
      implementationNames.base:0x0167E10be3293266c7F0f1b42E1a8906E638d0cb:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0x54bB68f8FE08Ff315DBe1A89265103ebcDcFfd39) {
    +++ description: None
      address:
-        "0x54bB68f8FE08Ff315DBe1A89265103ebcDcFfd39"
+        "base:0x54bB68f8FE08Ff315DBe1A89265103ebcDcFfd39"
    }
```

```diff
    EOA  (0x5A17352926d9681990D08771804287c2577e11C7) {
    +++ description: None
      address:
-        "0x5A17352926d9681990D08771804287c2577e11C7"
+        "base:0x5A17352926d9681990D08771804287c2577e11C7"
    }
```

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
+        "base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0x4bFC8d6bE2843626A1186bd6eEfAD1297650470a"
+        "base:0x4bFC8d6bE2843626A1186bd6eEfAD1297650470a"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
+        "base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
      values.MESSENGER:
-        "0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
+        "base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "base:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "base:0xe736142a3e957660cBae61AC4bD61e5b65635140"
      values.systemConfig:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
+        "base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      implementationNames.0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38:
-        "L1ChugSplashProxy"
      implementationNames.0x4bFC8d6bE2843626A1186bd6eEfAD1297650470a:
-        "L1StandardBridge"
      implementationNames.base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38:
+        "L1ChugSplashProxy"
      implementationNames.base:0x4bFC8d6bE2843626A1186bd6eEfAD1297650470a:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x7B5B1d9d8a51461208a59FAa4c7E58624bB7f02D) {
    +++ description: None
      address:
-        "0x7B5B1d9d8a51461208a59FAa4c7E58624bB7f02D"
+        "base:0x7B5B1d9d8a51461208a59FAa4c7E58624bB7f02D"
    }
```

```diff
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      address:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
+        "base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "base:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
      values.$members.1:
-        "0x356000Cec4fC967f8FC372381D983426760A0391"
+        "base:0x356000Cec4fC967f8FC372381D983426760A0391"
      values.$members.2:
-        "0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
+        "base:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      implementationNames.0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d:
+        "GnosisSafeProxy"
      implementationNames.base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
+        "base:0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0xb482529Ce853b8a883db28D53190FCcf44AEbF09"
+        "base:0xb482529Ce853b8a883db28D53190FCcf44AEbF09"
      values.$pastUpgrades.0.2.0:
-        "0xb482529Ce853b8a883db28D53190FCcf44AEbF09"
+        "base:0xb482529Ce853b8a883db28D53190FCcf44AEbF09"
      values.bridge:
-        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
+        "base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      values.BRIDGE:
-        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
+        "base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      implementationNames.0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06:
-        "Proxy"
      implementationNames.0xb482529Ce853b8a883db28D53190FCcf44AEbF09:
-        "OptimismMintableERC20Factory"
      implementationNames.base:0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06:
+        "Proxy"
      implementationNames.base:0xb482529Ce853b8a883db28D53190FCcf44AEbF09:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d) {
    +++ description: None
      address:
-        "0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
+        "base:0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
    }
```

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
+        "base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0x14f5488aE20C2B591CD36D2Aa3Bc28442ed6d71a"
+        "base:0x14f5488aE20C2B591CD36D2Aa3Bc28442ed6d71a"
      values.$pastUpgrades.0.2.0:
-        "0x14f5488aE20C2B591CD36D2Aa3Bc28442ed6d71a"
+        "base:0x14f5488aE20C2B591CD36D2Aa3Bc28442ed6d71a"
      values.batcherHash:
-        "0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A"
+        "base:0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A"
      values.batchInbox:
-        "0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8"
+        "base:0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8"
      values.disputeGameFactory:
-        "0xadA565Abc1Fe7358259c22dd0A7372229d943388"
+        "base:0xadA565Abc1Fe7358259c22dd0A7372229d943388"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "base:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
+        "base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867"
      values.l1ERC721Bridge:
-        "0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
+        "base:0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
      values.l1StandardBridge:
-        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
+        "base:0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      values.optimismMintableERC20Factory:
-        "0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
+        "base:0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
      values.optimismPortal:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
+        "base:0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      values.owner:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
+        "base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      values.sequencerInbox:
-        "0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8"
+        "base:0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8"
      values.unsafeBlockSigner:
-        "0x54bB68f8FE08Ff315DBe1A89265103ebcDcFfd39"
+        "base:0x54bB68f8FE08Ff315DBe1A89265103ebcDcFfd39"
      implementationNames.0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad:
-        "Proxy"
      implementationNames.0x14f5488aE20C2B591CD36D2Aa3Bc28442ed6d71a:
-        "SystemConfig"
      implementationNames.base:0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad:
+        "Proxy"
      implementationNames.base:0x14f5488aE20C2B591CD36D2Aa3Bc28442ed6d71a:
+        "SystemConfig"
    }
```

```diff
    EOA  (0xb268354DC49Cf984306ba8bdcB7c0b1a95f31901) {
    +++ description: None
      address:
-        "0xb268354DC49Cf984306ba8bdcB7c0b1a95f31901"
+        "base:0xb268354DC49Cf984306ba8bdcB7c0b1a95f31901"
    }
```

```diff
    EOA  (0xb8468fbf63dfbbb62e79b0B890849Fe55Fd09Ef2) {
    +++ description: None
      address:
-        "0xb8468fbf63dfbbb62e79b0B890849Fe55Fd09Ef2"
+        "base:0xb8468fbf63dfbbb62e79b0B890849Fe55Fd09Ef2"
    }
```

```diff
    EOA  (0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9) {
    +++ description: None
      address:
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "base:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
    }
```

```diff
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
+        "base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
      values.owner:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      implementationNames.0xd79005b0f06b2C518893d2Ba31f94429e555b6b1:
-        "AddressManager"
      implementationNames.base:0xd79005b0f06b2C518893d2Ba31f94429e555b6b1:
+        "AddressManager"
    }
```

```diff
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "base:0xe736142a3e957660cBae61AC4bD61e5b65635140"
      values.$admin:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
+        "base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      values.$implementation:
-        "0xAd41C2437Cb1327149e4e635caCE7c74d408be98"
+        "base:0xAd41C2437Cb1327149e4e635caCE7c74d408be98"
      values.$pastUpgrades.0.2.0:
-        "0xAd41C2437Cb1327149e4e635caCE7c74d408be98"
+        "base:0xAd41C2437Cb1327149e4e635caCE7c74d408be98"
      values.guardian:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
+        "base:0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      implementationNames.0xe736142a3e957660cBae61AC4bD61e5b65635140:
-        "Proxy"
      implementationNames.0xAd41C2437Cb1327149e4e635caCE7c74d408be98:
-        "SuperchainConfig"
      implementationNames.base:0xe736142a3e957660cBae61AC4bD61e5b65635140:
+        "Proxy"
      implementationNames.base:0xAd41C2437Cb1327149e4e635caCE7c74d408be98:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff) {
    +++ description: None
      address:
-        "0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
+        "base:0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
    }
```

```diff
    EOA  (0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8) {
    +++ description: None
      address:
-        "0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8"
+        "base:0xFc536AB2Cc1e784Ae181ca8A23b3E9C828B934A8"
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

Generated with discovered.json: 0x964367f53a063a6c1794b5ff6de077eed57e2808

# Diff at Mon, 14 Jul 2025 08:02:43 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 30222921
- current block number: 30222921

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222921 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0xcd1cc19be8e8afdc4c771f0ca1db1d80e3055be7

# Diff at Mon, 16 Jun 2025 08:41:24 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 30222921
- current block number: 30222921

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222921 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867","role":"admin"}
    }
```

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"upgrade","from":"base:0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867","role":"admin","via":[{"address":"base:0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}
    }
```

```diff
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
    }
```

Generated with discovered.json: 0xea73b6bf59858250e4e46768bd9606511f3d0a5a

# Diff at Fri, 30 May 2025 07:19:45 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 30222921
- current block number: 30222921

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222921 (main branch discovery), not current.

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xee3aa99f10e2a8eab0e84a1a669a640d97b96c45

# Diff at Fri, 23 May 2025 09:41:13 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 30222921
- current block number: 30222921

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 30222921 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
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
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.role:
+        "admin"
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
    EOA  (0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.permission:
-        "interact"
+        "guard"
      receivedPermissions.1.from:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
+        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
      receivedPermissions.0.from:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"challenge","from":"0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595","role":".CHALLENGER"}
      receivedPermissions.0.role:
+        ".challenger"
    }
```

Generated with discovered.json: 0x58a9698dc7a56f46cb2e2193437737cfdb727766

# Diff at Tue, 29 Apr 2025 08:19:22 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 28782094
- current block number: 28782094

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 28782094 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d","via":[]},{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff","via":[]},{"permission":"propose","to":"0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d","via":[]},{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A","via":[]},{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","description":"set and change address mappings.","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

```diff
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d","via":[]},{"permission":"upgrade","to":"0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce","via":[{"address":"0x102e24084a003feEbe57B536a3B4E29eD6AC855A"}]}]
    }
```

Generated with discovered.json: 0x9711a9b370f2de29aed1c6ca0606b9c9e9eae9e4

# Diff at Fri, 11 Apr 2025 06:39:07 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a946e9842245b891a11dfd66e5a103281bde27da block: 27584106
- current block number: 28782094

## Description

fee increase.

## Watched changes

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.basefeeScalar:
-        4175613
+        25053678
    }
```

Generated with discovered.json: 0xf7250eb41f7cd91e94c6fb942897f215d13a0e20

# Diff at Thu, 27 Mar 2025 11:16:03 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 27584106
- current block number: 27584106

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27584106 (main branch discovery), not current.

```diff
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x00168979a56136af8d129d795a0967ef33d3ae77

# Diff at Wed, 19 Mar 2025 13:06:14 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 27584106
- current block number: 27584106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27584106 (main branch discovery), not current.

```diff
    contract undefined (0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xb8ca6451bbaccf4b5c447a93f8ae851675c6f6e6

# Diff at Fri, 14 Mar 2025 13:06:25 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a22da884d1a9470186e80799bc96392136af1fbe block: 27417923
- current block number: 27584106

## Description

Provide description of changes. This section will be preserved.

## Watched changes

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      values.$members.8:
-        "0x03A0080CA69B333F2a3697Eed806Bd8c31baCF8B"
      values.$members.7:
-        "0x8486C301D5719ADdf6AB789E92D24423c50a940D"
      values.$members.6:
-        "0xB6faDA40e4376D262e25068534df4788023Bb8A3"
      values.$members.5:
-        "0x34f1fb4c76019d83Eb287B56bAa5466Fc130A028"
      values.multisigThreshold:
-        "2 of 9 (22%)"
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0xc32873ffec167a282d70863fe8547e7c911c5682

# Diff at Mon, 10 Mar 2025 16:46:47 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 27283267
- current block number: 27417923

## Description

Base fee increase.

## Watched changes

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.basefeeScalar:
-        668098
+        4175613
    }
```

Generated with discovered.json: 0xa6a63cf64bb24804e470c0e4d1a239fb4e50cdb7

# Diff at Fri, 07 Mar 2025 13:58:14 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c5dbe2ef6b8273c834507deba40dda8a1affce55 block: 23224422
- current block number: 27283267

## Description

5 signers added to MS.

## Watched changes

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      values.$members.8:
+        "0x03A0080CA69B333F2a3697Eed806Bd8c31baCF8B"
      values.$members.7:
+        "0x8486C301D5719ADdf6AB789E92D24423c50a940D"
      values.$members.6:
+        "0xB6faDA40e4376D262e25068534df4788023Bb8A3"
      values.$members.5:
+        "0x34f1fb4c76019d83Eb287B56bAa5466Fc130A028"
      values.$members.4:
+        "0x5A17352926d9681990D08771804287c2577e11C7"
      values.$members.3:
-        "0x03A0080CA69B333F2a3697Eed806Bd8c31baCF8B"
+        "0x28C0a3F0DCE25Cf013Dc86ce1AaDccB8B0758d93"
      values.$members.2:
-        "0x8486C301D5719ADdf6AB789E92D24423c50a940D"
+        "0x7B5B1d9d8a51461208a59FAa4c7E58624bB7f02D"
      values.$members.1:
-        "0xB6faDA40e4376D262e25068534df4788023Bb8A3"
+        "0xb268354DC49Cf984306ba8bdcB7c0b1a95f31901"
      values.$members.0:
-        "0x34f1fb4c76019d83Eb287B56bAa5466Fc130A028"
+        "0xb8468fbf63dfbbb62e79b0B890849Fe55Fd09Ef2"
      values.multisigThreshold:
-        "2 of 4 (50%)"
+        "2 of 9 (22%)"
    }
```

Generated with discovered.json: 0xb4478a29150a3ff1b111b0eb3d9dc835cb686bec

# Diff at Tue, 04 Mar 2025 11:27:09 GMT:

- chain: base
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 23224422
- current block number: 23224422

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        true
      values.opStackDA.isUsingCelestia:
+        true
    }
```

Generated with discovered.json: 0x0a64fb23a618f9da5ae9321f5b5d474d6b836760

# Diff at Tue, 04 Mar 2025 10:40:31 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 23224422
- current block number: 23224422

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
    +++ description: None
      sinceBlock:
+        17793749
    }
```

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      sinceBlock:
+        18176861
    }
```

```diff
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        17793749
    }
```

```diff
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        17793749
    }
```

```diff
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        17793749
    }
```

```diff
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        17793749
    }
```

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        17793749
    }
```

```diff
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      sinceBlock:
+        14896961
    }
```

```diff
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        17793749
    }
```

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        17793749
    }
```

```diff
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        17793749
    }
```

```diff
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        17793749
    }
```

Generated with discovered.json: 0xfd4020e876bec86040cd30a13d1cad64b17a9bf8

# Diff at Wed, 26 Feb 2025 10:33:19 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 23224422
- current block number: 23224422

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

Generated with discovered.json: 0x04916262e0dd524052b9a887f7c020434a784a49

# Diff at Fri, 21 Feb 2025 14:12:58 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 23224422
- current block number: 23224422

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xf55d6718d4e270bb3ef032116ff221291fade3cd

# Diff at Fri, 21 Feb 2025 09:00:49 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 23224422
- current block number: 23224422

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      categories:
-        ["Gateways&Escrows"]
    }
```

```diff
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0xbe0bb745fe60a780eb7d304a46591ec96c98e546

# Diff at Mon, 10 Feb 2025 19:05:21 GMT:

- chain: base
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 23224422
- current block number: 23224422

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xf390cfa66e01a5d1f59bd1d5b7786b5c3278c816

# Diff at Tue, 04 Feb 2025 12:33:59 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 23224422
- current block number: 23224422

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.2.from:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
+        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      receivedPermissions.2.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.from:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
+        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      receivedPermissions.0.permission:
-        "configure"
+        "guard"
      receivedPermissions.0.from:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
+        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      receivedPermissions.0.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x636a75064d928f0af1bd549792fbc79561f54138

# Diff at Mon, 20 Jan 2025 11:10:36 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 23224422
- current block number: 23224422

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      directlyReceivedPermissions.7.from:
+        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      directlyReceivedPermissions.6.target:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      directlyReceivedPermissions.6.from:
+        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      directlyReceivedPermissions.5.target:
-        "0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
      directlyReceivedPermissions.5.from:
+        "0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
      directlyReceivedPermissions.4.target:
-        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      directlyReceivedPermissions.4.from:
+        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      directlyReceivedPermissions.3.target:
-        "0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
      directlyReceivedPermissions.3.from:
+        "0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
      directlyReceivedPermissions.2.target:
-        "0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
      directlyReceivedPermissions.2.from:
+        "0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
      directlyReceivedPermissions.1.target:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      directlyReceivedPermissions.1.from:
+        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      directlyReceivedPermissions.0.target:
-        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
      directlyReceivedPermissions.0.from:
+        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
    }
```

```diff
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce) {
    +++ description: None
      receivedPermissions.7.target:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      receivedPermissions.7.from:
+        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      receivedPermissions.6.target:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      receivedPermissions.6.from:
+        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      receivedPermissions.5.target:
-        "0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
      receivedPermissions.5.from:
+        "0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06"
      receivedPermissions.4.target:
-        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      receivedPermissions.4.from:
+        "0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38"
      receivedPermissions.3.target:
-        "0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
      receivedPermissions.3.from:
+        "0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595"
      receivedPermissions.2.target:
-        "0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
      receivedPermissions.2.from:
+        "0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A"
      receivedPermissions.1.target:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      receivedPermissions.1.from:
+        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      receivedPermissions.0.target:
-        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
      receivedPermissions.0.from:
+        "0xd79005b0f06b2C518893d2Ba31f94429e555b6b1"
      directlyReceivedPermissions.0.target:
-        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
      directlyReceivedPermissions.0.from:
+        "0x102e24084a003feEbe57B536a3B4E29eD6AC855A"
    }
```

```diff
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.target:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      issuedPermissions.0.to:
+        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
    }
```

```diff
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
    }
```

```diff
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.1.target:
-        "0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
      issuedPermissions.1.to:
+        "0x9c9Db06722b3E33fa356C7347f7fBe328a26Dc7d"
      issuedPermissions.0.target:
-        "0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
      issuedPermissions.0.to:
+        "0xEAC870005Fe175eEc9365502eAEb2A6f50De1eff"
    }
```

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d) {
    +++ description: None
      receivedPermissions.2.target:
-        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      receivedPermissions.2.from:
+        "0xe736142a3e957660cBae61AC4bD61e5b65635140"
      receivedPermissions.1.target:
-        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      receivedPermissions.1.from:
+        "0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794"
      receivedPermissions.0.target:
-        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
      receivedPermissions.0.from:
+        "0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions.0.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
    }
```

```diff
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.1.target:
-        "0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A"
      issuedPermissions.1.to:
+        "0x1af3F4e08a16B93ccBDF6887549697F17f9cf78A"
      issuedPermissions.0.target:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      issuedPermissions.0.to:
+        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce"
      issuedPermissions.0.target:
-        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
      issuedPermissions.0.to:
+        "0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d"
    }
```

Generated with discovered.json: 0x1d0076db9dc5079a9e7a6ae53fd3f0fa7fdade32

# Diff at Wed, 08 Jan 2025 09:09:25 GMT:

- chain: base
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 23224422
- current block number: 23224422

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 23224422 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x16cf8ae6def6f97184452fbcca60b2364c9d6b8a

# Diff at Tue, 03 Dec 2024 15:03:23 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 23224422

## Description

Initial discovery.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (0x102e24084a003feEbe57B536a3B4E29eD6AC855A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract B3Multisig (0x184d44C2DfB6d17C60B9Ca329b7B8630aea325Ce)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x39d484F0FC1b3bfAed7D54934FF5C8e5d47A6867)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x3a314A6a3c1470Bf2854960D3Ce9D2435c7Ba794)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x3D748542A3bb90952d90f99F3fbfDAD8B6756B0A)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x536cf1ABfD22E61a13753c0F08613aDdF4ca0595)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x769547a723783FCA36BAaf1ECcf9dfdbF6d09F38)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract Caldera Multisig 2 (0x87Ef0aB1189F76eBCaEe736A5EB8F639a8cF156d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x88Ac5Be224B0bA925A9CA73a4FAFbA171849ec06)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SystemConfig (0xA9Bc65Ff5A3106351fa92B04C91d505BcCd92Cad)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract AddressManager (0xd79005b0f06b2C518893d2Ba31f94429e555b6b1)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0xe736142a3e957660cBae61AC4bD61e5b65635140)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

