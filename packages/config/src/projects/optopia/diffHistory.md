Generated with discovered.json: 0xf8010a5e8e1753d9c6a9362d8bb3970ffabbfa36

# Diff at Mon, 14 Dec 2026 17:53:08 GMT:

- id: 47883859
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1768569941
- current timestamp: 1768569941

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768569941 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract ProxyAdmin (eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract Optopia Multisig (eth:0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismPortal (eth:0x39A90926306E11497EC5FE1C459910258B620edD) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract SuperchainConfig (eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC721Bridge (eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract L2OutputOracle (eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x43a76e9a967540c815a342fc9c709608ff896ea3

# Diff at Fri, 16 Oct 2026 09:37:49 GMT:

- id: facf67f6
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1768569941
- current timestamp: 1768569941

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768569941 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x72a21cdac0330120ab16a6a6cd8feac3f61f5df2

# Diff at Wed, 23 Sep 2026 05:48:10 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1768569941
- current timestamp: 1768569941

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768569941 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xb5cdeba050b0d5fed747efec2a9d555a5ed7bb2ec4261d47d68083a1bbe20e11"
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
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract ProxyAdmin (eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract L1StandardBridge (eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x710fc3f6ed40ea4a5162760cb3c7201edd6bdc10b1462da5f27b5dc809a532db"
+        "0x7ccab8db631918c4f8ca6f19b1f9ee3b3ffa5b255ca194ceff93b6c853fded68"
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract Optopia Multisig (eth:0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract OptimismPortal (eth:0x39A90926306E11497EC5FE1C459910258B620edD) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x94485995648eb1348d02f16b00f8be4872ab3d1da83d8ebb27b4cd2bf8bad0b3"
+        "0xb93748ad03a3bdd8cc3ed2ff062aabb7f1d55e195cc3aebe78e37a5022aeb343"
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract SuperchainConfig (eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract SystemConfig (eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"
+        "0x0ac0fae0ed2876181efd8e1d628f619f4723b088e8afe466f00e008d69b13375"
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
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0xe038348a5096e5fabd6264cc71bf88fecdd70c4a0e6c891d657ad0ce2e952342"
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract L2OutputOracle (eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x82ce2b4d2c7dcca833593de12c2cf9aef63b23af286529708131f3aa909484ce"
+        "0xdd6f0ffd7f9350b0645ec66d1174cdd6434d367842932e6a9763741aaf943542"
      deployerAddress:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

Generated with discovered.json: 0x5de20118758104ab866fa98d6efbd00bcd47946b

# Diff at Mon, 21 Sep 2026 11:24:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1768569941
- current timestamp: 1768569941

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768569941 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) [opstack/L1CrossDomainMessenger] {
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
    contract ProxyAdmin (eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) [opstack/SystemConfig] {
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

Generated with discovered.json: 0x7e82ecf8c6f5c054f20e5de469e6c671c78528ca

# Diff at Fri, 18 Sep 2026 10:24:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1768569941
- current timestamp: 1768569941

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768569941 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) [opstack/SystemConfig] {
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
    contract L2OutputOracle (eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

Generated with discovered.json: 0xfdf9ee2c9e57b50fa96bc3de791c1d1d5e0aa104

# Diff at Tue, 09 Jun 2026 12:43:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1768569941
- current timestamp: 1768569941

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768569941 (main branch discovery), not current.

```diff
    EOA  (eth:0x33397410000A219fa5a476c5B51032B367C77e78) {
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
    EOA  (eth:0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","role":".challenger"}
      receivedPermissions.1:
-        {"permission":"challenge","from":"eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","role":".CHALLENGER"}
      receivedPermissions.2.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".CHALLENGER"}
    }
```

Generated with discovered.json: 0x586b88a5a691e2a23f7ca3d3fb4309ed6a1d6ca1

# Diff at Fri, 16 Jan 2026 13:26:44 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@5858fbf220b5dda1ab2a19f029fdd9eb700ca7fa block: 1748434475
- current timestamp: 1768569941

## Description

Project archived. L1StandardBridge upgraded with a custom `withdraw()` function allowing the guardian EOA (`0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE`) to withdraw any tokens from the bridge. OptimismPortal has a similar addition for native ETH.

Conduit Multisig 1 also added a new signer (10 → 11 members).

Diff links:
- [L1StandardBridge diff](https://disco.l2beat.com/diff/eth:0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca/eth:0x347603566c9f79AC5f28a440B8d6A111A1672FB5)
- [OptimismPortal diff](https://disco.l2beat.com/diff/eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B/eth:0xB22519CD5e46F5FC8809735F06E256A415777C31)

## Watched changes

```diff
    contract ProxyAdmin (eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.2.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: None
      template:
-        "opstack/L1StandardBridge"
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0x710fc3f6ed40ea4a5162760cb3c7201edd6bdc10b1462da5f27b5dc809a532db"
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain."
      values.$implementation:
-        "eth:0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca"
+        "eth:0x347603566c9f79AC5f28a440B8d6A111A1672FB5"
      values.guardian:
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      implementationNames.eth:0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca:
-        "L1StandardBridge"
      implementationNames.eth:0x347603566c9f79AC5f28a440B8d6A111A1672FB5:
+        "L1StandardBridge"
      category:
-        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract Optopia Multisig (eth:0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.2.role:
-        ".$admin"
+        "admin"
      receivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismPortal (eth:0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: None
      template:
-        "opstack/OptimismPortal"
      sourceHashes.1:
-        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
+        "0x94485995648eb1348d02f16b00f8be4872ab3d1da83d8ebb27b4cd2bf8bad0b3"
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
      values.$implementation:
-        "eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
+        "eth:0xB22519CD5e46F5FC8809735F06E256A415777C31"
      values.$pastUpgrades.5:
+        ["2026-01-16T09:30:59.000Z","0xcf79a0cec877055337c9fc44e55d7372af7fd4d426feb3b1cfc3c963c7f006e3",["eth:0xB22519CD5e46F5FC8809735F06E256A415777C31"]]
      values.$upgradeCount:
-        5
+        6
      values.params.prevBoughtGas:
-        491822
+        490798
      values.params.prevBlockNum:
-        22521705
+        24174890
      implementationNames.eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B:
-        "OptimismPortal"
      implementationNames.eth:0xB22519CD5e46F5FC8809735F06E256A415777C31:
+        "OptimismPortal"
      category:
-        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    EOA  (eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE) {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"guard","from":"eth:0x39A90926306E11497EC5FE1C459910258B620edD","role":".guardian"}
      receivedPermissions.3:
-        {"permission":"guard","from":"eth:0x39A90926306E11497EC5FE1C459910258B620edD","role":".GUARDIAN"}
    }
```

## Source code changes

```diff
.../L1StandardBridge/L1StandardBridge.sol            | 20 +++++++++++++++++++-
 .../OptimismPortal/OptimismPortal.sol                | 10 +++++++---
 2 files changed, 26 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x79a61d02f0893e0ba7c5111c9e8966fef2964b79

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x7d3375a7b4fc3158d1f6ac16a2ebc749b5e65d20

# Diff at Mon, 14 Jul 2025 12:45:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22581193
- current block number: 22581193

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22581193 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      values.owner:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      implementationNames.0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C:
-        "AddressManager"
      implementationNames.eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C:
+        "AddressManager"
    }
```

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"
+        "eth:0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"
      values.$pastUpgrades.0.2.0:
-        "0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"
+        "eth:0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      values.PORTAL:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      values.ResolvedDelegateProxy_addressManager:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      values.superchainConfig:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      implementationNames.0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3:
-        "ResolvedDelegateProxy"
      implementationNames.0xD09C8E2C6D124bCE71235046B95ab676bE1d5601:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0xD09C8E2C6D124bCE71235046B95ab676bE1d5601:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      address:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.addressManager:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      values.owner:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
+        "eth:0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      implementationNames.0x161aF05fA6BdA1c6E7Ee12839d470931bA796948:
-        "ProxyAdmin"
      implementationNames.eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948:
+        "ProxyAdmin"
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
+        "eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca"
+        "eth:0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      values.MESSENGER:
-        "0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      implementationNames.0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1:
-        "L1ChugSplashProxy"
      implementationNames.0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca:
-        "L1StandardBridge"
      implementationNames.eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1:
+        "L1ChugSplashProxy"
      implementationNames.eth:0x4f30C8A322ab6f84F15B8955B58D295E138B14Ca:
+        "L1StandardBridge"
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      address:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
+        "eth:0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xb6130283Ed292E3f42465617d6d8FFd61F615462"
+        "eth:0xb6130283Ed292E3f42465617d6d8FFd61F615462"
      values.$members.1:
-        "0xe30FD2f41326d500f5071440546643d9A7926e63"
+        "eth:0xe30FD2f41326d500f5071440546643d9A7926e63"
      values.$members.2:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      implementationNames.0x2C73A1610EE822a8C2C21eddd455e725A3334c8C:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x2C73A1610EE822a8C2C21eddd455e725A3334c8C:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x33397410000A219fa5a476c5B51032B367C77e78) {
    +++ description: None
      address:
-        "0x33397410000A219fa5a476c5B51032B367C77e78"
+        "eth:0x33397410000A219fa5a476c5B51032B367C77e78"
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
+        "eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
      values.$pastUpgrades.0.2.0:
-        "0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"
+        "eth:0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"
      values.$pastUpgrades.1.2.0:
-        "0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
+        "eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
      values.$pastUpgrades.2.2.0:
-        "0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"
+        "eth:0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"
      values.$pastUpgrades.3.2.0:
-        "0x9b29299b791a36DA8Dd7dDeBe55038576995145b"
+        "eth:0x9b29299b791a36DA8Dd7dDeBe55038576995145b"
      values.$pastUpgrades.4.2.0:
-        "0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
+        "eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"
      values.guardian:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      values.GUARDIAN:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      values.L2_ORACLE:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      values.l2Oracle:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      values.SYSTEM_CONFIG:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      values.systemConfig:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      implementationNames.0x39A90926306E11497EC5FE1C459910258B620edD:
-        "Proxy"
      implementationNames.0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B:
-        "OptimismPortal"
      implementationNames.eth:0x39A90926306E11497EC5FE1C459910258B620edD:
+        "Proxy"
      implementationNames.eth:0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5) {
    +++ description: None
      address:
-        "0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
+        "eth:0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"
+        "eth:0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"
      values.$pastUpgrades.0.2.0:
-        "0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"
+        "eth:0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"
      values.guardian:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      implementationNames.0x5e8d351FD046Aa0b3DDA24096751996C0c397C61:
-        "Proxy"
      implementationNames.0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F:
-        "SuperchainConfig"
      implementationNames.eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61:
+        "Proxy"
      implementationNames.eth:0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0x91901DF65F086A3330D1C95796d66a1cF941E1B1) {
    +++ description: None
      address:
-        "0x91901DF65F086A3330D1C95796d66a1cF941E1B1"
+        "eth:0x91901DF65F086A3330D1C95796d66a1cF941E1B1"
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0xa65DE544846795C7eeAd60790197B0EB755547ee"
+        "eth:0xa65DE544846795C7eeAd60790197B0EB755547ee"
      values.$pastUpgrades.0.2.0:
-        "0xa65DE544846795C7eeAd60790197B0EB755547ee"
+        "eth:0xa65DE544846795C7eeAd60790197B0EB755547ee"
      values.batcherHash:
-        "0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
+        "eth:0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
      values.batchInbox:
-        "0xfF00000000000000000000000000000000062050"
+        "eth:0xfF00000000000000000000000000000000062050"
      values.l1CrossDomainMessenger:
-        "0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      values.l1ERC721Bridge:
-        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      values.l1StandardBridge:
-        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
+        "eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      values.l2OutputOracle:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      values.optimismMintableERC20Factory:
-        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
+        "eth:0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
      values.optimismPortal:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      values.owner:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      values.sequencerInbox:
-        "0xfF00000000000000000000000000000000062050"
+        "eth:0xfF00000000000000000000000000000000062050"
      values.unsafeBlockSigner:
-        "0x91901DF65F086A3330D1C95796d66a1cF941E1B1"
+        "eth:0x91901DF65F086A3330D1C95796d66a1cF941E1B1"
      implementationNames.0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9:
-        "Proxy"
      implementationNames.0xa65DE544846795C7eeAd60790197B0EB755547ee:
-        "SystemConfig"
      implementationNames.eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9:
+        "Proxy"
      implementationNames.eth:0xa65DE544846795C7eeAd60790197B0EB755547ee:
+        "SystemConfig"
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"
+        "eth:0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"
      values.$pastUpgrades.0.2.0:
-        "0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"
+        "eth:0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"
      values.messenger:
-        "0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      values.MESSENGER:
-        "0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      implementationNames.0xAFc9946b25e3e93208b7E2D477680C5B6e2952be:
-        "Proxy"
      implementationNames.0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC:
-        "L1ERC721Bridge"
      implementationNames.eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be:
+        "Proxy"
      implementationNames.eth:0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xb6130283Ed292E3f42465617d6d8FFd61F615462) {
    +++ description: None
      address:
-        "0xb6130283Ed292E3f42465617d6d8FFd61F615462"
+        "eth:0xb6130283Ed292E3f42465617d6d8FFd61F615462"
    }
```

```diff
    EOA  (0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE) {
    +++ description: None
      address:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      values.$admin:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      values.$implementation:
-        "0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61"
+        "eth:0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61"
      values.$pastUpgrades.0.2.0:
-        "0x38f2D861b23866b92188155C4876F0879cA706Ec"
+        "eth:0x38f2D861b23866b92188155C4876F0879cA706Ec"
      values.$pastUpgrades.1.2.0:
-        "0xfc2Af8738f04d14833BBcE3AD446F603E91D9306"
+        "eth:0xfc2Af8738f04d14833BBcE3AD446F603E91D9306"
      values.$pastUpgrades.2.2.0:
-        "0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61"
+        "eth:0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61"
+++ severity: HIGH
      values.challenger:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      values.CHALLENGER:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+        "eth:0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
+++ severity: HIGH
      values.proposer:
-        "0x33397410000A219fa5a476c5B51032B367C77e78"
+        "eth:0x33397410000A219fa5a476c5B51032B367C77e78"
      values.PROPOSER:
-        "0x33397410000A219fa5a476c5B51032B367C77e78"
+        "eth:0x33397410000A219fa5a476c5B51032B367C77e78"
      implementationNames.0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5:
-        "Proxy"
      implementationNames.0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61:
-        "L2OutputOracle"
      implementationNames.eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5:
+        "Proxy"
      implementationNames.eth:0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0xe30FD2f41326d500f5071440546643d9A7926e63) {
    +++ description: None
      address:
-        "0xe30FD2f41326d500f5071440546643d9A7926e63"
+        "eth:0xe30FD2f41326d500f5071440546643d9A7926e63"
    }
```

```diff
    EOA  (0xfF00000000000000000000000000000000062050) {
    +++ description: None
      address:
-        "0xfF00000000000000000000000000000000062050"
+        "eth:0xfF00000000000000000000000000000000062050"
    }
```

```diff
+   Status: CREATED
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

Generated with discovered.json: 0x2367cdc15453267b1f99313f9f742ebbca6cc636

# Diff at Fri, 04 Jul 2025 12:19:13 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22581193
- current block number: 22581193

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22581193 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
+        "eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      directlyReceivedPermissions.6.from:
-        "ethereum:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.0.from:
-        "ethereum:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "eth:0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.1.from:
-        "ethereum:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
+        "eth:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.2.from:
-        "ethereum:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
+        "eth:0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.3.from:
-        "ethereum:0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.4.from:
-        "ethereum:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.5.from:
-        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.6.from:
-        "ethereum:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "eth:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      receivedPermissions.7.from:
-        "ethereum:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "eth:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
    }
```

```diff
    EOA  (0x33397410000A219fa5a476c5B51032B367C77e78) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      receivedPermissions.1.from:
-        "ethereum:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
    }
```

```diff
    EOA  (0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
    }
```

```diff
    EOA  (0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      receivedPermissions.1.from:
-        "ethereum:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "eth:0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      receivedPermissions.2.from:
-        "ethereum:0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      receivedPermissions.3.from:
-        "ethereum:0x39A90926306E11497EC5FE1C459910258B620edD"
+        "eth:0x39A90926306E11497EC5FE1C459910258B620edD"
      receivedPermissions.4.from:
-        "ethereum:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "eth:0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      receivedPermissions.5.from:
-        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "eth:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
    }
```

Generated with discovered.json: 0xbef490f6c954eaf9b917ebf09cb6e7bd9f0319c5

# Diff at Mon, 16 Jun 2025 08:42:25 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 22581193
- current block number: 22581193

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22581193 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"ethereum:0x39A90926306E11497EC5FE1C459910258B620edD","role":"admin"}
      directlyReceivedPermissions.6.from:
-        "ethereum:0x39A90926306E11497EC5FE1C459910258B620edD"
+        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "ethereum:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      directlyReceivedPermissions.4.from:
-        "ethereum:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "ethereum:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.7:
+        {"permission":"upgrade","from":"ethereum:0x39A90926306E11497EC5FE1C459910258B620edD","role":"admin","via":[{"address":"ethereum:0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.6.from:
-        "ethereum:0x39A90926306E11497EC5FE1C459910258B620edD"
+        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      receivedPermissions.5.from:
-        "ethereum:0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "ethereum:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      receivedPermissions.4.from:
-        "ethereum:0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "ethereum:0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3"
    }
```

Generated with discovered.json: 0x3626f6cc6d9f3a6a511857b73fa1f3f94b16c1c9

# Diff at Fri, 30 May 2025 07:10:25 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22581193
- current block number: 22581193

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22581193 (main branch discovery), not current.

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0x94a5d2cd04288907be23c4060534370420d05aee

# Diff at Wed, 28 May 2025 12:14:45 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@27d647bcbd8edf5cbba70b7be8478445dbba59bf block: 21184911
- current block number: 22581193

## Description

For some reason the ERC20Factory has a EOA as the implementation contract. Ignored as it shows as implementation unverified on frontend and it's unusable anyway.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.7:
-        {"permission":"upgrade","from":"0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c","role":"admin"}
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.7:
-        {"permission":"upgrade","from":"0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c","role":"admin","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
    }
```

```diff
-   Status: DELETED
    contract OptimismMintableERC20Factory (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c)
    +++ description: None
```

Generated with discovered.json: 0x16bd4ff353ceb7106d48d0332937bc0d69e900a8

# Diff at Fri, 23 May 2025 09:41:01 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21184911
- current block number: 21184911

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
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
      directlyReceivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.1.from:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      directlyReceivedPermissions.1.description:
-        "set and change address mappings."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.1.role:
+        ".$admin"
      directlyReceivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.0.from:
-        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
+        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      directlyReceivedPermissions.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "set and change address mappings."
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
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
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.1.from:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
+        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      receivedPermissions.1.description:
-        "set and change address mappings."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
+        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      receivedPermissions.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
+        "set and change address mappings."
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x33397410000A219fa5a476c5B51032B367C77e78) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    EOA  (0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE) {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"guard","from":"0x39A90926306E11497EC5FE1C459910258B620edD","role":".GUARDIAN"}
      receivedPermissions.4:
+        {"permission":"challenge","from":"0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","role":".CHALLENGER"}
      receivedPermissions.3.role:
+        ".guardian"
      receivedPermissions.2.role:
+        ".challenger"
      receivedPermissions.1.permission:
-        "interact"
+        "guard"
      receivedPermissions.1.from:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "0x39A90926306E11497EC5FE1C459910258B620edD"
      receivedPermissions.1.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.permission:
-        "guard"
+        "interact"
      receivedPermissions.0.from:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
+        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      receivedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0xa17f6345901598458fd8f2d5da0067f968c82eeb

# Diff at Tue, 29 Apr 2025 08:19:08 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21184911
- current block number: 21184911

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","description":"set and change address mappings.","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE","via":[]},{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE","via":[]},{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5","via":[]},{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE","via":[]},{"permission":"propose","to":"0x33397410000A219fa5a476c5B51032B367C77e78","via":[]},{"permission":"upgrade","to":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}]
    }
```

Generated with discovered.json: 0x5782059f7e1379df8df1600a91b13638016a821f

# Diff at Thu, 27 Mar 2025 11:14:47 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21184911
- current block number: 21184911

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x496a8a753299dfcd1b899293c1f301c206102949

# Diff at Wed, 19 Mar 2025 13:05:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract undefined (0x33397410000A219fa5a476c5B51032B367C77e78) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x2e2be5380ee4349d814ab4f4c62451a182ef8428

# Diff at Tue, 04 Mar 2025 11:26:06 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x9639501b69975003ae2a016418dd7e1c90a7a87b

# Diff at Tue, 04 Mar 2025 10:39:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        19838878
    }
```

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        19838879
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      sinceBlock:
+        19838879
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        19838879
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      sinceBlock:
+        19838878
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        19838879
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        19838879
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        19838879
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        19838879
    }
```

```diff
    contract OptimismMintableERC20Factory (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      sinceBlock:
+        19838879
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        19838880
    }
```

Generated with discovered.json: 0xa81e2351dc0819ae6d3f957951ffbf48ebba592a

# Diff at Wed, 26 Feb 2025 10:32:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21184911
- current block number: 21184911

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xffa1f7ec9e6b88b239c34fb10c21469f43c8c6fa

# Diff at Fri, 21 Feb 2025 14:09:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21184911
- current block number: 21184911

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x3c4a443b2a78a309d64376df4836d94d0d9d60b7

# Diff at Fri, 21 Feb 2025 08:59:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

Generated with discovered.json: 0x9437f7bd2c883487abcf2b642b16dc6cf45805b1

# Diff at Wed, 12 Feb 2025 08:36:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@554a6f0e6aa688c758b37653d0be7eb446f9152e block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      name:
-        ""
+        "OptimismMintableERC20Factory"
    }
```

Generated with discovered.json: 0xfca6d1de1ba4bca427b20e84d4893299e5e2eaae

# Diff at Mon, 10 Feb 2025 19:04:23 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xdc510cb58e3f937136a34c55cef5006d463cec94

# Diff at Tue, 04 Feb 2025 12:31:49 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21184911
- current block number: 21184911

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xa007fe6458a622a95243536a6dcf102de18eb21e

# Diff at Mon, 20 Jan 2025 11:09:51 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21184911
- current block number: 21184911

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      directlyReceivedPermissions.7.from:
+        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      directlyReceivedPermissions.6.target:
-        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
      directlyReceivedPermissions.6.from:
+        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
      directlyReceivedPermissions.5.target:
-        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      directlyReceivedPermissions.5.from:
+        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      directlyReceivedPermissions.4.target:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      directlyReceivedPermissions.4.from:
+        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      directlyReceivedPermissions.3.target:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      directlyReceivedPermissions.3.from:
+        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      directlyReceivedPermissions.2.target:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
      directlyReceivedPermissions.2.from:
+        "0x39A90926306E11497EC5FE1C459910258B620edD"
      directlyReceivedPermissions.1.target:
-        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      directlyReceivedPermissions.1.from:
+        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      directlyReceivedPermissions.0.target:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      directlyReceivedPermissions.0.from:
+        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.7.target:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      receivedPermissions.7.from:
+        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      receivedPermissions.6.target:
-        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
      receivedPermissions.6.from:
+        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
      receivedPermissions.5.target:
-        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      receivedPermissions.5.from:
+        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      receivedPermissions.4.target:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      receivedPermissions.4.from:
+        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      receivedPermissions.3.target:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      receivedPermissions.3.from:
+        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      receivedPermissions.2.target:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
      receivedPermissions.2.from:
+        "0x39A90926306E11497EC5FE1C459910258B620edD"
      receivedPermissions.1.target:
-        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      receivedPermissions.1.from:
+        "0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"
      receivedPermissions.0.target:
-        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      receivedPermissions.0.from:
+        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      directlyReceivedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
      directlyReceivedPermissions.0.from:
+        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.target:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.to:
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.target:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.to:
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.1.target:
-        "0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
      issuedPermissions.1.to:
+        "0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
      issuedPermissions.0.target:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.to:
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
    }
```

```diff
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.1.target:
-        "0x33397410000A219fa5a476c5B51032B367C77e78"
      issuedPermissions.1.to:
+        "0x33397410000A219fa5a476c5B51032B367C77e78"
      issuedPermissions.0.target:
-        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.to:
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
    }
```

Generated with discovered.json: 0x9117994192438d52c22b4447eecfb2ab9bcb477e

# Diff at Wed, 08 Jan 2025 09:04:51 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21184911
- current block number: 21184911

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21184911 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0xf3a34ffaa238662eb4bccc81db9fd850d1b2acdd

# Diff at Thu, 14 Nov 2024 09:02:37 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ea60800af45c71fbd5d292e0f4301ba9afda01fa block: 20427351
- current block number: 21184911

## Description

Upgrade L2OutputOracle to a beta version (minor changes).

## Watched changes

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x82ce2b4d2c7dcca833593de12c2cf9aef63b23af286529708131f3aa909484ce"
      values.$implementation:
-        "0x38f2D861b23866b92188155C4876F0879cA706Ec"
+        "0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61"
      values.$pastUpgrades.2:
+        ["2024-11-12T05:33:23.000Z","0x205d623832f5a7d959f55aac33cae361475b2abfd69ca37c8eec2bd510276c3f",["0xDe94ECc695F2Df967b49ED11829eC9f7c1831a61"]]
      values.$pastUpgrades.1:
+        ["2024-11-12T03:33:47.000Z","0xe56f6658e706a93ca4aa13817ca9316ae594f08268d7dbada461427b4f55756c",["0xfc2Af8738f04d14833BBcE3AD446F603E91D9306"]]
      values.$upgradeCount:
-        1
+        3
      values.SUBMISSION_INTERVAL:
-        1800
+        18000
      values.submissionInterval:
-        1800
+        18000
      values.version:
-        "1.8.0"
+        "1.8.1-beta.2"
    }
```

## Source code changes

```diff
.../L2OutputOracle/L2OutputOracle.sol              | 163 +++++++++++++++++----
 1 file changed, 135 insertions(+), 28 deletions(-)
```

Generated with discovered.json: 0x68124028c6826842d33172001049f07db1237c2c

# Diff at Fri, 01 Nov 2024 12:23:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.1.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.1.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      description:
-        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

Generated with discovered.json: 0x83badceebeae857b8a485b79c07bb8773e9c3d7b

# Diff at Tue, 29 Oct 2024 13:14:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x91b688f42d748679e46b1aee72218561d06ee425

# Diff at Tue, 22 Oct 2024 13:50:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c4e420ffba204be049626040a9ea287e023948f8 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      template:
-        "opstack/SuperchainConfig"
+        "opstack/SuperchainConfigFake"
      description:
-        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

Generated with discovered.json: 0xe77d39e6da487a7fc885467c35c7575f0ef68027

# Diff at Mon, 21 Oct 2024 12:46:51 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      descriptions:
-        ["Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."]
      description:
+        "Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

Generated with discovered.json: 0x854504dbffae7e87e4bf1024325a8cd55176c483

# Diff at Mon, 21 Oct 2024 11:08:36 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.0.2:
+        ["0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"]
      values.$pastUpgrades.0.1:
-        ["0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"]
+        "0xf3b204596e40214b046c7cebacfb0be751ab67df24f25ce689a7422367ba9793"
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.4.2:
+        ["0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"]
      values.$pastUpgrades.4.1:
-        ["0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"]
+        "0x9070b165958b48b3eabe3dac62a836e942ad8ec64273ce5f9d4627deb427974e"
      values.$pastUpgrades.3.2:
+        ["0x9b29299b791a36DA8Dd7dDeBe55038576995145b"]
      values.$pastUpgrades.3.1:
-        ["0x9b29299b791a36DA8Dd7dDeBe55038576995145b"]
+        "0x04b31173f0fd9c8ab794ad926a7f96b867974dd952c91423910d17f5c702e8af"
      values.$pastUpgrades.2.2:
+        ["0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"]
      values.$pastUpgrades.2.1:
-        ["0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"]
+        "0xfd1c496fe0c25e3f59bfafb68e47aa9bc0fee4c77220290e398676ee63a6b68f"
      values.$pastUpgrades.1.2:
+        ["0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"]
      values.$pastUpgrades.1.1:
-        ["0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"]
+        "0x07498c42d2879512867123618dc2fa47869d97a111c091722f489e05ebedce96"
      values.$pastUpgrades.0.2:
+        ["0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"]
      values.$pastUpgrades.0.1:
-        ["0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"]
+        "0x47e3348f1a815baed93634d82c6eec4839f21c6f2cc949b589bf7c9912adadfa"
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades.0.2:
+        ["0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"]
      values.$pastUpgrades.0.1:
-        ["0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"]
+        "0x8ceff1123470899bafdc1e6b187d546752254d5a05ab2ac78ed21396ee1528f8"
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0xa65DE544846795C7eeAd60790197B0EB755547ee"]
      values.$pastUpgrades.0.1:
-        ["0xa65DE544846795C7eeAd60790197B0EB755547ee"]
+        "0x24ca235a5fe65c9dde1db0054a48b85133ac9524cb2416a70c9458d9a3340790"
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.0.2:
+        ["0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"]
      values.$pastUpgrades.0.1:
-        ["0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"]
+        "0xdaefb6ed2c511dbaa99b5a0d6b38ee6dfb6cf267872509b3f72f93d8d482dcf5"
    }
```

```diff
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xAd8890C1DF1f29f6a26B6eCcc73c299599c40F3d"]
      values.$pastUpgrades.0.1:
-        ["0xAd8890C1DF1f29f6a26B6eCcc73c299599c40F3d"]
+        "0x2fdeb4652fc3616644be2358c6410407c7e04b5e8dd205ceb5bf5ee6fc27484f"
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.0.2:
+        ["0x38f2D861b23866b92188155C4876F0879cA706Ec"]
      values.$pastUpgrades.0.1:
-        ["0x38f2D861b23866b92188155C4876F0879cA706Ec"]
+        "0x180139009c00eb38a40976d4c9203252b2c5ecfdd00af1678827f1dd32ba29ba"
    }
```

Generated with discovered.json: 0x6a12f03a1decc9e08f06d5865545ce32634fb283

# Diff at Wed, 16 Oct 2024 11:38:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.via.0:
-        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.via.0:
-        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
+        "0x3D0Bf26E60a689a7Da5EA3ddAD7371F27f7671a5"
      issuedPermissions.1.via.0:
-        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0x33397410000A219fa5a476c5B51032B367C77e78","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
+        "0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"
      issuedPermissions.0.via.0:
-        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

Generated with discovered.json: 0x836ad78372cd5852d03d557fdb8acf6401957616

# Diff at Mon, 14 Oct 2024 10:53:59 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xdc86a850f11dc2b5c0472a05d0e3c14f239baf2c3b1ab19631591b0827985380"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b","0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"]
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31","0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"]
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"]
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"]
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"]
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"]
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"]
    }
```

Generated with discovered.json: 0xe82340fa5c6319c40d18783214d23c7bfec13ad6

# Diff at Wed, 09 Oct 2024 13:10:21 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x45d4c134035fe754e6f58d267b73d408d01a7d43

# Diff at Tue, 01 Oct 2024 10:53:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades:
+        [["2024-05-10T09:57:11.000Z",["0xD09C8E2C6D124bCE71235046B95ab676bE1d5601"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades:
+        [["2024-05-10T09:57:23.000Z",["0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"]],["2024-05-23T11:39:11.000Z",["0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"]],["2024-05-24T03:40:35.000Z",["0x63dD9FB4b0Af7a158E819cDfE781082bCb60e21D"]],["2024-05-29T06:06:23.000Z",["0x9b29299b791a36DA8Dd7dDeBe55038576995145b"]],["2024-05-29T06:10:23.000Z",["0xFe9B3d40DB0ec8f97D9ea638e926b3aEED8cF29B"]]]
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades:
+        [["2024-05-10T09:56:11.000Z",["0xF3E372Ec07a9Bf0C94ff21ceBe02952F2164996F"]]]
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades:
+        [["2024-05-10T09:57:11.000Z",["0xa65DE544846795C7eeAd60790197B0EB755547ee"]]]
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades:
+        [["2024-05-10T09:57:11.000Z",["0xe04D088840aE793afd0970fE97FEC6Ac7BaF4AAC"]]]
    }
```

```diff
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-10T09:57:11.000Z",["0xAd8890C1DF1f29f6a26B6eCcc73c299599c40F3d"]]]
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades:
+        [["2024-05-10T09:57:11.000Z",["0x38f2D861b23866b92188155C4876F0879cA706Ec"]]]
    }
```

Generated with discovered.json: 0xe6e500bd1941daac91d9b95ac3d7eae7e62e4a85

# Diff at Sun, 08 Sep 2024 17:24:43 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: None
      descriptions:
-        ["It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component."]
      issuedPermissions:
-        [{"permission":"configure","target":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[]}]
      receivedPermissions:
-        [{"permission":"configure","target":"0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"},{"permission":"upgrade","target":"0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1"},{"permission":"upgrade","target":"0x39A90926306E11497EC5FE1C459910258B620edD"},{"permission":"upgrade","target":"0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"},{"permission":"upgrade","target":"0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"},{"permission":"upgrade","target":"0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"},{"permission":"upgrade","target":"0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"},{"permission":"upgrade","target":"0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"}]
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"},{"permission":"upgrade","target":"0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1","description":"upgrading bridge implementation allows to access all funds and change every system component."},{"permission":"upgrade","target":"0x39A90926306E11497EC5FE1C459910258B620edD"},{"permission":"upgrade","target":"0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"},{"permission":"upgrade","target":"0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"},{"permission":"upgrade","target":"0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"},{"permission":"upgrade","target":"0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"},{"permission":"upgrade","target":"0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"}]
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0,"description":"upgrading bridge implementation allows to access all funds and change every system component."}
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0x161aF05fA6BdA1c6E7Ee12839d470931bA796948, inheriting its permissions."]
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0xAFc9946b25e3e93208b7E2D477680C5B6e2952be","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x5e8d351FD046Aa0b3DDA24096751996C0c397C61","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x39A90926306E11497EC5FE1C459910258B620edD","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1","description":"upgrading bridge implementation allows to access all funds and change every system component.","via":[{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]}
      receivedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"
      receivedPermissions.0.via:
+        [{"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"}]
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.1.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.0.target:
-        "0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"
+        "0x2C73A1610EE822a8C2C21eddd455e725A3334c8C"
      issuedPermissions.0.via.0:
+        {"address":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","delay":0}
    }
```

Generated with discovered.json: 0x3f448a1004da8a7e85c2c937082324d3b3d48b0c

# Diff at Fri, 30 Aug 2024 07:54:16 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      receivedPermissions.7.via:
-        []
      receivedPermissions.6.via:
-        []
      receivedPermissions.5.via:
-        []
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
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: It can act on behalf of 0x161aF05fA6BdA1c6E7Ee12839d470931bA796948, inheriting its permissions.
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x6f69afbe929e4922a1daebdd08d10f96692d349f

# Diff at Fri, 23 Aug 2024 09:53:53 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      values.$upgradeCount:
+        0
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$upgradeCount:
+        5
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$upgradeCount:
+        1
    }
```

```diff
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xc841c07a00b94e5eeb64d917f521e11a54d87d69

# Diff at Wed, 21 Aug 2024 10:04:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions:
-        {"upgrade":["0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1","0x39A90926306E11497EC5FE1C459910258B620edD","0x5e8d351FD046Aa0b3DDA24096751996C0c397C61","0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9","0xAFc9946b25e3e93208b7E2D477680C5B6e2952be","0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c","0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"],"configure":["0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x2C73A1610EE822a8C2C21eddd455e725A3334c8C","via":[]}]
      receivedPermissions:
+        [{"permission":"configure","target":"0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C","via":[]},{"permission":"upgrade","target":"0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1","via":[]},{"permission":"upgrade","target":"0x39A90926306E11497EC5FE1C459910258B620edD","via":[]},{"permission":"upgrade","target":"0x5e8d351FD046Aa0b3DDA24096751996C0c397C61","via":[]},{"permission":"upgrade","target":"0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9","via":[]},{"permission":"upgrade","target":"0xAFc9946b25e3e93208b7E2D477680C5B6e2952be","via":[]},{"permission":"upgrade","target":"0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c","via":[]},{"permission":"upgrade","target":"0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: It can act on behalf of 0x161aF05fA6BdA1c6E7Ee12839d470931bA796948, inheriting its permissions.
      assignedPermissions:
-        {"configure":["0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61) {
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
+        [{"permission":"configure","target":"0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE","via":[]},{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x161aF05fA6BdA1c6E7Ee12839d470931bA796948","via":[]}]
    }
```

Generated with discovered.json: 0x13c87f5e742ef7b13b3fd84548ba0e227dea1bc0

# Diff at Fri, 09 Aug 2024 12:01:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions.upgrade.6:
-        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
+        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
      assignedPermissions.upgrade.5:
-        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
+        "0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"
      assignedPermissions.upgrade.4:
-        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
+        "0xAFc9946b25e3e93208b7E2D477680C5B6e2952be"
      assignedPermissions.upgrade.3:
-        "0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"
+        "0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9"
      assignedPermissions.upgrade.2:
-        "0x39A90926306E11497EC5FE1C459910258B620edD"
+        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
      assignedPermissions.upgrade.1:
-        "0x5e8d351FD046Aa0b3DDA24096751996C0c397C61"
+        "0x39A90926306E11497EC5FE1C459910258B620edD"
    }
```

Generated with discovered.json: 0xf5a0937c9179cbd4a83ed83ac1fe9eae6e56a737

# Diff at Fri, 09 Aug 2024 10:11:06 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20427351
- current block number: 20427351

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20427351 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948) {
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
      assignedPermissions.admin:
-        ["0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1","0x39A90926306E11497EC5FE1C459910258B620edD","0x5e8d351FD046Aa0b3DDA24096751996C0c397C61","0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9","0xAFc9946b25e3e93208b7E2D477680C5B6e2952be","0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c","0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5"]
      assignedPermissions.owner:
-        ["0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"]
      assignedPermissions.upgrade:
+        ["0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1","0x5e8d351FD046Aa0b3DDA24096751996C0c397C61","0x39A90926306E11497EC5FE1C459910258B620edD","0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5","0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9","0xAFc9946b25e3e93208b7E2D477680C5B6e2952be","0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c"]
      assignedPermissions.configure:
+        ["0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C"]
    }
```

```diff
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C) {
    +++ description: It can act on behalf of 0x161aF05fA6BdA1c6E7Ee12839d470931bA796948, inheriting its permissions.
      assignedPermissions.owner:
-        ["0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"]
      assignedPermissions.configure:
+        ["0x161aF05fA6BdA1c6E7Ee12839d470931bA796948"]
      values.$multisigThreshold:
-        "2 of 3 (67%)"
      values.getOwners:
-        ["0xb6130283Ed292E3f42465617d6d8FFd61F615462","0xe30FD2f41326d500f5071440546643d9A7926e63","0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"]
      values.getThreshold:
-        2
      values.$members:
+        ["0xb6130283Ed292E3f42465617d6d8FFd61F615462","0xe30FD2f41326d500f5071440546643d9A7926e63","0xd01De08Cc118Cc1a1b39c54c8b4ff02A8ADE63eE"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 3 (67%)"
    }
```

Generated with discovered.json: 0x207f322d908c7a5b5b1951e19c4120f60fa25e00

# Diff at Wed, 31 Jul 2024 15:12:47 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 20427351

## Description

Initial discovery: OP stack rollup with superchain fork.

## Initial discovery

```diff
+   Status: CREATED
    contract AddressManager (0x039A3B4AF85A91626f428b8B881603b6DD1f6C4C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x03D5bc58E7b7E13ba785F67AFA2d2fC49cB2BdF3)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x161aF05fA6BdA1c6E7Ee12839d470931bA796948)
    +++ description: It can upgrade the bridge implementation potentially gaining access to all funds, and change any system component.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x1adE86B9cc8a50Db747b7aaC32E8527d42c71fC1)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
```

```diff
+   Status: CREATED
    contract Optopia Multisig (0x2C73A1610EE822a8C2C21eddd455e725A3334c8C)
    +++ description: It can act on behalf of 0x161aF05fA6BdA1c6E7Ee12839d470931bA796948, inheriting its permissions.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x39A90926306E11497EC5FE1C459910258B620edD)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x5e8d351FD046Aa0b3DDA24096751996C0c397C61)
    +++ description: Used to manage global configuration values for multiple OP Chains within a single Superchain network. The SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the Superchain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x94118F86eE37Fa4Fdb266CDab1e55B8F0D6959D9)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xAFc9946b25e3e93208b7E2D477680C5B6e2952be)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract  (0xB77d3ea899ef38c464e19F5A6CBc5a37187DC43c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xdd80E05004f40815EaEf12ffeE69c2a8A5112aA5)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

