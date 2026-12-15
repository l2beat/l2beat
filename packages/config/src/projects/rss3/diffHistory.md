Generated with discovered.json: 0xe7f7a6488bccdb5d4f544d2f9cc86bc3c76ff173

# Diff at Mon, 14 Dec 2026 17:53:15 GMT:

- id: 77de2922
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1777300652
- current timestamp: 1777300652

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x1D89222C28C3ba471be822203998f27Df4727C0b) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"]
    }
```

```diff
    contract SuperchainConfig (eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438) [N/A] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. RSS3 is retiring VSL: this fork of the L1StandardBridge adds an operator-only sweep(token, to, amount) that transfers any ERC-20 held by the bridge to an arbitrary address, with no withdrawal proof or delay.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010","eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C","eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"]
    }
```

```diff
    contract OptimismPortal (eth:0x6A12432491bbbE8d3babf75F759766774C778Db4) [N/A] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09","eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d","eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"]
    }
```

```diff
    contract AddressManager (eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09) [opstack/SystemConfig_rss3] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007","eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"]
    }
```

```diff
    contract RSS3Multisig (eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014","eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"]
    }
```

```diff
    contract WithdrawalOverwriterMultisig (eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2OutputOracle (eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xB5C248B428f9b2D8E8a03eE016760145b84098a9","eth:0xa5CB506D2de132006204183E2f1869575cA646Bd"]
    }
```

Generated with discovered.json: 0x61139295a7ec9e0271f0eee533eb17b7bb01b195

# Diff at Fri, 16 Oct 2026 09:37:50 GMT:

- id: 3f0be3b4
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1777300652
- current timestamp: 1777300652

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x02e4bd7baf9fd8c27d5b44b729b10730ac4b39b4

# Diff at Wed, 23 Sep 2026 05:49:09 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1777300652
- current timestamp: 1777300652

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x7af9badb420d4f517725baa609b303acdc1e2391

# Diff at Mon, 21 Sep 2026 11:24:06 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1777300652
- current timestamp: 1777300652

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x50ff31cd154485dc5e425191f51f80d10500c2a3

# Diff at Fri, 18 Sep 2026 10:24:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1777300652
- current timestamp: 1777300652

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SuperchainConfig (eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09) [opstack/SystemConfig_rss3] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.batcherHash:
+        {"severity":"LOW"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

Generated with discovered.json: 0x38408e23d8af38b4358fb13cc73050a04248c05d

# Diff at Tue, 09 Jun 2026 12:43:38 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1777300652
- current timestamp: 1777300652

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    EOA  (eth:0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E) {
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
      receivedPermissions.2.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
    }
```

```diff
    EOA  (eth:0xa5CB506D2de132006204183E2f1869575cA646Bd) {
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
    EOA  (eth:0xB5C248B428f9b2D8E8a03eE016760145b84098a9) {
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
    EOA  (eth:0xC180574374b8FdE9C5b40E0d5D34946b228b7316) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xbcf115e86f016b6cf8b765d90049db924605538e

# Diff at Fri, 08 May 2026 07:51:52 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777300652
- current timestamp: 1777300652

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x1D89222C28C3ba471be822203998f27Df4727C0b) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0xc8499f9201a44a50616e551c4310400af4a2e940806a884e8ebefd8d26446dca"
+        "0xc8321f6a3634901d0fd0ba0f6703f261ab470d0eae3f77b0ed5ea5509f2505a8"
    }
```

```diff
    contract SuperchainConfig (eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x65dcaf0bdde7cc90f916020b1615321a4b086bfd802f2c27f6ed226fc486b65d"
+        "0x8aa9dc344ef454068c4a504d25159b2b6b30ea2eb8754695afd9b5d12fe65453"
    }
```

```diff
    contract L1StandardBridge (eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438) [N/A] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. RSS3 is retiring VSL: this fork of the L1StandardBridge adds an operator-only sweep(token, to, amount) that transfers any ERC-20 held by the bridge to an arbitrary address, with no withdrawal proof or delay.
      sourceHashes.1:
-        "0x4940bd1f0459679a56c4724a92058ea37f085b3bd72df87063c6c3f5b4381f5d"
+        "0xd2ec70529195035ccc974be0be22572b0ae72209a50f6b048cb921f0f12d5552"
    }
```

```diff
    contract OptimismPortal (eth:0x6A12432491bbbE8d3babf75F759766774C778Db4) [N/A] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      sourceHashes.1:
-        "0x84fc56b8558ed12594b26997990b30e8da2a496417a7d467aa0e31e5281f9168"
+        "0xc7ea367475b1d1e52b5f8ced3996d24621b83af99a22e89cd6fb7e6aa4384a9d"
    }
```

```diff
    contract SystemConfig (eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09) [opstack/SystemConfig_rss3] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x23906eab59a5d34b78a6e0c14f84da0cf651dab8b02049d1dd24c9ca2ed38d25"
+        "0x4b4de7f80942fd5fbbc948041122b1ce2ef51ff8155f92e6a5e66faf903a43c0"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xa5412b02e8b3af8383f1867f3324f5951f12edb80be357efdbc8b1c9df0aca59"
+        "0xd9939b0b82806c9d07de312d6fe5374f2f47f9d731d2b3f0ae181100d29c23aa"
    }
```

```diff
    contract RSS3Multisig (eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xd94510e3fe5d022d391bd48ca1c159a4ac4457403b9326aaaba5bda5d5d4b59e"
+        "0x11fdd1bac717fdd4a4af34aa4e5abb646b5c78e27fe668013479e19daa94d797"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract L2OutputOracle (eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0xdbe40da010f1cfaa643259f5ca1e966b3c7ecdae7b0af2d8aa07a6181a307831"
+        "0x89abb31f2436fc57f5e92bd1cdd3e982db88fd9f634302f0a0a25057e22ce876"
    }
```

Generated with discovered.json: 0xfc69e0ba5452a45f87b497bbdd541c4d6525920d

# Diff at Tue, 05 May 2026 10:22:39 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777300652
- current timestamp: 1777300652

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777300652 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract SuperchainConfig (eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract L1StandardBridge (eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. RSS3 is retiring VSL: this fork of the L1StandardBridge adds an operator-only sweep(token, to, amount) that transfers any ERC-20 held by the bridge to an arbitrary address, with no withdrawal proof or delay.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract OptimismPortal (eth:0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract AddressManager (eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract SystemConfig (eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract RSS3Multisig (eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      deployerAddress:
+        "eth:0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
    }
```

```diff
    contract L2OutputOracle (eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0x0161BCBa0c9a1EA3aF0833ccc714D64ad6142541"
    }
```

Generated with discovered.json: 0xe49019bc82d031bfda4fa1cd1c40077d0e0d7810

# Diff at Mon, 27 Apr 2026 14:38:42 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@bbeac755425cc0dab000cb7f8f3fa390682be9b7 block: 1760307209
- current timestamp: 1777300652

## Description

**RSS3 has [announced the retirement of VSL](https://rss3.io/blog/the-next-stage-of-rss3.html) and is migrating to Ethereum.** On 2026-04-24 the L2 stopped producing blocks (last VSL block at 08:59 UTC), the L1 sequencer inbox went silent (last batch at 05:24 UTC), and the batcher EOA was swept to the RSS3 Multisig. VSL bridge withdrawals are paused; pending withdrawals will be completed as part of the migration and $RSS3 on VSL will be claimable on Ethereum via a portal in the coming weeks. Added a `redWarning` and incident milestone on the project.

**L1StandardBridge — operator sweep added and used** (on-chain upgrade, new implementation `0x12665984...` deployed 2026-04-17 and activated before the halt). The new impl sets `operator = RSS3Multisig (0x8AC80fa0)` and exposes an operator-only `sweep(token, to, amount)` that transfers any ERC-20 held by the bridge to an arbitrary address with no withdrawal proof or delay. On 2026-04-22 06:29 UTC (block 24933678) the operator used this to move the full bridge escrow to the RSS3 Multisig in a single batched sweep: ~464,630,520 RSS3, 1,023 USDC, 284 USDT, and 0.84 WETH. Mirrors the pre-existing OptimismPortal `operator = WithdrawalOverwriterMultisig` (which can rewrite withdrawal calldata on finalization).

**SystemConfig modeling fix** (no on-chain upgrade — same impl `0x164883d4...` as before). With the L2 halted, the batcher's last 10 outgoing txs include 3 consolidation transfers into the RSS3 Multisig (one of 33.45 ETH), dropping its top-address ratio to 7/10 = 0.70. That trips the standard `opStackSequencerInbox` handler's 80% qualification threshold, which derives `sequencerInbox` from the batcher's tx pattern, so the field errored out. Fixed via a new `opstack/SystemConfig_rss3` template variant (scoped to RSS3's SystemConfig via `validAddresses`) that hardcodes `sequencerInbox` to `0xfFFF...12553` — the pre-halt discovered value, matching RSS3's chainId 12553 under the standard OP Stack predeploy convention and consistent with 47/50 (94%) of the batcher's outgoing txs over a 50-tx window going to that address.

L1StandardBridge: [diff](https://disco.l2beat.com/diff/eth:0xE27083804bFf17Ec05f4300a43b7c40F3E01e486/eth:0x12665984Ba38943C74D8504d4E8a41a96dE25E83)

## Watched changes

```diff
    contract ProxyAdmin (eth:0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.3.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract L1StandardBridge (eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. RSS3 is retiring VSL: this fork of the L1StandardBridge adds an operator-only sweep(token, to, amount) that transfers any ERC-20 held by the bridge to an arbitrary address, with no withdrawal proof or delay.
      template:
-        "opstack/L1StandardBridge"
      sourceHashes.1:
-        "0x6799eb37a55a04ec21fc5819a2f479c30a69b3e79258d12ac41c10342b9f76b1"
+        "0x4940bd1f0459679a56c4724a92058ea37f085b3bd72df87063c6c3f5b4381f5d"
      values.$implementation:
-        "eth:0xE27083804bFf17Ec05f4300a43b7c40F3E01e486"
+        "eth:0x12665984Ba38943C74D8504d4E8a41a96dE25E83"
      values.operator:
+        "eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      implementationNames.eth:0xE27083804bFf17Ec05f4300a43b7c40F3E01e486:
-        "L1StandardBridge"
      implementationNames.eth:0x12665984Ba38943C74D8504d4E8a41a96dE25E83:
+        "L1StandardBridge"
      category:
-        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract RSS3Multisig (eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438","description":"can call sweep(token, to, amount) to transfer any ERC-20 held by the L1StandardBridge to an arbitrary address — the mechanism RSS3 is using to move bridge escrow during the VSL → Ethereum migration.","role":".operator"}
      receivedPermissions.3.role:
-        ".$admin"
+        "admin"
      receivedPermissions.3.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

## Source code changes

```diff
.../L1StandardBridge/L1StandardBridge.sol             | 19 ++++++++++++++-----
 1 file changed, 14 insertions(+), 5 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760307209 (main branch discovery), not current.

```diff
    contract L1StandardBridge (eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. RSS3 is retiring VSL: this fork of the L1StandardBridge adds an operator-only sweep(token, to, amount) that transfers any ERC-20 held by the bridge to an arbitrary address, with no withdrawal proof or delay.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. RSS3 is retiring VSL: this fork of the L1StandardBridge adds an operator-only sweep(token, to, amount) that transfers any ERC-20 held by the bridge to an arbitrary address, with no withdrawal proof or delay."
    }
```

```diff
    contract SystemConfig (eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      template:
-        "opstack/SystemConfig"
+        "opstack/SystemConfig_rss3"
    }
```

Generated with discovered.json: 0x8fcd1236fe0bb02124f1863b1987ea1275be0273

# Diff at Sun, 12 Oct 2025 22:14:34 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@be19e15e05865ff8c557a70a542cd8d359ce8e39 block: 1729850135
- current timestamp: 1760307209

## Description

Changed batcher and proposer.

L2OutputOracle — same code, implementation upgraded to change PROPOSER  
https://disco.l2beat.com/diff/eth:0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5/eth:0xc451292a72a4bA2B34c4295c7Df58cE7d45F5d30

## Watched changes

```diff
    contract SystemConfig (eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
+        "eth:0xC180574374b8FdE9C5b40E0d5D34946b228b7316"
    }
```

```diff
    contract L2OutputOracle (eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$implementation:
-        "eth:0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"
+        "eth:0xc451292a72a4bA2B34c4295c7Df58cE7d45F5d30"
      values.$pastUpgrades.1:
+        ["2025-10-09T08:59:47.000Z","0xef115941c77982c1142c03cdc3e41e8060a6c169d64deadd1d4eee73248cd353",["eth:0xc451292a72a4bA2B34c4295c7Df58cE7d45F5d30"]]
      values.$upgradeCount:
-        1
+        2
+++ severity: HIGH
      values.proposer:
-        "eth:0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
+        "eth:0xa5CB506D2de132006204183E2f1869575cA646Bd"
      values.PROPOSER:
-        "eth:0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
+        "eth:0xa5CB506D2de132006204183E2f1869575cA646Bd"
      implementationNames.eth:0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5:
-        "L2OutputOracle"
      implementationNames.eth:0xc451292a72a4bA2B34c4295c7Df58cE7d45F5d30:
+        "L2OutputOracle"
    }
```

Generated with discovered.json: 0xc8f395d7ff246190799de791de2b1b4814af7ace

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x419efb63f08511d9fe720be0ce9b228e0231af7f

# Diff at Mon, 14 Jul 2025 12:46:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    EOA  (0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a) {
    +++ description: None
      address:
-        "0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
+        "eth:0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
    }
```

```diff
    EOA  (0x0244f7204b9c554306053Cc557e14D6Cbd40a33C) {
    +++ description: None
      address:
-        "0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
+        "eth:0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
    }
```

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      address:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.addressManager:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      values.owner:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      implementationNames.0x1075B29e5F7a911128C77F3989702E150C988904:
-        "ProxyAdmin"
      implementationNames.eth:0x1075B29e5F7a911128C77F3989702E150C988904:
+        "ProxyAdmin"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      address:
-        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
+        "eth:0x1D89222C28C3ba471be822203998f27Df4727C0b"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"
+        "eth:0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"
      values.$pastUpgrades.0.2.0:
-        "0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"
+        "eth:0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"
      values.bridge:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      values.BRIDGE:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      implementationNames.0x1D89222C28C3ba471be822203998f27Df4727C0b:
-        "Proxy"
      implementationNames.0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x1D89222C28C3ba471be822203998f27Df4727C0b:
+        "Proxy"
      implementationNames.eth:0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"
+        "eth:0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"
      values.$pastUpgrades.0.2.0:
-        "0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"
+        "eth:0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"
      values.guardian:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
+        "eth:0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      implementationNames.0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A:
-        "Proxy"
      implementationNames.0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f:
-        "SuperchainConfig"
      implementationNames.eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A:
+        "Proxy"
      implementationNames.eth:0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f:
+        "SuperchainConfig"
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0xE27083804bFf17Ec05f4300a43b7c40F3E01e486"
+        "eth:0xE27083804bFf17Ec05f4300a43b7c40F3E01e486"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      values.MESSENGER:
-        "0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      implementationNames.0x4cbab69108Aa72151EDa5A3c164eA86845f18438:
-        "L1ChugSplashProxy"
      implementationNames.0xE27083804bFf17Ec05f4300a43b7c40F3E01e486:
-        "L1StandardBridge"
      implementationNames.eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xE27083804bFf17Ec05f4300a43b7c40F3E01e486:
+        "L1StandardBridge"
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      address:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b"
+        "eth:0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b"
      values.$pastUpgrades.0.2.0:
-        "0xc5b17F1DF579D033DB17174B837fe4D2dF05b050"
+        "eth:0xc5b17F1DF579D033DB17174B837fe4D2dF05b050"
      values.$pastUpgrades.1.2.0:
-        "0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b"
+        "eth:0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b"
      values.guardian:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
+        "eth:0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      values.GUARDIAN:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
+        "eth:0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      values.L2_ORACLE:
-        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      values.l2Oracle:
-        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.operator:
-        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
+        "eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
      values.superchainConfig:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      values.SYSTEM_CONFIG:
-        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      values.systemConfig:
-        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      implementationNames.0x6A12432491bbbE8d3babf75F759766774C778Db4:
-        "Proxy"
      implementationNames.0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b:
-        "OptimismPortal"
      implementationNames.eth:0x6A12432491bbbE8d3babf75F759766774C778Db4:
+        "Proxy"
      implementationNames.eth:0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x6FD177Da12124769677C41AA83944f6efAfc7cd1) {
    +++ description: None
      address:
-        "0x6FD177Da12124769677C41AA83944f6efAfc7cd1"
+        "eth:0x6FD177Da12124769677C41AA83944f6efAfc7cd1"
    }
```

```diff
    EOA  (0x70f8b7f14eA00209A70a926134B86E5eb9f4317f) {
    +++ description: None
      address:
-        "0x70f8b7f14eA00209A70a926134B86E5eb9f4317f"
+        "eth:0x70f8b7f14eA00209A70a926134B86E5eb9f4317f"
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      values.owner:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      implementationNames.0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03:
-        "AddressManager"
      implementationNames.eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03:
+        "AddressManager"
    }
```

```diff
    EOA  (0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E) {
    +++ description: None
      address:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
+        "eth:0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"
+        "eth:0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"
      values.$pastUpgrades.0.2.0:
-        "0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"
+        "eth:0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"
      values.batcherHash:
-        "0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
+        "eth:0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
      values.owner:
-        "0xC4878516C198a919566773797e24af20DfdE6272"
+        "eth:0xC4878516C198a919566773797e24af20DfdE6272"
      values.sequencerInbox:
-        "0xfFFF000000000000000000000000000000012553"
+        "eth:0xfFFF000000000000000000000000000000012553"
      values.unsafeBlockSigner:
-        "0x6FD177Da12124769677C41AA83944f6efAfc7cd1"
+        "eth:0x6FD177Da12124769677C41AA83944f6efAfc7cd1"
      implementationNames.0x80e73D6BfC73c567032304C3891a06c2d9954d09:
-        "Proxy"
      implementationNames.0x164883d49DaEe18b3D621A24560D9bcD19Ad5407:
-        "SystemConfig"
      implementationNames.eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09:
+        "Proxy"
      implementationNames.eth:0x164883d49DaEe18b3D621A24560D9bcD19Ad5407:
+        "SystemConfig"
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0x4795EaC1a2581F2Db6419203D063711C5a90aD50"
+        "eth:0x4795EaC1a2581F2Db6419203D063711C5a90aD50"
      values.$pastUpgrades.0.2.0:
-        "0x4795EaC1a2581F2Db6419203D063711C5a90aD50"
+        "eth:0x4795EaC1a2581F2Db6419203D063711C5a90aD50"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
      values.PORTAL:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
      values.ResolvedDelegateProxy_addressManager:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      values.superchainConfig:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      implementationNames.0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C:
-        "ResolvedDelegateProxy"
      implementationNames.0x4795EaC1a2581F2Db6419203D063711C5a90aD50:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x4795EaC1a2581F2Db6419203D063711C5a90aD50:
+        "L1CrossDomainMessenger"
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      address:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"
+        "eth:0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"
      values.$members.1:
-        "0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF"
+        "eth:0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF"
      values.$members.2:
-        "0x70f8b7f14eA00209A70a926134B86E5eb9f4317f"
+        "eth:0x70f8b7f14eA00209A70a926134B86E5eb9f4317f"
      values.$members.3:
-        "0xf877475092Dc23AD9d367B27D48645d56564D310"
+        "eth:0xf877475092Dc23AD9d367B27D48645d56564D310"
      values.$members.4:
-        "0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
+        "eth:0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
      implementationNames.0x8AC80fa0993D95C9d6B8Cb494E561E6731038941:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x8AC80fa0993D95C9d6B8Cb494E561E6731038941:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
+        "eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0xf3EF9B6eE32366A625d84910c53eB20024043A70"
+        "eth:0xf3EF9B6eE32366A625d84910c53eB20024043A70"
      values.$pastUpgrades.0.2.0:
-        "0xf3EF9B6eE32366A625d84910c53eB20024043A70"
+        "eth:0xf3EF9B6eE32366A625d84910c53eB20024043A70"
      values.messenger:
-        "0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      values.MESSENGER:
-        "0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      implementationNames.0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8:
-        "Proxy"
      implementationNames.0xf3EF9B6eE32366A625d84910c53eB20024043A70:
-        "L1ERC721Bridge"
      implementationNames.eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8:
+        "Proxy"
      implementationNames.eth:0xf3EF9B6eE32366A625d84910c53eB20024043A70:
+        "L1ERC721Bridge"
    }
```

```diff
    EOA  (0xB5C248B428f9b2D8E8a03eE016760145b84098a9) {
    +++ description: None
      address:
-        "0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
+        "eth:0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
    }
```

```diff
    EOA  (0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD) {
    +++ description: None
      address:
-        "0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"
+        "eth:0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"
    }
```

```diff
    EOA  (0xC4878516C198a919566773797e24af20DfdE6272) {
    +++ description: None
      address:
-        "0xC4878516C198a919566773797e24af20DfdE6272"
+        "eth:0xC4878516C198a919566773797e24af20DfdE6272"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      address:
-        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
+        "eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
+        "eth:0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
      values.$members.1:
-        "0xf877475092Dc23AD9d367B27D48645d56564D310"
+        "eth:0xf877475092Dc23AD9d367B27D48645d56564D310"
      values.$members.2:
-        "0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF"
+        "eth:0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF"
      values.$members.3:
-        "0x70f8b7f14eA00209A70a926134B86E5eb9f4317f"
+        "eth:0x70f8b7f14eA00209A70a926134B86E5eb9f4317f"
      values.$members.4:
-        "0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"
+        "eth:0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"
      implementationNames.0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      values.$admin:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      values.$implementation:
-        "0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"
+        "eth:0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"
      values.$pastUpgrades.0.2.0:
-        "0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"
+        "eth:0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"
+++ severity: HIGH
      values.challenger:
-        "0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
+        "eth:0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
      values.CHALLENGER:
-        "0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
+        "eth:0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
+++ severity: HIGH
      values.proposer:
-        "0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
+        "eth:0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
      values.PROPOSER:
-        "0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
+        "eth:0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
      implementationNames.0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10:
-        "Proxy"
      implementationNames.0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5:
-        "L2OutputOracle"
      implementationNames.eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10:
+        "Proxy"
      implementationNames.eth:0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5:
+        "L2OutputOracle"
    }
```

```diff
    EOA  (0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF) {
    +++ description: None
      address:
-        "0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF"
+        "eth:0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF"
    }
```

```diff
    EOA  (0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7) {
    +++ description: None
      address:
-        "0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
+        "eth:0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"
    }
```

```diff
    EOA  (0xf877475092Dc23AD9d367B27D48645d56564D310) {
    +++ description: None
      address:
-        "0xf877475092Dc23AD9d367B27D48645d56564D310"
+        "eth:0xf877475092Dc23AD9d367B27D48645d56564D310"
    }
```

```diff
    EOA  (0xfFFF000000000000000000000000000000012553) {
    +++ description: None
      address:
-        "0xfFFF000000000000000000000000000000012553"
+        "eth:0xfFFF000000000000000000000000000000012553"
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
```

```diff
+   Status: CREATED
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

```diff
+   Status: CREATED
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

Generated with discovered.json: 0x118d7de59b6f952b97258b444ad509fb42429f4e

# Diff at Fri, 04 Jul 2025 12:19:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    EOA  (0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      receivedPermissions.1.from:
-        "ethereum:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
    }
```

```diff
    EOA  (0x0244f7204b9c554306053Cc557e14D6Cbd40a33C) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
    }
```

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x1D89222C28C3ba471be822203998f27Df4727C0b"
+        "eth:0x1D89222C28C3ba471be822203998f27Df4727C0b"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      directlyReceivedPermissions.7.from:
-        "ethereum:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
+        "eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
    }
```

```diff
    EOA  (0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      receivedPermissions.1.from:
-        "ethereum:0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.2.from:
-        "ethereum:0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.0.from:
-        "ethereum:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "eth:0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      receivedPermissions.1.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.1.from:
-        "ethereum:0x1D89222C28C3ba471be822203998f27Df4727C0b"
+        "eth:0x1D89222C28C3ba471be822203998f27Df4727C0b"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.2.from:
-        "ethereum:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "eth:0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      receivedPermissions.3.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.3.from:
-        "ethereum:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "eth:0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      receivedPermissions.4.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.4.from:
-        "ethereum:0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.5.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.5.from:
-        "ethereum:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      receivedPermissions.6.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.6.from:
-        "ethereum:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
+        "eth:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C"
      receivedPermissions.7.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.7.from:
-        "ethereum:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
+        "eth:0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
      receivedPermissions.8.from:
-        "ethereum:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"
+        "eth:0x1075B29e5F7a911128C77F3989702E150C988904"
    }
```

```diff
    EOA  (0xB5C248B428f9b2D8E8a03eE016760145b84098a9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      receivedPermissions.1.from:
-        "ethereum:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "eth:0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
    }
```

```diff
    EOA  (0xC4878516C198a919566773797e24af20DfdE6272) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "eth:0x80e73D6BfC73c567032304C3891a06c2d9954d09"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "eth:0x6A12432491bbbE8d3babf75F759766774C778Db4"
    }
```

Generated with discovered.json: 0x40c9ad057b58a3f1b8a2d12cb71278334ad79042

# Diff at Mon, 16 Jun 2025 08:42:45 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C","role":"admin"}
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0x1075B29e5F7a911128C77F3989702E150C988904"
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C","role":"admin","via":[{"address":"ethereum:0x1075B29e5F7a911128C77F3989702E150C988904"}]}
    }
```

Generated with discovered.json: 0xfc15f8338ec889b47db424b6790047865efdacec

# Diff at Fri, 30 May 2025 07:14:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 21041870
- current block number: 21041870

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xfe3d9877ff5f5fb62f3b8107223a8d2c5a2721b2

# Diff at Fri, 23 May 2025 09:41:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21041870
- current block number: 21041870

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    EOA  (0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    EOA  (0x0244f7204b9c554306053Cc557e14D6Cbd40a33C) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.7.role:
+        "admin"
      directlyReceivedPermissions.6.role:
+        "admin"
      directlyReceivedPermissions.5.role:
+        "admin"
      directlyReceivedPermissions.4.role:
+        "admin"
      directlyReceivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      directlyReceivedPermissions.3.from:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
      directlyReceivedPermissions.3.description:
-        "set and change address mappings."
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      directlyReceivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.1.from:
-        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
+        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      directlyReceivedPermissions.1.description:
+        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.from:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      directlyReceivedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    EOA  (0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"guard","from":"0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A","role":".guardian"}
      receivedPermissions.1.from:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.1.role:
+        ".GUARDIAN"
      receivedPermissions.0.role:
+        ".guardian"
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.3.from:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
+        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
      receivedPermissions.3.description:
-        "set and change address mappings."
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.2.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
+        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      receivedPermissions.1.description:
+        "set and change address mappings."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.from:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      receivedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xB5C248B428f9b2D8E8a03eE016760145b84098a9) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"challenge","from":"0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10","role":".CHALLENGER"}
      receivedPermissions.0.role:
+        ".challenger"
    }
```

```diff
    EOA  (0xC4878516C198a919566773797e24af20DfdE6272) {
    +++ description: None
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      receivedPermissions.0.role:
+        ".operator"
    }
```

Generated with discovered.json: 0xd0db5e8565da440a28269703ce385c545f0e74b0

# Diff at Tue, 29 Apr 2025 08:19:10 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21041870
- current block number: 21041870

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E","via":[]},{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      issuedPermissions:
-        [{"permission":"guard","to":"0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E","via":[]},{"permission":"interact","to":"0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d","description":"can overwrite the calldata of any withdrawals in the OptimismPortal on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.","via":[]},{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","description":"set and change address mappings.","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0xC4878516C198a919566773797e24af20DfdE6272","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x0244f7204b9c554306053Cc557e14D6Cbd40a33C","via":[]},{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0xB5C248B428f9b2D8E8a03eE016760145b84098a9","via":[]},{"permission":"propose","to":"0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a","via":[]},{"permission":"upgrade","to":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}]
    }
```

Generated with discovered.json: 0x29169f1e2094d956738e39504b244d85365c4a33

# Diff at Thu, 27 Mar 2025 11:15:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21041870
- current block number: 21041870

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x58e806341fd0f246b757a09de51696bbf18e94a2

# Diff at Wed, 19 Mar 2025 13:05:20 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract undefined (0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xB5C248B428f9b2D8E8a03eE016760145b84098a9) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x1da9e5e15b382f68d2b6445043095a4bf6f493da

# Diff at Tue, 04 Mar 2025 11:26:15 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        false
      values.opStackDA.isUsingCelestia:
+        false
    }
```

Generated with discovered.json: 0x305b9de86ed59f44f9a1e45cc9378492210ddf12

# Diff at Tue, 04 Mar 2025 10:39:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      sinceBlock:
+        19387056
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      sinceBlock:
+        19387057
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        19387056
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        19387057
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      sinceBlock:
+        19387057
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        19387056
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        19387057
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        19387057
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      sinceBlock:
+        19387056
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        19387057
    }
```

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      sinceBlock:
+        21017896
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        19387057
    }
```

Generated with discovered.json: 0x827db383bfb204298b2793b3e610f477e33d898c

# Diff at Wed, 26 Feb 2025 10:33:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21041870
- current block number: 21041870

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xdd30ba59bb6fbe26ea3c77570add126a45d84891

# Diff at Fri, 21 Feb 2025 14:10:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d219f271711b2cf7a164e3443bead5e4957d13a8 block: 21041870
- current block number: 21041870

## Description

Config related: Change some severities and add templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta.proposer:
+        {"severity":"HIGH"}
      fieldMeta.challenger:
+        {"severity":"HIGH"}
      fieldMeta.deletedOutputs:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x181b77bd27bf23242bac6569de30ba098522c83f

# Diff at Fri, 21 Feb 2025 09:00:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1cf9ec35847912163c4b663a633e258a434c0bca block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      categories:
-        ["Upgrades&Governance"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      categories:
-        ["Core"]
    }
```

Generated with discovered.json: 0x1ddaf4de210dc7ba8e5d0a3dacb93a7ee3e1ccdb

# Diff at Mon, 10 Feb 2025 19:04:32 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@3756adff7c1ac86d8af3374a90a75c1999aae2b3 block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isUsingEigenDA:
+        false
    }
```

Generated with discovered.json: 0xd99930435ea59a7c6531725e817baf48f7371ffd

# Diff at Tue, 04 Feb 2025 12:31:57 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21041870
- current block number: 21041870

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      issuedPermissions.1.permission:
-        "guard"
+        "interact"
      issuedPermissions.1.to:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
+        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
      issuedPermissions.1.description:
+        "can overwrite the calldata of any withdrawals in the OptimismPortal on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts."
      issuedPermissions.0.permission:
-        "configure"
+        "guard"
      issuedPermissions.0.to:
-        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
+        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.0.description:
-        "can overwrite the calldata of any withdrawals in the OptimismPortal on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts."
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      receivedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xa5bb7f81524034b05ebf736a08aafc100e301ae7

# Diff at Mon, 20 Jan 2025 11:10:00 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21041870
- current block number: 21041870

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.7.target:
-        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      directlyReceivedPermissions.7.from:
+        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      directlyReceivedPermissions.6.target:
-        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      directlyReceivedPermissions.6.from:
+        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      directlyReceivedPermissions.5.target:
-        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      directlyReceivedPermissions.5.from:
+        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      directlyReceivedPermissions.4.target:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      directlyReceivedPermissions.4.from:
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      directlyReceivedPermissions.3.target:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      directlyReceivedPermissions.3.from:
+        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      directlyReceivedPermissions.2.target:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      directlyReceivedPermissions.2.from:
+        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      directlyReceivedPermissions.1.target:
-        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
      directlyReceivedPermissions.1.from:
+        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
      directlyReceivedPermissions.0.target:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      directlyReceivedPermissions.0.from:
+        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.1.via.0.delay:
-        0
      issuedPermissions.1.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.target:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.0.to:
+        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      issuedPermissions.0.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.description:
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      issuedPermissions.2.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.1.target:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.1.to:
+        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.0.target:
-        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
      issuedPermissions.0.to:
+        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
      issuedPermissions.0.description:
+        "can overwrite the calldata of any withdrawals in the OptimismPortal on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts."
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.via.0.description:
-        "set and change address mappings."
      issuedPermissions.0.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.1.target:
-        "0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
      issuedPermissions.1.to:
+        "0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
      issuedPermissions.0.target:
-        "0xC4878516C198a919566773797e24af20DfdE6272"
      issuedPermissions.0.to:
+        "0xC4878516C198a919566773797e24af20DfdE6272"
      issuedPermissions.0.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.7.target:
-        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      receivedPermissions.7.from:
+        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      receivedPermissions.6.target:
-        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      receivedPermissions.6.from:
+        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      receivedPermissions.5.target:
-        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      receivedPermissions.5.from:
+        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      receivedPermissions.4.target:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.4.from:
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.3.target:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      receivedPermissions.3.from:
+        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      receivedPermissions.2.target:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      receivedPermissions.2.from:
+        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
      receivedPermissions.1.target:
-        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
      receivedPermissions.1.from:
+        "0x1D89222C28C3ba471be822203998f27Df4727C0b"
      receivedPermissions.0.target:
-        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      receivedPermissions.0.from:
+        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      directlyReceivedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
      directlyReceivedPermissions.0.from:
+        "0x1075B29e5F7a911128C77F3989702E150C988904"
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
    }
```

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      receivedPermissions.0.from:
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.2.via.0.delay:
-        0
      issuedPermissions.2.to:
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.1.target:
-        "0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
      issuedPermissions.1.to:
+        "0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a"
      issuedPermissions.0.target:
-        "0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
      issuedPermissions.0.to:
+        "0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
    }
```

Generated with discovered.json: 0xcdc766d35b2b974f5ac75b1bf0d8870c1405d8ef

# Diff at Wed, 08 Jan 2025 09:06:35 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@deefa974378c2cd6b74f061e1f5a494bbbe1d63a block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain."
    }
```

Generated with discovered.json: 0x81b34f5d7b9b126b3ca1f4eefb9f610d917e046f

# Diff at Fri, 01 Nov 2024 12:24:00 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cd1f0e71bb08ce16b2084a11b768538e8aa6ba8c block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.3.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      description:
-        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      issuedPermissions.0.via.0.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.3.description:
-        "upgrading bridge implementation allows to access all funds and change every system component."
+        "upgrading the bridge implementation can give access to all funds escrowed therein."
    }
```

Generated with discovered.json: 0xcc7cea3db76aab44e75a63ca463e7f1b8e9fdf41

# Diff at Tue, 29 Oct 2024 13:17:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7b3fc9dc9074e1d423b48522c3f0273c86aab54a block: 21041870
- current block number: 21041870

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21041870 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      fieldMeta:
+        {"FINALIZATION_PERIOD_SECONDS":{"description":"Challenge period (Number of seconds until a state root is finalized)."}}
    }
```

Generated with discovered.json: 0x701e6a346f897333eefd6ceae8172660a88a4fc3

# Diff at Fri, 25 Oct 2024 09:55:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e7501f424c0cea9b5438386ee76e509448999836 block: 21027285
- current block number: 21041870

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21027285 (main branch discovery), not current.

```diff
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d) {
    +++ description: None
      values.getOwners:
-        ["0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7","0xf877475092Dc23AD9d367B27D48645d56564D310","0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF","0x70f8b7f14eA00209A70a926134B86E5eb9f4317f","0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD"]
      values.getThreshold:
-        3
      template:
+        "GnosisSafe"
    }
```

Generated with discovered.json: 0xb96a6f6354ef4f3a4167d998bf12ffa82449c437

# Diff at Wed, 23 Oct 2024 09:07:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2734bfe28641dfdb3277a5800faf0a057c08a58f block: 20920298
- current block number: 21027285

## Description

OptimismPortal upgrade: An 'operator' address is introduced that can call a new `finalizeWithdrawalTransaction()` with additional arbitrary calldata that then replaces the calldata of the transaction being finalized. This allows arbitrary rerouting of funds or using legitimate withdrawals to make arbitrary (malicious) calls.

## Watched changes

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      template:
-        "opstack/OptimismPortal"
      sourceHashes.1:
-        "0x347fa20f8dfc82ef7433b3eb7915a248528d908fc77907c0d879f96a00106732"
+        "0x84fc56b8558ed12594b26997990b30e8da2a496417a7d467aa0e31e5281f9168"
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.1.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.1.via.0:
-        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
      issuedPermissions.0.permission:
-        "guard"
+        "configure"
      issuedPermissions.0.target:
-        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
+        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
      values.$implementation:
-        "0xc5b17F1DF579D033DB17174B837fe4D2dF05b050"
+        "0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b"
      values.$pastUpgrades.1:
+        ["2024-10-22T16:54:35.000Z","0x8a4278f30ca52243ebf1afe80f5ec3edcb73f34f9e826f8523c30029bbd7fbd8",["0x491825c073DaE5b31b0AAE4c01f2EBEa254c838b"]]
      values.$upgradeCount:
-        1
+        2
      values.operator:
+        "0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d"
    }
```

```diff
+   Status: CREATED
    contract WithdrawalOverwriterMultisig (0xC4f81F990b47c12144e74A901162A2cFDf4b5a9d)
    +++ description: None
```

## Source code changes

```diff
.../OptimismPortal/OptimismPortal.sol              |   92 +-
 .../.flat/WithdrawalOverwriterMultisig/Safe.sol    | 1088 ++++++++++++++++++++
 .../WithdrawalOverwriterMultisig/SafeProxy.p.sol   |   37 +
 3 files changed, 1213 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20920298 (main branch discovery), not current.

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts.
      description:
-        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals. This fork of the OptimismPortal also allows an 'operator' address to overwrite the calldata of withdrawals on finalization, potentially stealing the withdrawn funds or calling arbitrary contracts."
    }
```

Generated with discovered.json: 0x57905eb79d2acfebb39b6a28309330bf11266da6

# Diff at Mon, 21 Oct 2024 12:47:58 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e660599f23a07618fe949a07be1f516ce44f1914 block: 20920298
- current block number: 20920298

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20920298 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      descriptions:
-        ["This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."]
      description:
+        "This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      descriptions:
-        ["The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."]
      description:
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token."
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      descriptions:
-        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
      description:
+        "The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      descriptions:
-        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
      description:
+        "Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      descriptions:
-        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      description:
+        "Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      descriptions:
-        ["Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."]
      description:
+        "Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function."
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      descriptions:
-        ["Used to bridge ERC-721 tokens from host chain to this chain."]
      description:
+        "Used to bridge ERC-721 tokens from host chain to this chain."
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      descriptions:
-        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
      description:
+        "Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."
    }
```

Generated with discovered.json: 0x3ac3fd7a820ffc48067ba8509573f0bdacfd6ee5

# Diff at Mon, 21 Oct 2024 11:09:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20920298
- current block number: 20920298

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20920298 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"]
      values.$pastUpgrades.0.1:
-        ["0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"]
+        "0x3fba5f65d3277137204676386e5de332c424ca77b663db18217208a5bf51c9b8"
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$pastUpgrades.0.2:
+        ["0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"]
      values.$pastUpgrades.0.1:
-        ["0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"]
+        "0x2b732497bbc3e54e9219dc92d12733c4b3458a5e14e627ee66cd7a399cb10efc"
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$pastUpgrades.0.2:
+        ["0xc5b17F1DF579D033DB17174B837fe4D2dF05b050"]
      values.$pastUpgrades.0.1:
-        ["0xc5b17F1DF579D033DB17174B837fe4D2dF05b050"]
+        "0xf0bc6764b37887769bf86c0f3a552202882bfc8ebc494878e036138bc6484b22"
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$pastUpgrades.0.2:
+        ["0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"]
      values.$pastUpgrades.0.1:
-        ["0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"]
+        "0xd8bea06bed1d49c24253b1cf0b680af657da740b5e5be30b48c35b3753f1b15f"
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$pastUpgrades.0.2:
+        ["0x4795EaC1a2581F2Db6419203D063711C5a90aD50"]
      values.$pastUpgrades.0.1:
-        ["0x4795EaC1a2581F2Db6419203D063711C5a90aD50"]
+        "0x5b27c6bfac512f2eaa0dfd5a8b96d5a95243705975b6017939c838071cae4e26"
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$pastUpgrades.0.2:
+        ["0xf3EF9B6eE32366A625d84910c53eB20024043A70"]
      values.$pastUpgrades.0.1:
-        ["0xf3EF9B6eE32366A625d84910c53eB20024043A70"]
+        "0x19166ad5b28fd3ead0aa0e6d50ece2863f9956e382900f3ac3e9237b9c7dc4d2"
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$pastUpgrades.0.2:
+        ["0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"]
      values.$pastUpgrades.0.1:
-        ["0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"]
+        "0x6c9969133e045a979b80cc57267cc027df208d64ee71ab146a31855f74cdd96a"
    }
```

Generated with discovered.json: 0x9ba0b6958ebb935a7f2670e2f637c4439babd018

# Diff at Wed, 16 Oct 2024 11:39:47 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a3d139b799cc0b28e5e912febb17464d4e5aef5d block: 20920298
- current block number: 20920298

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20920298 (main branch discovery), not current.

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.0.via.0:
-        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "guard"
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "0x7ef00577fAAa44D0491970D6516eB7b90EC3c80E"
      issuedPermissions.0.via.0:
-        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "sequence"
      issuedPermissions.1.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "0x0244f7204b9c554306053Cc557e14D6Cbd40a33C"
      issuedPermissions.1.via.0:
-        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions.2:
+        {"permission":"upgrade","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}]}
      issuedPermissions.1:
+        {"permission":"propose","target":"0x0016b6bacD56a0D1DaFdA52d06B7eFe65AA0816a","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "challenge"
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "0xB5C248B428f9b2D8E8a03eE016760145b84098a9"
      issuedPermissions.0.via.0:
-        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

Generated with discovered.json: 0x2c5c1082ea8c786c9d5cdac41ae41e85883ae102

# Diff at Mon, 14 Oct 2024 10:55:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20920298
- current block number: 20920298

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20920298 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      template:
-        "opstack/ProxyAdmin"
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x96d2f0fa1bd83ebd61ba6a2351c64c7fda7aa580b11ea67bb6bf4338e5c28512"]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xc8499f9201a44a50616e551c4310400af4a2e940806a884e8ebefd8d26446dca"]
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x65dcaf0bdde7cc90f916020b1615321a4b086bfd802f2c27f6ed226fc486b65d"]
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This contract can store any token.
      sourceHashes:
+        ["0xbfb58685ff2f2f07eaa01a3c4e3c33c97686bfd3ae7c50c49f9da6ef5098cb31","0x6799eb37a55a04ec21fc5819a2f479c30a69b3e79258d12ac41c10342b9f76b1"]
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x347fa20f8dfc82ef7433b3eb7915a248528d908fc77907c0d879f96a00106732"]
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sourceHashes:
+        ["0xdc86a850f11dc2b5c0472a05d0e3c14f239baf2c3b1ab19631591b0827985380"]
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0x23906eab59a5d34b78a6e0c14f84da0cf651dab8b02049d1dd24c9ca2ed38d25"]
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes:
+        ["0x20a2eb4d3677fc8a15e944f7b1843acd01b2e92acdc4c7a7f7a35b07b891149b","0xa5412b02e8b3af8383f1867f3324f5951f12edb80be357efdbc8b1c9df0aca59"]
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xd94510e3fe5d022d391bd48ca1c159a4ac4457403b9326aaaba5bda5d5d4b59e"]
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes:
+        ["0x7913a1d7d0c47796c94eb6f8fd87a89ae9f2716eda57c9be4fd2b27c70bed617","0xdbe40da010f1cfaa643259f5ca1e966b3c7ecdae7b0af2d8aa07a6181a307831"]
    }
```

Generated with discovered.json: 0x5615523f24add164c727daf4ee713f6813a72ce6

# Diff at Wed, 09 Oct 2024 13:10:43 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@37683e2b3d0587372f886eef49e921277810c8bf block: 20920298
- current block number: 20920298

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20920298 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.0.description:
+        "set and change address mappings."
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions.0.via.0.description:
+        "set and change address mappings."
      descriptions:
+        ["Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts."]
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.0.description:
+        "set and change address mappings."
    }
```

Generated with discovered.json: 0x606ecfcb4ae720b9aa388d092f89a7e59b79e51c

# Diff at Tue, 08 Oct 2024 16:28:48 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@bca55174129419533cd4173605c170ea99ac6f98 block: 19918622
- current block number: 20920298

## Description

Move to discovery driven data.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      directlyReceivedPermissions.3.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      template:
+        "opstack/SuperchainConfigFake"
      descriptions:
+        ["This is NOT the shared SuperchainConfig of the OP stack Superchain. This SuperchainConfig contract manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."]
      categories:
+        ["Upgrades&Governance"]
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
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
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      template:
+        "opstack/OptimismPortal"
      descriptions:
+        ["The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals."]
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions.1:
+        {"permission":"upgrade","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.target:
-        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
+        "0xC4878516C198a919566773797e24af20DfdE6272"
      issuedPermissions.0.via.0:
-        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
      template:
+        "opstack/SystemConfig"
      descriptions:
+        ["Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address."]
      fieldMeta:
+        {"gasLimit":{"severity":"LOW","description":"Gas limit for blocks on L2."}}
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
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
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      receivedPermissions.3.description:
+        "upgrading bridge implementation allows to access all funds and change every system component."
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      template:
+        "opstack/L1ERC721Bridge"
      descriptions:
+        ["Used to bridge ERC-721 tokens from host chain to this chain."]
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      template:
+        "opstack/L2OutputOracle"
      descriptions:
+        ["Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots."]
    }
```

Generated with discovered.json: 0x41b63f5f532e94826eab047f8afbd6c401831328

# Diff at Tue, 01 Oct 2024 10:54:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:47.000Z",["0xa5a46DAaDAF1b2ae96F6FE85Ae81470126967A0E"]]]
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:35.000Z",["0x314774a6Cfc3838E5a5a1DE3723EEa995aAD4e8f"]]]
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: None
      values.$pastUpgrades:
+        []
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:59.000Z",["0xc5b17F1DF579D033DB17174B837fe4D2dF05b050"]]]
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:47.000Z",["0x164883d49DaEe18b3D621A24560D9bcD19Ad5407"]]]
    }
```

```diff
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:59.000Z",["0x4795EaC1a2581F2Db6419203D063711C5a90aD50"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:47.000Z",["0xf3EF9B6eE32366A625d84910c53eB20024043A70"]]]
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-08T01:05:59.000Z",["0x5Fe6BFbb2C2c78c0baF0bFbb86420903E2E9f8a5"]]]
    }
```

Generated with discovered.json: 0xa7e13a53a879a34654aed3ae57687f6621e32bca

# Diff at Sun, 08 Sep 2024 17:19:36 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"configure","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[]}]
      receivedPermissions:
-        [{"permission":"configure","target":"0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"},{"permission":"upgrade","target":"0x1D89222C28C3ba471be822203998f27Df4727C0b"},{"permission":"upgrade","target":"0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"},{"permission":"upgrade","target":"0x4cbab69108Aa72151EDa5A3c164eA86845f18438"},{"permission":"upgrade","target":"0x6A12432491bbbE8d3babf75F759766774C778Db4"},{"permission":"upgrade","target":"0x80e73D6BfC73c567032304C3891a06c2d9954d09"},{"permission":"upgrade","target":"0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"},{"permission":"upgrade","target":"0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"}]
      directlyReceivedPermissions:
+        [{"permission":"configure","target":"0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"},{"permission":"upgrade","target":"0x1D89222C28C3ba471be822203998f27Df4727C0b"},{"permission":"upgrade","target":"0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"},{"permission":"upgrade","target":"0x4cbab69108Aa72151EDa5A3c164eA86845f18438"},{"permission":"upgrade","target":"0x6A12432491bbbE8d3babf75F759766774C778Db4"},{"permission":"upgrade","target":"0x80e73D6BfC73c567032304C3891a06c2d9954d09"},{"permission":"upgrade","target":"0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"},{"permission":"upgrade","target":"0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      descriptions:
-        ["It can act on behalf of 0x1075B29e5F7a911128C77F3989702E150C988904, inheriting its permissions."]
      receivedPermissions.7:
+        {"permission":"upgrade","target":"0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.6:
+        {"permission":"upgrade","target":"0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.5:
+        {"permission":"upgrade","target":"0x80e73D6BfC73c567032304C3891a06c2d9954d09","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.4:
+        {"permission":"upgrade","target":"0x6A12432491bbbE8d3babf75F759766774C778Db4","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","target":"0x4cbab69108Aa72151EDa5A3c164eA86845f18438","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.2:
+        {"permission":"upgrade","target":"0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0x1D89222C28C3ba471be822203998f27Df4727C0b","via":[{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]}
      receivedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"
      receivedPermissions.0.via:
+        [{"address":"0x1075B29e5F7a911128C77F3989702E150C988904"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0x1075B29e5F7a911128C77F3989702E150C988904"}]
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1075B29e5F7a911128C77F3989702E150C988904"
+        "0x8AC80fa0993D95C9d6B8Cb494E561E6731038941"
      issuedPermissions.0.via.0:
+        {"address":"0x1075B29e5F7a911128C77F3989702E150C988904","delay":0}
    }
```

Generated with discovered.json: 0xbd6a2b8c24451b33c76dff8a55868616679feab0

# Diff at Fri, 30 Aug 2024 07:57:41 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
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
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: It can act on behalf of 0x1075B29e5F7a911128C77F3989702E150C988904, inheriting its permissions.
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x8820e1df46deadbe8dc596af1bed82d9a9531578

# Diff at Fri, 23 Aug 2024 09:54:57 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: None
      values.$upgradeCount:
+        0
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xa155401972955992bb59a29a1611b9066d037e29

# Diff at Wed, 21 Aug 2024 10:05:30 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x1D89222C28C3ba471be822203998f27Df4727C0b","0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A","0x4cbab69108Aa72151EDa5A3c164eA86845f18438","0x6A12432491bbbE8d3babf75F759766774C778Db4","0x80e73D6BfC73c567032304C3891a06c2d9954d09","0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8","0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"],"configure":["0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"]}
      issuedPermissions:
+        [{"permission":"configure","target":"0x8AC80fa0993D95C9d6B8Cb494E561E6731038941","via":[]}]
      receivedPermissions:
+        [{"permission":"configure","target":"0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03","via":[]},{"permission":"upgrade","target":"0x1D89222C28C3ba471be822203998f27Df4727C0b","via":[]},{"permission":"upgrade","target":"0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A","via":[]},{"permission":"upgrade","target":"0x4cbab69108Aa72151EDa5A3c164eA86845f18438","via":[]},{"permission":"upgrade","target":"0x6A12432491bbbE8d3babf75F759766774C778Db4","via":[]},{"permission":"upgrade","target":"0x80e73D6BfC73c567032304C3891a06c2d9954d09","via":[]},{"permission":"upgrade","target":"0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8","via":[]},{"permission":"upgrade","target":"0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10","via":[]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"configure","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: It can act on behalf of 0x1075B29e5F7a911128C77F3989702E150C988904, inheriting its permissions.
      assignedPermissions:
-        {"configure":["0x1075B29e5F7a911128C77F3989702E150C988904"]}
      receivedPermissions:
+        [{"permission":"configure","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

```diff
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1075B29e5F7a911128C77F3989702E150C988904","via":[]}]
    }
```

Generated with discovered.json: 0x8f77c054bc29debe4770507a3950fbc1937eb613

# Diff at Fri, 09 Aug 2024 12:01:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      assignedPermissions.upgrade.6:
-        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
+        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
      assignedPermissions.upgrade.5:
-        "0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"
+        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
      assignedPermissions.upgrade.4:
-        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
+        "0x80e73D6BfC73c567032304C3891a06c2d9954d09"
      assignedPermissions.upgrade.3:
-        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
+        "0x6A12432491bbbE8d3babf75F759766774C778Db4"
      assignedPermissions.upgrade.2:
-        "0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8"
+        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
      assignedPermissions.upgrade.1:
-        "0x4cbab69108Aa72151EDa5A3c164eA86845f18438"
+        "0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A"
    }
```

Generated with discovered.json: 0x2df3d0243a85d5ee807aaadb8416bb012401fafd

# Diff at Fri, 09 Aug 2024 10:11:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x1D89222C28C3ba471be822203998f27Df4727C0b","0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A","0x4cbab69108Aa72151EDa5A3c164eA86845f18438","0x6A12432491bbbE8d3babf75F759766774C778Db4","0x80e73D6BfC73c567032304C3891a06c2d9954d09","0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8","0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10"]
      assignedPermissions.owner:
-        ["0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"]
      assignedPermissions.upgrade:
+        ["0x1D89222C28C3ba471be822203998f27Df4727C0b","0x4cbab69108Aa72151EDa5A3c164eA86845f18438","0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8","0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A","0x6A12432491bbbE8d3babf75F759766774C778Db4","0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10","0x80e73D6BfC73c567032304C3891a06c2d9954d09"]
      assignedPermissions.configure:
+        ["0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03"]
    }
```

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: It can act on behalf of 0x1075B29e5F7a911128C77F3989702E150C988904, inheriting its permissions.
      assignedPermissions.owner:
-        ["0x1075B29e5F7a911128C77F3989702E150C988904"]
      assignedPermissions.configure:
+        ["0x1075B29e5F7a911128C77F3989702E150C988904"]
      values.$multisigThreshold:
-        "3 of 5 (60%)"
      values.getOwners:
-        ["0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD","0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF","0x70f8b7f14eA00209A70a926134B86E5eb9f4317f","0xf877475092Dc23AD9d367B27D48645d56564D310","0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"]
      values.getThreshold:
-        3
      values.$members:
+        ["0xc06d32F7C20f100C7b8657dE2b24f201A46BC3DD","0xEE52b76e6A9F6eA669F8A99bb63b113819cDCbEF","0x70f8b7f14eA00209A70a926134B86E5eb9f4317f","0xf877475092Dc23AD9d367B27D48645d56564D310","0xF209b7Bbadf8d9518a822aEaa7119B38b17377A7"]
      values.$threshold:
+        3
      values.multisigThreshold:
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xee4f6be5b2d5f05f7142e38e8024cc140d32c88f

# Diff at Thu, 18 Jul 2024 10:33:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 19918622
- current block number: 19918622

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19918622 (main branch discovery), not current.

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      descriptions:
+        ["It can act on behalf of 0x1075B29e5F7a911128C77F3989702E150C988904, inheriting its permissions."]
    }
```

Generated with discovered.json: 0x9963e2a9b04d67dd01372b53ad8c847f8a21bd3e

# Diff at Wed, 03 Apr 2024 08:59:57 GMT:

- chain: ethereum
- author: maciekop (<maciej.opala@l2beat.com>)
- comparing to: main@34d9eb99e785ccac44323b84405d78f9783b5cc2 block: 19538724
- current block number: 19574205

## Description

Rediscovery with new field added (upgradeability.threshold)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19538724 (main branch discovery), not current.

```diff
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941) {
    +++ description: None
      upgradeability.threshold:
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x44381074df3e7dfeb3cd439c907c54ebb8ccef93

# Diff at Thu, 28 Mar 2024 10:04:08 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 19531894

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1075B29e5F7a911128C77F3989702E150C988904)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x1D89222C28C3ba471be822203998f27Df4727C0b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x3e5FaB39eD4eFB4fc29A5201059AE819f2f0418A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x4cbab69108Aa72151EDa5A3c164eA86845f18438)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x6A12432491bbbE8d3babf75F759766774C778Db4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (0x75D340E5BF2eAbC39A04AF4229Ce7875B4A73B03)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (0x80e73D6BfC73c567032304C3891a06c2d9954d09)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0x892CAa506c86C5101f5eC11C6f09589c9dC8A85C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RSS3Multisig (0x8AC80fa0993D95C9d6B8Cb494E561E6731038941)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x938D0Bb4B584d4F6f793fCB7808cA2Eea15B69A8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0xE6f24d2C32B3109B18ed33cF08eFb490b1e09C10)
    +++ description: None
```

