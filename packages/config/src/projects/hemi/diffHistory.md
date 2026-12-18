Generated with discovered.json: 0x56eff1afa447dd20f9617ac732c443e9bc0b2316

# Diff at Mon, 14 Dec 2026 17:52:57 GMT:

- id: 4044b1bd
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1767717347
- current timestamp: 1767717347

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) [opstack/L1StandardBridge_usdc_recovery] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xad11a8BEb98bbf61dbb1aa0F6d6F2ECD87b35afA"]
    }
```

```diff
    contract L2OutputOracle (eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract GnosisSafe (eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract AddressManager (eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF005dFb08377faD44588Af68d0884D272A6fb050) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

Generated with discovered.json: 0xfaf425f4a06b27a8d7e1b3d728a06b0f8b86d98f

# Diff at Mon, 07 Dec 2026 10:10:56 GMT:

- id: 05653b24
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1767717347
- current timestamp: 1767717347

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract GnosisSafe (eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x16444dcbd136bed6b27e2445d6cdb96fff37b505

# Diff at Fri, 16 Oct 2026 09:37:47 GMT:

- id: cc820b22
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1767717347
- current timestamp: 1767717347

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) [opstack/SystemConfig] {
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

```diff
    contract L1StandardBridge (eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) [opstack/L1StandardBridge_usdc_recovery] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address.
      fieldMeta:
+        {"$admin":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x747f6ac646792317cd50902f396c8b6000c19f84

# Diff at Wed, 23 Sep 2026 05:46:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1767717347
- current timestamp: 1767717347

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) [opstack/OptimismPortal] {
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
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) [opstack/SystemConfig] {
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
    contract AddressManager (eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF005dFb08377faD44588Af68d0884D272A6fb050) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0xe4b26c1a614398fe569ca1a55be1bbb9df12d2ac

# Diff at Mon, 21 Sep 2026 11:24:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1767717347
- current timestamp: 1767717347

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF005dFb08377faD44588Af68d0884D272A6fb050) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x525e8bb67087ce9b084183de6f24e37305867154

# Diff at Fri, 18 Sep 2026 10:24:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1767717347
- current timestamp: 1767717347

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) [opstack/SystemConfig] {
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
    contract L1StandardBridge (eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) [opstack/L1StandardBridge_usdc_recovery] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address.
      critical:
+        true
    }
```

```diff
    contract L2OutputOracle (eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract AddressManager (eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF005dFb08377faD44588Af68d0884D272A6fb050) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x0165a8f0655cf5a4c6fe78e2e63b38e345079327

# Diff at Tue, 09 Jun 2026 12:43:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1767717347
- current timestamp: 1767717347

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    EOA  (eth:0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e) {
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
    EOA  (eth:0x65115C6D23274E0A29A63B69130eFe901Aa52e7A) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"challenge","from":"eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51","role":".challenger"}
      receivedPermissions.1:
-        {"permission":"challenge","from":"eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51","role":".CHALLENGER"}
      receivedPermissions.2.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.2.permission:
-        "guard"
+        "interact"
      receivedPermissions.3.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.3.permission:
-        "guard"
+        "interact"
      receivedPermissions.4.description:
+        "Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless)."
      receivedPermissions.4.permission:
-        "guard"
+        "interact"
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challenger"}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".CHALLENGER"}
    }
```

Generated with discovered.json: 0xe94279af74b8d8a19ffefff936a4e6d38f590e64

# Diff at Fri, 08 May 2026 07:51:24 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1767717347
- current timestamp: 1767717347

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
    }
```

```diff
    contract SuperchainConfig (eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
    }
```

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0xe35fb7bc0433439337b3eadda3d6fb7991918162f62a337a695e8c7f948cdd35"
+        "0x031598b0829eb9faac545348e21492db93e743727481662e352da3ebb01c7510"
    }
```

```diff
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0xdf9a11b46747139bfe0135df8a65a2728a2dbd60a689e2398c45627915cdd752"
+        "0x0ac0fae0ed2876181efd8e1d628f619f4723b088e8afe466f00e008d69b13375"
    }
```

```diff
    contract L1StandardBridge (eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) [opstack/L1StandardBridge_usdc_recovery] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address.
      sourceHashes.1:
-        "0x68476feae49f34aef031656b4a4308f88e5d9c916368f096009669ac6759bbdf"
+        "0x8fc80c6a98df133602e3ff9aa3c7a38c9f2571457928f726d8abef08a955d469"
    }
```

```diff
    contract L2OutputOracle (eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
    }
```

```diff
    contract GnosisSafe (eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x482ec6e91304ac39a3fb4505634427bddfddee23b8e93a4f7f995ca5083ae3c3"
+        "0xe038348a5096e5fabd6264cc71bf88fecdd70c4a0e6c891d657ad0ce2e952342"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF005dFb08377faD44588Af68d0884D272A6fb050) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x1cc8a3b7de3d2c54c4706bb3f3015714d3b56647fc9fbfd6f8b068f5f63c1c25"
+        "0xb5cdeba050b0d5fed747efec2a9d555a5ed7bb2ec4261d47d68083a1bbe20e11"
    }
```

Generated with discovered.json: 0xe40a5aba0ed177f305f0df2714784539ceb217ed

# Diff at Tue, 05 May 2026 10:22:14 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1767717347
- current timestamp: 1767717347

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1767717347 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract SuperchainConfig (eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract OptimismPortal (eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract SystemConfig (eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract L1StandardBridge (eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract L2OutputOracle (eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract GnosisSafe (eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69) {
    +++ description: None
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract L1ERC721Bridge (eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract AddressManager (eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract ProxyAdmin (eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) {
    +++ description: None
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF005dFb08377faD44588Af68d0884D272A6fb050) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

Generated with discovered.json: 0x3474d11ea48d3684ef9cf90aa53518667bbda5e4

# Diff at Tue, 06 Jan 2026 16:36:50 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fff3953f1ad2b8af4f603c8d3120130558677a86 block: 1750664843
- current timestamp: 1767717347

## Description

L1StandardBridge implementation upgraded with custom `guardianWithdrawUSDCSentIncorrectly()` function allowing the guardian to recover USDC mistakenly deposited to the L2 Stargate USDC address.

## Watched changes

```diff
    contract L1StandardBridge (eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address.
      template:
-        "opstack/L1StandardBridge"
+        "opstack/L1StandardBridge_usdc_recovery"
      sourceHashes.1:
-        "0x1010ff7f40ab4d53e6d9996aefa04423dabe9d0e22fac2d02b330ed3aa2c5740"
+        "0x68476feae49f34aef031656b4a4308f88e5d9c916368f096009669ac6759bbdf"
      description:
-        "The main entry point to deposit ERC20 tokens from host chain to this chain."
+        "The main entry point to deposit ERC20 tokens from host chain to this chain. This version includes a guardian function to recover USDC that was incorrectly sent to the L2 Stargate USDC address."
      values.$implementation:
-        "eth:0xA39369f09f4266A4dCE9E10598ec7aa2a4867c7f"
+        "eth:0x4B9882f8a7c65998bEe6176FA1F3CDf6fb54f8f9"
      implementationNames.eth:0xA39369f09f4266A4dCE9E10598ec7aa2a4867c7f:
-        "L1StandardBridge"
      implementationNames.eth:0x4B9882f8a7c65998bEe6176FA1F3CDf6fb54f8f9:
+        "L1StandardBridge"
    }
```

## Source code changes

```diff
.../L1StandardBridge/L1StandardBridge.sol          | 41 ++++++++++++++++++++++
 1 file changed, 41 insertions(+)
```

Generated with discovered.json: 0x43a05d2940e83897f19955ae6c3ce560dad5ef37

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xe1770cf462135b02728c37c4e4f7de8c0712cebf

# Diff at Mon, 14 Jul 2025 12:45:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22765735
- current block number: 22765735

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765735 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x0262fEDC4A98f94dDB90CeF0E058644d8409342C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
+        "eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0x380951156AF4ed8D3B1923c0DFb7AcBC59A045Fc"
+        "eth:0x380951156AF4ed8D3B1923c0DFb7AcBC59A045Fc"
      values.$pastUpgrades.0.2.0:
-        "0x380951156AF4ed8D3B1923c0DFb7AcBC59A045Fc"
+        "eth:0x380951156AF4ed8D3B1923c0DFb7AcBC59A045Fc"
      values.bridge:
-        "0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
+        "eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
      values.BRIDGE:
-        "0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
+        "eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
      implementationNames.0x0262fEDC4A98f94dDB90CeF0E058644d8409342C:
-        "Proxy"
      implementationNames.0x380951156AF4ed8D3B1923c0DFb7AcBC59A045Fc:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C:
+        "Proxy"
      implementationNames.eth:0x380951156AF4ed8D3B1923c0DFb7AcBC59A045Fc:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    contract SuperchainConfig (0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0x29db48723d864AE327c17E998De649E691CEA1bf"
+        "eth:0x29db48723d864AE327c17E998De649E691CEA1bf"
      values.$pastUpgrades.0.2.0:
-        "0x29db48723d864AE327c17E998De649E691CEA1bf"
+        "eth:0x29db48723d864AE327c17E998De649E691CEA1bf"
      values.guardian:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
      implementationNames.0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8:
-        "Proxy"
      implementationNames.0x29db48723d864AE327c17E998De649E691CEA1bf:
-        "SuperchainConfig"
      implementationNames.eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8:
+        "Proxy"
      implementationNames.eth:0x29db48723d864AE327c17E998De649E691CEA1bf:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e) {
    +++ description: None
      address:
-        "0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e"
+        "eth:0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e"
    }
```

```diff
    contract OptimismPortal (0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0x4B58Ed755186326E77253444AaDe73c6E591c909"
+        "eth:0x4B58Ed755186326E77253444AaDe73c6E591c909"
      values.$pastUpgrades.0.2.0:
-        "0x4B58Ed755186326E77253444AaDe73c6E591c909"
+        "eth:0x4B58Ed755186326E77253444AaDe73c6E591c909"
      values.guardian:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
      values.GUARDIAN:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
      values.L2_ORACLE:
-        "0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      values.l2Oracle:
-        "0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      values.SYSTEM_CONFIG:
-        "0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
      values.systemConfig:
-        "0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
      implementationNames.0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e:
-        "Proxy"
      implementationNames.0x4B58Ed755186326E77253444AaDe73c6E591c909:
-        "OptimismPortal"
      implementationNames.eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e:
+        "Proxy"
      implementationNames.eth:0x4B58Ed755186326E77253444AaDe73c6E591c909:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x3dAdd6ead2d883E2DE9F36a8E1c9297DC1442CD9) {
    +++ description: None
      address:
-        "0x3dAdd6ead2d883E2DE9F36a8E1c9297DC1442CD9"
+        "eth:0x3dAdd6ead2d883E2DE9F36a8E1c9297DC1442CD9"
    }
```

```diff
    contract SystemConfig (0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0x27392Eb24eEFce471992a42F374730C07E5beF26"
+        "eth:0x27392Eb24eEFce471992a42F374730C07E5beF26"
      values.$pastUpgrades.0.2.0:
-        "0x27392Eb24eEFce471992a42F374730C07E5beF26"
+        "eth:0x27392Eb24eEFce471992a42F374730C07E5beF26"
      values.batcherHash:
-        "0x65115C6D23274E0A29A63B69130eFe901Aa52e7A"
+        "eth:0x65115C6D23274E0A29A63B69130eFe901Aa52e7A"
      values.batchInbox:
-        "0xfF00000000000000000000000000000000043111"
+        "eth:0xfF00000000000000000000000000000000043111"
      values.l1CrossDomainMessenger:
-        "0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      values.l1ERC721Bridge:
-        "0xa446331bD28cbe0186A983a27C528f566B6bedE0"
+        "eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0"
      values.l1StandardBridge:
-        "0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
+        "eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
      values.l2OutputOracle:
-        "0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      values.optimismMintableERC20Factory:
-        "0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
+        "eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
      values.optimismPortal:
-        "0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      values.owner:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
      values.sequencerInbox:
-        "0xfF00000000000000000000000000000000043111"
+        "eth:0xfF00000000000000000000000000000000043111"
      values.unsafeBlockSigner:
-        "0x9f3602dE69382BD8eaF6fD4bf5597c2801D44855"
+        "eth:0x9f3602dE69382BD8eaF6fD4bf5597c2801D44855"
      implementationNames.0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3:
-        "Proxy"
      implementationNames.0x27392Eb24eEFce471992a42F374730C07E5beF26:
-        "SystemConfig"
      implementationNames.eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3:
+        "Proxy"
      implementationNames.eth:0x27392Eb24eEFce471992a42F374730C07E5beF26:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x5cCfaDC39a76d9040090E6CB43940c2c6bd75091) {
    +++ description: None
      address:
-        "0x5cCfaDC39a76d9040090E6CB43940c2c6bd75091"
+        "eth:0x5cCfaDC39a76d9040090E6CB43940c2c6bd75091"
    }
```

```diff
    contract L1StandardBridge (0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
+        "eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0xA39369f09f4266A4dCE9E10598ec7aa2a4867c7f"
+        "eth:0xA39369f09f4266A4dCE9E10598ec7aa2a4867c7f"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      values.MESSENGER:
-        "0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      implementationNames.0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e:
-        "L1ChugSplashProxy"
      implementationNames.0xA39369f09f4266A4dCE9E10598ec7aa2a4867c7f:
-        "L1StandardBridge"
      implementationNames.eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xA39369f09f4266A4dCE9E10598ec7aa2a4867c7f:
+        "L1StandardBridge"
    }
```

```diff
    EOA  (0x65115C6D23274E0A29A63B69130eFe901Aa52e7A) {
    +++ description: None
      address:
-        "0x65115C6D23274E0A29A63B69130eFe901Aa52e7A"
+        "eth:0x65115C6D23274E0A29A63B69130eFe901Aa52e7A"
    }
```

```diff
    contract L2OutputOracle (0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0x05d99CB268cCC0f88e6BEbe0Eb0AF4e9C0b83cf4"
+        "eth:0x05d99CB268cCC0f88e6BEbe0Eb0AF4e9C0b83cf4"
      values.$pastUpgrades.0.2.0:
-        "0x05d99CB268cCC0f88e6BEbe0Eb0AF4e9C0b83cf4"
+        "eth:0x05d99CB268cCC0f88e6BEbe0Eb0AF4e9C0b83cf4"
+++ severity: HIGH
      values.challenger:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
      values.CHALLENGER:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+++ severity: HIGH
      values.proposer:
-        "0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e"
+        "eth:0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e"
      values.PROPOSER:
-        "0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e"
+        "eth:0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e"
      implementationNames.0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51:
-        "Proxy"
      implementationNames.0x05d99CB268cCC0f88e6BEbe0Eb0AF4e9C0b83cf4:
-        "L2OutputOracle"
      implementationNames.eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51:
+        "Proxy"
      implementationNames.eth:0x05d99CB268cCC0f88e6BEbe0Eb0AF4e9C0b83cf4:
+        "L2OutputOracle"
    }
```

```diff
    contract GnosisSafe (0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69) {
    +++ description: None
      address:
-        "0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69"
+        "eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xdFd8559CC8000C792BA322f7CFF31dF7C56661d4"
+        "eth:0xdFd8559CC8000C792BA322f7CFF31dF7C56661d4"
      values.$members.1:
-        "0x3dAdd6ead2d883E2DE9F36a8E1c9297DC1442CD9"
+        "eth:0x3dAdd6ead2d883E2DE9F36a8E1c9297DC1442CD9"
      values.$members.2:
-        "0xce1aC9f03e9F2e86183bE6996c31A02BD423b04c"
+        "eth:0xce1aC9f03e9F2e86183bE6996c31A02BD423b04c"
      values.$members.3:
-        "0xB862184E29A79888d92c6c3278beDcF2BfDd2A77"
+        "eth:0xB862184E29A79888d92c6c3278beDcF2BfDd2A77"
      values.$members.4:
-        "0x5cCfaDC39a76d9040090E6CB43940c2c6bd75091"
+        "eth:0x5cCfaDC39a76d9040090E6CB43940c2c6bd75091"
      values.$members.5:
-        "0xAd4317c034e3CA9d91681127e77452dd73147610"
+        "eth:0xAd4317c034e3CA9d91681127e77452dd73147610"
      values.$members.6:
-        "0x9aCa8C83B2c44427934cD04b5458623eBcEd6FFa"
+        "eth:0x9aCa8C83B2c44427934cD04b5458623eBcEd6FFa"
      values.$members.7:
-        "0xb97296Ba97d4fA5E5C52b5081A853358f12cC85b"
+        "eth:0xb97296Ba97d4fA5E5C52b5081A853358f12cC85b"
      implementationNames.0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x9aCa8C83B2c44427934cD04b5458623eBcEd6FFa) {
    +++ description: None
      address:
-        "0x9aCa8C83B2c44427934cD04b5458623eBcEd6FFa"
+        "eth:0x9aCa8C83B2c44427934cD04b5458623eBcEd6FFa"
    }
```

```diff
    EOA  (0x9f3602dE69382BD8eaF6fD4bf5597c2801D44855) {
    +++ description: None
      address:
-        "0x9f3602dE69382BD8eaF6fD4bf5597c2801D44855"
+        "eth:0x9f3602dE69382BD8eaF6fD4bf5597c2801D44855"
    }
```

```diff
    contract L1ERC721Bridge (0xa446331bD28cbe0186A983a27C528f566B6bedE0) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0xa446331bD28cbe0186A983a27C528f566B6bedE0"
+        "eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0xdb96A01A78C984AAdCC72884d7c778Dd38dfe41C"
+        "eth:0xdb96A01A78C984AAdCC72884d7c778Dd38dfe41C"
      values.$pastUpgrades.0.2.0:
-        "0xdb96A01A78C984AAdCC72884d7c778Dd38dfe41C"
+        "eth:0xdb96A01A78C984AAdCC72884d7c778Dd38dfe41C"
      values.messenger:
-        "0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      values.MESSENGER:
-        "0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      implementationNames.0xa446331bD28cbe0186A983a27C528f566B6bedE0:
-        "Proxy"
      implementationNames.0xdb96A01A78C984AAdCC72884d7c778Dd38dfe41C:
-        "L1ERC721Bridge"
      implementationNames.eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0:
+        "Proxy"
      implementationNames.eth:0xdb96A01A78C984AAdCC72884d7c778Dd38dfe41C:
+        "L1ERC721Bridge"
    }
```

```diff
    contract AddressManager (0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
+        "eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
      values.owner:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      implementationNames.0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43:
-        "AddressManager"
      implementationNames.eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43:
+        "AddressManager"
    }
```

```diff
    EOA  (0xAd4317c034e3CA9d91681127e77452dd73147610) {
    +++ description: None
      address:
-        "0xAd4317c034e3CA9d91681127e77452dd73147610"
+        "eth:0xAd4317c034e3CA9d91681127e77452dd73147610"
    }
```

```diff
    EOA  (0xB862184E29A79888d92c6c3278beDcF2BfDd2A77) {
    +++ description: None
      address:
-        "0xB862184E29A79888d92c6c3278beDcF2BfDd2A77"
+        "eth:0xB862184E29A79888d92c6c3278beDcF2BfDd2A77"
    }
```

```diff
    EOA  (0xb97296Ba97d4fA5E5C52b5081A853358f12cC85b) {
    +++ description: None
      address:
-        "0xb97296Ba97d4fA5E5C52b5081A853358f12cC85b"
+        "eth:0xb97296Ba97d4fA5E5C52b5081A853358f12cC85b"
    }
```

```diff
    contract ProxyAdmin (0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) {
    +++ description: None
      address:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.addressManager:
-        "0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
+        "eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
      values.owner:
-        "0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69"
+        "eth:0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69"
      implementationNames.0xbE81A9D662422f667F634f3Fc301e2E360FeFB30:
-        "ProxyAdmin"
      implementationNames.eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xc0E743E625bBB17E3B16efC984df9678D06EcdDF) {
    +++ description: None
      address:
-        "0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
+        "eth:0xc0E743E625bBB17E3B16efC984df9678D06EcdDF"
    }
```

```diff
    EOA  (0xce1aC9f03e9F2e86183bE6996c31A02BD423b04c) {
    +++ description: None
      address:
-        "0xce1aC9f03e9F2e86183bE6996c31A02BD423b04c"
+        "eth:0xce1aC9f03e9F2e86183bE6996c31A02BD423b04c"
    }
```

```diff
    EOA  (0xdFd8559CC8000C792BA322f7CFF31dF7C56661d4) {
    +++ description: None
      address:
-        "0xdFd8559CC8000C792BA322f7CFF31dF7C56661d4"
+        "eth:0xdFd8559CC8000C792BA322f7CFF31dF7C56661d4"
    }
```

```diff
    contract L1CrossDomainMessenger (0xF005dFb08377faD44588Af68d0884D272A6fb050) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      values.$admin:
-        "0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      values.$implementation:
-        "0x5b531AA3ef066E74eBb81cca3B6F841321148369"
+        "eth:0x5b531AA3ef066E74eBb81cca3B6F841321148369"
      values.$pastUpgrades.0.2.0:
-        "0x5b531AA3ef066E74eBb81cca3B6F841321148369"
+        "eth:0x5b531AA3ef066E74eBb81cca3B6F841321148369"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      values.PORTAL:
-        "0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      values.ResolvedDelegateProxy_addressManager:
-        "0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
+        "eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
      values.superchainConfig:
-        "0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      implementationNames.0xF005dFb08377faD44588Af68d0884D272A6fb050:
-        "ResolvedDelegateProxy"
      implementationNames.0x5b531AA3ef066E74eBb81cca3B6F841321148369:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xF005dFb08377faD44588Af68d0884D272A6fb050:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x5b531AA3ef066E74eBb81cca3B6F841321148369:
+        "L1CrossDomainMessenger"
    }
```

```diff
    EOA  (0xfF00000000000000000000000000000000043111) {
    +++ description: None
      address:
-        "0xfF00000000000000000000000000000000043111"
+        "eth:0xfF00000000000000000000000000000000043111"
    }
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x0262fEDC4A98f94dDB90CeF0E058644d8409342C)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xa446331bD28cbe0186A983a27C528f566B6bedE0)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AddressManager (0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xbE81A9D662422f667F634f3Fc301e2E360FeFB30)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xF005dFb08377faD44588Af68d0884D272A6fb050)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

Generated with discovered.json: 0x30bcf5f77a5ec7100e682538f5c53d07577d6720

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 22765735
- current block number: 22765735

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765735 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x0262fEDC4A98f94dDB90CeF0E058644d8409342C) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x9c17355b77287dfb36b994fa76967216a26718ac

# Diff at Fri, 04 Jul 2025 12:19:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22765735
- current block number: 22765735

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22765735 (main branch discovery), not current.

```diff
    EOA  (0x2BD42D6CFA838fB15187F3D59dC19eD169b2659e) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      receivedPermissions.1.from:
-        "ethereum:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
    }
```

```diff
    EOA  (0x65115C6D23274E0A29A63B69130eFe901Aa52e7A) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
    }
```

```diff
    contract GnosisSafe (0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.0.from:
-        "ethereum:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
+        "eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
      receivedPermissions.1.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.1.from:
-        "ethereum:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
+        "eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.2.from:
-        "ethereum:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      receivedPermissions.3.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.3.from:
-        "ethereum:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.4.from:
-        "ethereum:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.5.from:
-        "ethereum:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
+        "eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.6.from:
-        "ethereum:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.7.from:
-        "ethereum:0xa446331bD28cbe0186A983a27C528f566B6bedE0"
+        "eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
      receivedPermissions.8.from:
-        "ethereum:0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
+        "eth:0xbE81A9D662422f667F634f3Fc301e2E360FeFB30"
    }
```

```diff
    contract ProxyAdmin (0xbE81A9D662422f667F634f3Fc301e2E360FeFB30) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
+        "eth:0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
+        "eth:0x0262fEDC4A98f94dDB90CeF0E058644d8409342C"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
+        "eth:0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xa446331bD28cbe0186A983a27C528f566B6bedE0"
+        "eth:0xa446331bD28cbe0186A983a27C528f566B6bedE0"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xF005dFb08377faD44588Af68d0884D272A6fb050"
+        "eth:0xF005dFb08377faD44588Af68d0884D272A6fb050"
    }
```

```diff
    EOA  (0xc0E743E625bBB17E3B16efC984df9678D06EcdDF) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      receivedPermissions.1.from:
-        "ethereum:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
+        "eth:0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51"
      receivedPermissions.2.from:
-        "ethereum:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
+        "eth:0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8"
      receivedPermissions.3.from:
-        "ethereum:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      receivedPermissions.4.from:
-        "ethereum:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
+        "eth:0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e"
      receivedPermissions.5.from:
-        "ethereum:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
+        "eth:0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3"
    }
```

Generated with discovered.json: 0x380b87ff1319bb45bb30ebebe25422260ca11f67

# Diff at Mon, 23 Jun 2025 07:47:33 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- current block number: 22765735

## Description

First discovery, all templatized.

## Initial discovery

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x0262fEDC4A98f94dDB90CeF0E058644d8409342C)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x15144FB8621cB3c4ED3DB223c173ffb58C8D2aB8)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x39a0005415256B9863aFE2d55Edcf75ECc3A4D7e)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x5ae68684D9179A8053883f1Df599Ea7Fb35303c3)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0x5eaa10F99e7e6D177eF9F74E519E319aa49f191e)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x6daF3a3497D8abdFE12915aDD9829f83A79C0d51)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x8434dc705e4B729405Dd66C94DfC62bc3825Ea69)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0xa446331bD28cbe0186A983a27C528f566B6bedE0)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract AddressManager (0xA5F37791378c55941a52B4dCb70Be4D8D09f5e43)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xbE81A9D662422f667F634f3Fc301e2E360FeFB30)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xF005dFb08377faD44588Af68d0884D272A6fb050)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

