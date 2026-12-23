Generated with discovered.json: 0x94a93f21a677b36b74b11395c7b7d7052c82618d

# Diff at Mon, 14 Dec 2026 17:52:53 GMT:

- id: d7c045ff
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1759830309
- current timestamp: 1759830309

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L2OutputOracle (eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal (eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x4200000000000000000000000000000000000015","eth:0xDeaDDEaDDeAdDeAdDEAdDEaddeAddEAdDEAd0001","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract L1ERC721Bridge (eth:0x6161C14A37Bc428401A011E5941330cD169a0255) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SuperchainConfig (eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract ProxyAdmin (eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge (eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

Generated with discovered.json: 0xc3879eef798de477c7b9c023f1236546ebeadf30

# Diff at Fri, 16 Oct 2026 09:37:46 GMT:

- id: 6953584c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1759830309
- current timestamp: 1759830309

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismPortal (eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta.guardian:
+        {"severity":"MEDIUM"}
      fieldMeta.GUARDIAN:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract SystemConfig (eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x75fb984ba842ef415aec67171517c222b167c558

# Diff at Wed, 23 Sep 2026 05:46:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1759830309
- current timestamp: 1759830309

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
      deployerAddress:
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
      receivedPermissions.10.role:
-        ".$admin"
+        "admin"
      receivedPermissions.10.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      deployerAddress:
+        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
    }
```

```diff
    contract L2OutputOracle (eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sourceHashes.1:
-        "0x025c187b0231be4785898f25f98d749f953f5d06781772aef242812e2ecf52e3"
+        "0x6de38b49bc1a04f15ed8bf666e32170c813f9e69b7c213c6e3fdb961091ec37e"
      deployerAddress:
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract OptimismPortal (eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sourceHashes.1:
-        "0x025eaa1cbd7fa48ee7b33fc45374ef90b0676ec3a15bd7224a4cb394cc343b7d"
+        "0x63821da57255c5305256d2f44b4caaaff1ba158eee88e0a4d2ad11abadaee449"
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
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract L1ERC721Bridge (eth:0x6161C14A37Bc428401A011E5941330cD169a0255) [opstack/L1ERC721Bridge] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x56b8df1d0d704ad119f31879a8c1446528dbdc9130c3442ae76a2991ca1df17a"
+        "0xf2bfb7ed7dcd65fbe00aa0150c0269c1a4f5fff084ed5297594e6d445f124c54"
      deployerAddress:
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x4c5ac4e53576924cabbd2a471f368a541bc3f4b1f53fa41a389692fcc62f6176"
+        "0x2d6eed673d2bab5d76faa0267fc22e2e2bc709d60036b7a47290ed08a484a8d8"
      deployerAddress:
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract SuperchainConfig (eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sourceHashes.1:
-        "0x3ac96c9c95e25f689f65a50f24b325e3f891029cb1cea96dc642418bbb535b1d"
+        "0x834fe6e18d4d5cf60a1c6924a1d6a88208e8381fe449791d043bd5911e404b5b"
      deployerAddress:
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract SystemConfig (eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
+        "0xf8af5fdaaf16ec345343ad2eabe18d487adc66afd28888f82f5a8535f6ea3fc2"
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
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract ProxyAdmin (eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
      directlyReceivedPermissions.7.role:
-        ".$admin"
+        "admin"
      directlyReceivedPermissions.7.description:
-        "upgrading the bridge implementation can give access to all funds escrowed therein."
      deployerAddress:
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract L1StandardBridge (eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sourceHashes.1:
-        "0xe3ebd11527e7e2cc700c4894d46405fa80fdd55e1f6074a122818a25141db5f2"
+        "0x72f28b72b609048441f064a6c6b887f31613ab7b0e1d5d3a91a10dac32a66cbe"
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
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0x4d4c8988a076d9b4f8e7056a3223ce908cacc5888a54ae3940f1c8d7b7aae742"
+        "0x746e4ad587cc163bea72a5fcf66f2630e64e3f1eaae8d22c2e74796633632ea6"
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
+        "eth:0xfa5C17cEAe536DD7842708e6e695c695B35d204a"
    }
```

Generated with discovered.json: 0x137a0216eb5b1595007038e356b853b1094bb291

# Diff at Mon, 21 Sep 2026 11:24:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1759830309
- current timestamp: 1759830309

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract OptimismPortal (eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"},"L1_MNT_ADDRESS":{"severity":"HIGH"},"SYSTEM_CONFIG":{"severity":"HIGH"},"L2_ORACLE":{"severity":"HIGH"},"$admin":{"severity":"HIGH"},"guardian":{"severity":"MEDIUM"},"GUARDIAN":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1StandardBridge (eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) [opstack/L1StandardBridge] {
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
    contract L1CrossDomainMessenger (eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x6c8668df3ba4a6aa91912d0df57a857f7fc28aad

# Diff at Fri, 18 Sep 2026 10:24:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1759830309
- current timestamp: 1759830309

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract AddressManager (eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L2OutputOracle (eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) [opstack/L2OutputOracle] {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      critical:
+        true
    }
```

```diff
    contract OptimismPortal (eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F) [opstack/OptimismPortal] {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      critical:
+        true
    }
```

```diff
    contract SuperchainConfig (eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) [opstack/SuperchainConfigFake] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      critical:
+        true
      fieldMeta:
+        {"paused":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) [opstack/SystemConfig] {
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
    contract ProxyAdmin (eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1StandardBridge (eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) [opstack/L1StandardBridge] {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x78f5ef67d71bdf57ae4331f04dfa22f384f15894

# Diff at Tue, 09 Jun 2026 12:43:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1759830309
- current timestamp: 1759830309

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"guard","from":"eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F","role":".guardian"}
      receivedPermissions.1:
-        {"permission":"guard","from":"eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e","role":".guardian"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e","description":"Allowed to pause withdrawals. In op stack systems with a proof system, the Guardian can also blacklist dispute games and set the respected game type (permissioned / permissionless).","role":".guardian"}
    }
```

```diff
    EOA  (eth:0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256) {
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
    EOA  (eth:0x8D882B43220A190779c2dF25901f9E089dd4fa7D) {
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

Generated with discovered.json: 0x8b825bb226d2ac582305d16fe3c019e9593f4aff

# Diff at Tue, 04 Nov 2025 11:32:42 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1759830309
- current timestamp: 1759830309

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759830309 (main branch discovery), not current.

```diff
    contract SystemConfig (eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x8594410431f0c8cc86d641b9954c3ad91e81fecc79f25ec8d62b294c44201533"
+        "0x37e4bc420a724954556b571c6d8bc8c72d7c7f2b6c48465c65d895e51d5bbc10"
    }
```

Generated with discovered.json: 0xfea3a10d5b4c64447b8547fbae7acb7b872c5a38

# Diff at Tue, 07 Oct 2025 09:46:13 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@5e88ba37ad7744f9d7831779a58849b5d00ec673 block: 1759388936
- current timestamp: 1759830309

## Description

Two members removed from multisig.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.5:
-        "eth:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.$members.7:
-        "eth:0x12ee26aD74d50a1f6BDD90811387d1e0f3e7C76A"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 7 (57%)"
    }
```

Generated with discovered.json: 0x51af89ed152a88a00edc52489aca602a566ddfa3

# Diff at Thu, 02 Oct 2025 07:11:07 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@b1cfb9bd1821e27488215e4364f565cfd7d54c2e block: 1759250536
- current timestamp: 1759388936

## Description

Caldera multisig members decrease.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.9:
-        "eth:0xbf853295743511e8DC5F03809d209C33fC136d24"
      values.$members.10:
-        "eth:0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
      values.multisigThreshold:
-        "4 of 11 (36%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0x6a9be154d3012469976ad719d478e7c616193d9f

# Diff at Tue, 30 Sep 2025 16:43:20 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@c66a02d28b2467edd595f8a8468988549dd6d3cf block: 1758875904
- current timestamp: 1759250536

## Description

Caldera multisig threshold increase.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0x62ea938a30826c8794C8B8BbA775B91cAE3B849A"
      values.$members.1:
+        "eth:0xe5219fe14E2FD520Ff80be036790913053d1575d"
      values.$members.2:
+        "eth:0xEC114946E7213d113c9B9481028271B5E9e09371"
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "4 of 11 (36%)"
    }
```

Generated with discovered.json: 0x86a93a329ad452f8f59b0244a97be29efce9a982

# Diff at Fri, 26 Sep 2025 08:39:27 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@331e0b266e6f6c50461cccad15ef48f094014214 block: 1755010019
- current timestamp: 1758875904

## Description

Caldera multisig threshold change.

## Watched changes

```diff
    contract Caldera Multisig 3 (eth:0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0x9e14B1baFCEB80B67934aBE4fB00a7291aCfBcD0"
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "4 of 8 (50%)"
    }
```

Generated with discovered.json: 0x5cbc6b7f51f2f039a1694ec55b2882ef0b58f2c3

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x00464fbbd96d570b188311ae76d5249e3503f12b

# Diff at Tue, 12 Aug 2025 14:47:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1753200467
- current timestamp: 1755010019

## Description

caldera multisig: 2 signers removed.

## Watched changes

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.6:
-        "eth:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
      values.$members.7:
-        "eth:0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
      values.multisigThreshold:
-        "4 of 9 (44%)"
+        "4 of 7 (57%)"
    }
```

Generated with discovered.json: 0x54c10d781e18eb5560ae0177a6ee11c046c2a1b8

# Diff at Tue, 22 Jul 2025 16:08:30 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@83bf55f537ce86d3d1dac9f1a98f31f9169b801f block: 21916627
- current block number: 22975807

## Description

Caldera MS 3 signers added.

## Watched changes

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      values.$members.0:
+        "eth:0xc4548687682246e5B6ee8f914635c9f47836eDFe"
      values.$members.1:
+        "eth:0x2F2d46D3dD36c8d1ae2Cb81c0cD2c05C68DBA675"
      values.$members.2:
+        "eth:0xe62a4A1e6D237d6fc40d88F819D5cE580a996A6b"
      values.multisigThreshold:
-        "4 of 6 (67%)"
+        "4 of 9 (44%)"
    }
```

Generated with discovered.json: 0xc9b4028756ce7a95f7cdc874aea1a4eee1e55495

# Diff at Mon, 14 Jul 2025 12:45:05 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000dEaD) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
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
    contract AddressManager (0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      address:
-        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      values.owner:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      implementationNames.0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B:
-        "AddressManager"
      implementationNames.eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B:
+        "AddressManager"
    }
```

```diff
    EOA  (0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A) {
    +++ description: None
      address:
-        "0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
+        "eth:0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
    }
```

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      address:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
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
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "eth:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
      values.$members.4:
-        "0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
+        "eth:0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
      values.$members.5:
-        "0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
+        "eth:0x15D5fF2dEc328a1cF3D64413caaBdcE29bff050A"
      implementationNames.0x2bf43034b9559643e986A2fE3cE015a18247b904:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x2bf43034b9559643e986A2fE3cE015a18247b904:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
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
    contract L2OutputOracle (0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      address:
-        "0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0x19652082F846171168Daf378C4fD3ee85a0D4A60"
+        "eth:0x19652082F846171168Daf378C4fD3ee85a0D4A60"
      values.$pastUpgrades.0.2.0:
-        "0x19652082F846171168Daf378C4fD3ee85a0D4A60"
+        "eth:0x19652082F846171168Daf378C4fD3ee85a0D4A60"
+++ severity: HIGH
      values.challenger:
-        "0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256"
+        "eth:0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256"
      values.CHALLENGER:
-        "0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256"
+        "eth:0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256"
+++ severity: HIGH
      values.proposer:
-        "0x8D882B43220A190779c2dF25901f9E089dd4fa7D"
+        "eth:0x8D882B43220A190779c2dF25901f9E089dd4fa7D"
      values.PROPOSER:
-        "0x8D882B43220A190779c2dF25901f9E089dd4fa7D"
+        "eth:0x8D882B43220A190779c2dF25901f9E089dd4fa7D"
      implementationNames.0x4ccAAF69F41c5810cA875183648B577CaCf1F67E:
-        "Proxy"
      implementationNames.0x19652082F846171168Daf378C4fD3ee85a0D4A60:
-        "L2OutputOracle"
      implementationNames.eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E:
+        "Proxy"
      implementationNames.eth:0x19652082F846171168Daf378C4fD3ee85a0D4A60:
+        "L2OutputOracle"
    }
```

```diff
    contract OptimismPortal (0x4E259Ee5F4136408908160dD32295A5031Fa426F) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      address:
-        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0xbdD90485FCbcac869D5b5752179815a3103d8131"
+        "eth:0xbdD90485FCbcac869D5b5752179815a3103d8131"
      values.$pastUpgrades.0.2.0:
-        "0xbdD90485FCbcac869D5b5752179815a3103d8131"
+        "eth:0xbdD90485FCbcac869D5b5752179815a3103d8131"
      values.guardian:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      values.l2Oracle:
-        "0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
      values.l2Sender:
-        "0x000000000000000000000000000000000000dEaD"
+        "eth:0x000000000000000000000000000000000000dEaD"
      values.superchainConfig:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      values.systemConfig:
-        "0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      implementationNames.0x4E259Ee5F4136408908160dD32295A5031Fa426F:
-        "Proxy"
      implementationNames.0xbdD90485FCbcac869D5b5752179815a3103d8131:
-        "OptimismPortal"
      implementationNames.eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F:
+        "Proxy"
      implementationNames.eth:0xbdD90485FCbcac869D5b5752179815a3103d8131:
+        "OptimismPortal"
    }
```

```diff
    EOA  (0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d) {
    +++ description: None
      address:
-        "0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d"
+        "eth:0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d"
    }
```

```diff
    contract L1ERC721Bridge (0x6161C14A37Bc428401A011E5941330cD169a0255) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      address:
-        "0x6161C14A37Bc428401A011E5941330cD169a0255"
+        "eth:0x6161C14A37Bc428401A011E5941330cD169a0255"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0x5C4F5e749A61a9503c4AAE8a9393e89609a0e804"
+        "eth:0x5C4F5e749A61a9503c4AAE8a9393e89609a0e804"
      values.$pastUpgrades.0.2.0:
-        "0x5C4F5e749A61a9503c4AAE8a9393e89609a0e804"
+        "eth:0x5C4F5e749A61a9503c4AAE8a9393e89609a0e804"
      values.messenger:
-        "0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      values.MESSENGER:
-        "0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000014"
+        "eth:0x4200000000000000000000000000000000000014"
      values.superchainConfig:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      implementationNames.0x6161C14A37Bc428401A011E5941330cD169a0255:
-        "Proxy"
      implementationNames.0x5C4F5e749A61a9503c4AAE8a9393e89609a0e804:
-        "L1ERC721Bridge"
      implementationNames.eth:0x6161C14A37Bc428401A011E5941330cD169a0255:
+        "Proxy"
      implementationNames.eth:0x5C4F5e749A61a9503c4AAE8a9393e89609a0e804:
+        "L1ERC721Bridge"
    }
```

```diff
    contract OptimismMintableERC20Factory (0x65f0819c647E06C3191a8b2dd59031259746FB4F) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      address:
-        "0x65f0819c647E06C3191a8b2dd59031259746FB4F"
+        "eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
+        "eth:0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
      values.$pastUpgrades.0.2.0:
-        "0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
+        "eth:0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567"
      values.bridge:
-        "0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
+        "eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
      values.BRIDGE:
-        "0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
+        "eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
      implementationNames.0x65f0819c647E06C3191a8b2dd59031259746FB4F:
-        "Proxy"
      implementationNames.0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567:
-        "OptimismMintableERC20Factory"
      implementationNames.eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F:
+        "Proxy"
      implementationNames.eth:0x39Aea2Dd53f2d01c15877aCc2791af6BDD7aD567:
+        "OptimismMintableERC20Factory"
    }
```

```diff
    EOA  (0x68613d8855330d6aF690d7F3E896761df01D364B) {
    +++ description: None
      address:
-        "0x68613d8855330d6aF690d7F3E896761df01D364B"
+        "eth:0x68613d8855330d6aF690d7F3E896761df01D364B"
    }
```

```diff
    contract SuperchainConfig (0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      address:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0x068E44eB31e111028c41598E4535be7468674D0A"
+        "eth:0x068E44eB31e111028c41598E4535be7468674D0A"
      values.$pastUpgrades.0.2.0:
-        "0x068E44eB31e111028c41598E4535be7468674D0A"
+        "eth:0x068E44eB31e111028c41598E4535be7468674D0A"
      values.guardian:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      implementationNames.0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e:
-        "Proxy"
      implementationNames.0x068E44eB31e111028c41598E4535be7468674D0A:
-        "SuperchainConfig"
      implementationNames.eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e:
+        "Proxy"
      implementationNames.eth:0x068E44eB31e111028c41598E4535be7468674D0A:
+        "SuperchainConfig"
    }
```

```diff
    EOA  (0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256) {
    +++ description: None
      address:
-        "0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256"
+        "eth:0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256"
    }
```

```diff
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      address:
-        "0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0x67866A5052E5302aaD08e9f352331fd8622eB6DC"
+        "eth:0x67866A5052E5302aaD08e9f352331fd8622eB6DC"
      values.$pastUpgrades.0.2.0:
-        "0x67866A5052E5302aaD08e9f352331fd8622eB6DC"
+        "eth:0x67866A5052E5302aaD08e9f352331fd8622eB6DC"
      values.batcherHash:
-        "0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d"
+        "eth:0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d"
      values.batchInbox:
-        "0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6"
+        "eth:0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6"
      values.disputeGameFactory:
-        "0x0d3BCBe63Ee8D286a4015aFA2c7FaA0B2f48067b"
+        "eth:0x0d3BCBe63Ee8D286a4015aFA2c7FaA0B2f48067b"
      values.gasPayingToken.addr_:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.l1CrossDomainMessenger:
-        "0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      values.l1ERC721Bridge:
-        "0x6161C14A37Bc428401A011E5941330cD169a0255"
+        "eth:0x6161C14A37Bc428401A011E5941330cD169a0255"
      values.l1StandardBridge:
-        "0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
+        "eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
      values.optimismMintableERC20Factory:
-        "0x65f0819c647E06C3191a8b2dd59031259746FB4F"
+        "eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F"
      values.optimismPortal:
-        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      values.owner:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      values.sequencerInbox:
-        "0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6"
+        "eth:0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6"
      values.unsafeBlockSigner:
-        "0x68613d8855330d6aF690d7F3E896761df01D364B"
+        "eth:0x68613d8855330d6aF690d7F3E896761df01D364B"
      implementationNames.0x806d48562C224a1332F2De8CCb02DDe8E8a5549E:
-        "Proxy"
      implementationNames.0x67866A5052E5302aaD08e9f352331fd8622eB6DC:
-        "SystemConfig"
      implementationNames.eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E:
+        "Proxy"
      implementationNames.eth:0x67866A5052E5302aaD08e9f352331fd8622eB6DC:
+        "SystemConfig"
    }
```

```diff
    EOA  (0x8D882B43220A190779c2dF25901f9E089dd4fa7D) {
    +++ description: None
      address:
-        "0x8D882B43220A190779c2dF25901f9E089dd4fa7D"
+        "eth:0x8D882B43220A190779c2dF25901f9E089dd4fa7D"
    }
```

```diff
    EOA  (0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6) {
    +++ description: None
      address:
-        "0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6"
+        "eth:0xA77F057914FdC5473dc03dC88E4B84302FA1EEb6"
    }
```

```diff
    EOA  (0xb004d94314a34627C09E4b8f83D9E7420d99BbFC) {
    +++ description: None
      address:
-        "0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
+        "eth:0xb004d94314a34627C09E4b8f83D9E7420d99BbFC"
    }
```

```diff
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) {
    +++ description: None
      address:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.addressManager:
-        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      values.owner:
-        "0x2bf43034b9559643e986A2fE3cE015a18247b904"
+        "eth:0x2bf43034b9559643e986A2fE3cE015a18247b904"
      implementationNames.0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8:
-        "ProxyAdmin"
      implementationNames.eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8:
+        "ProxyAdmin"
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
    EOA  (0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9) {
    +++ description: None
      address:
-        "0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
+        "eth:0xD61640d06dC7A61C46d9515680b4DDd2AC51E9A9"
    }
```

```diff
    contract L1StandardBridge (0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      address:
-        "0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
+        "eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0xb7900B27Be8f0E0fF65d1C3A4671e1220437dd2b"
+        "eth:0xb7900B27Be8f0E0fF65d1C3A4671e1220437dd2b"
      values.l2TokenBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.messenger:
-        "0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      values.MESSENGER:
-        "0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      values.OTHER_BRIDGE:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.otherBridge:
-        "0x4200000000000000000000000000000000000010"
+        "eth:0x4200000000000000000000000000000000000010"
      values.superchainConfig:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      values.systemConfig:
-        "0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      implementationNames.0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba:
-        "L1ChugSplashProxy"
      implementationNames.0xb7900B27Be8f0E0fF65d1C3A4671e1220437dd2b:
-        "L1StandardBridge"
      implementationNames.eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba:
+        "L1ChugSplashProxy"
      implementationNames.eth:0xb7900B27Be8f0E0fF65d1C3A4671e1220437dd2b:
+        "L1StandardBridge"
    }
```

```diff
    contract L1CrossDomainMessenger (0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      address:
-        "0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      values.$admin:
-        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      values.$implementation:
-        "0x094e6508ba9d9bf1ce421fff3dE06aE56e67901b"
+        "eth:0x094e6508ba9d9bf1ce421fff3dE06aE56e67901b"
      values.$pastUpgrades.0.2.0:
-        "0x094e6508ba9d9bf1ce421fff3dE06aE56e67901b"
+        "eth:0x094e6508ba9d9bf1ce421fff3dE06aE56e67901b"
      values.OTHER_MESSENGER:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.otherMessenger:
-        "0x4200000000000000000000000000000000000007"
+        "eth:0x4200000000000000000000000000000000000007"
      values.portal:
-        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      values.PORTAL:
-        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      values.ResolvedDelegateProxy_addressManager:
-        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      values.superchainConfig:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      values.systemConfig:
-        "0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      implementationNames.0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c:
-        "ResolvedDelegateProxy"
      implementationNames.0x094e6508ba9d9bf1ce421fff3dE06aE56e67901b:
-        "L1CrossDomainMessenger"
      implementationNames.eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c:
+        "ResolvedDelegateProxy"
      implementationNames.eth:0x094e6508ba9d9bf1ce421fff3dE06aE56e67901b:
+        "L1CrossDomainMessenger"
    }
```

```diff
+   Status: CREATED
    contract AddressManager (0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x4ccAAF69F41c5810cA875183648B577CaCf1F67E)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x4E259Ee5F4136408908160dD32295A5031Fa426F)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x6161C14A37Bc428401A011E5941330cD169a0255)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x65f0819c647E06C3191a8b2dd59031259746FB4F)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

Generated with discovered.json: 0xab27b1339702cf8baaba57625d10018b7078085f

# Diff at Mon, 14 Jul 2025 08:02:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0dc82cd5064c9c6dc9fb20e2291a8bb6b2048e27 block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract OptimismMintableERC20Factory (0x65f0819c647E06C3191a8b2dd59031259746FB4F) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      description:
-        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa."
+        "A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa."
    }
```

Generated with discovered.json: 0x6b0fe1130c868ca50319397daf9472c4fe3a5a10

# Diff at Fri, 04 Jul 2025 12:19:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      receivedPermissions.1.from:
-        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      receivedPermissions.2.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.2.from:
-        "ethereum:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      receivedPermissions.3.from:
-        "ethereum:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      receivedPermissions.4.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.4.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
      receivedPermissions.5.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.5.from:
-        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      receivedPermissions.6.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.6.from:
-        "ethereum:0x6161C14A37Bc428401A011E5941330cD169a0255"
+        "eth:0x6161C14A37Bc428401A011E5941330cD169a0255"
      receivedPermissions.7.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.7.from:
-        "ethereum:0x65f0819c647E06C3191a8b2dd59031259746FB4F"
+        "eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F"
      receivedPermissions.8.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.8.from:
-        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      receivedPermissions.9.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.9.from:
-        "ethereum:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      receivedPermissions.10.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.10.from:
-        "ethereum:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
+        "eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
      receivedPermissions.11.via.0.address:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
      receivedPermissions.11.from:
-        "ethereum:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
+        "eth:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
    }
```

```diff
    EOA  (0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
    }
```

```diff
    EOA  (0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
      receivedPermissions.1.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
    }
```

```diff
    EOA  (0x8D882B43220A190779c2dF25901f9E089dd4fa7D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
      receivedPermissions.1.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
    }
```

```diff
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "eth:0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      directlyReceivedPermissions.1.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "eth:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
      directlyReceivedPermissions.2.from:
-        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "eth:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      directlyReceivedPermissions.3.from:
-        "ethereum:0x6161C14A37Bc428401A011E5941330cD169a0255"
+        "eth:0x6161C14A37Bc428401A011E5941330cD169a0255"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x65f0819c647E06C3191a8b2dd59031259746FB4F"
+        "eth:0x65f0819c647E06C3191a8b2dd59031259746FB4F"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "eth:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "eth:0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      directlyReceivedPermissions.7.from:
-        "ethereum:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
+        "eth:0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba"
      directlyReceivedPermissions.8.from:
-        "ethereum:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
+        "eth:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
    }
```

Generated with discovered.json: 0x9be988dc7902ae3e89a3ea0dfa982a238e2e7085

# Diff at Mon, 16 Jun 2025 08:41:58 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e1208475abce20cea1768d2e4878c03350c1b7c9 block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E","role":"admin","via":[{"address":"ethereum:0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}
      receivedPermissions.10.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "ethereum:0x6161C14A37Bc428401A011E5941330cD169a0255"
      receivedPermissions.9.from:
-        "ethereum:0x6161C14A37Bc428401A011E5941330cD169a0255"
+        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      receivedPermissions.8.from:
-        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      receivedPermissions.7.from:
-        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "ethereum:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
    }
```

```diff
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) {
    +++ description: None
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E","role":"admin"}
      directlyReceivedPermissions.7.from:
-        "ethereum:0x4ccAAF69F41c5810cA875183648B577CaCf1F67E"
+        "ethereum:0x6161C14A37Bc428401A011E5941330cD169a0255"
      directlyReceivedPermissions.6.from:
-        "ethereum:0x6161C14A37Bc428401A011E5941330cD169a0255"
+        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      directlyReceivedPermissions.5.from:
-        "ethereum:0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      directlyReceivedPermissions.4.from:
-        "ethereum:0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "ethereum:0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c"
    }
```

```diff
    contract L1CrossDomainMessenger (0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$admin:
+        "0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"
    }
```

Generated with discovered.json: 0x4840c2b0d2cc9e4a11b5ff639b269f51dd5cf180

# Diff at Fri, 30 May 2025 06:58:30 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 21916627
- current block number: 21916627

## Description

config: change comment about eip1559 fee val

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      fieldMeta.eip1559Denominator:
+        {"description":"volatility param: lower denominator -> quicker fee changes on L2"}
    }
```

Generated with discovered.json: 0xe314fa12c9910a77dea8358027703123d89876a2

# Diff at Fri, 23 May 2025 09:40:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21916627
- current block number: 21916627

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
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
-        "interact"
+        "upgrade"
      receivedPermissions.6.from:
-        "0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
+        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      receivedPermissions.6.description:
-        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.6.via:
+        [{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]
      receivedPermissions.5.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.5.from:
-        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      receivedPermissions.5.description:
-        "set and change address mappings."
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "0x806d48562C224a1332F2De8CCb02DDe8E8a5549E"
      receivedPermissions.4.via:
-        [{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]
      receivedPermissions.4.description:
+        "it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system."
      receivedPermissions.4.role:
+        ".owner"
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      receivedPermissions.3.description:
+        "set and change address mappings."
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.role:
+        ".guardian"
      receivedPermissions.1.role:
+        ".guardian"
      receivedPermissions.0.role:
+        ".$admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d) {
    +++ description: None
      receivedPermissions.0.role:
+        ".batcherHash"
    }
```

```diff
    EOA  (0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"challenge","from":"0x4ccAAF69F41c5810cA875183648B577CaCf1F67E","role":".CHALLENGER"}
      receivedPermissions.0.role:
+        ".challenger"
    }
```

```diff
    EOA  (0x8D882B43220A190779c2dF25901f9E089dd4fa7D) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"propose","from":"0x4ccAAF69F41c5810cA875183648B577CaCf1F67E","role":".proposer"}
      receivedPermissions.0.role:
+        ".PROPOSER"
    }
```

```diff
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) {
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
-        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
+        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
      directlyReceivedPermissions.3.description:
-        "set and change address mappings."
      directlyReceivedPermissions.3.role:
+        "admin"
      directlyReceivedPermissions.2.from:
-        "0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e"
+        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
      directlyReceivedPermissions.2.role:
+        "admin"
      directlyReceivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions.1.from:
-        "0x4E259Ee5F4136408908160dD32295A5031Fa426F"
+        "0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B"
      directlyReceivedPermissions.1.description:
+        "set and change address mappings."
      directlyReceivedPermissions.1.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".$admin"
    }
```

Generated with discovered.json: 0xfe14f912f335cfcf7336e2f1b26a4460c29fb030

# Diff at Tue, 29 Apr 2025 08:19:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21916627
- current block number: 21916627

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract AddressManager (0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      issuedPermissions:
-        [{"permission":"interact","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","description":"set and change address mappings.","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract L2OutputOracle (0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      issuedPermissions:
-        [{"permission":"challenge","to":"0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256","via":[]},{"permission":"propose","to":"0x8D882B43220A190779c2dF25901f9E089dd4fa7D","via":[]},{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract OptimismPortal (0x4E259Ee5F4136408908160dD32295A5031Fa426F) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[]},{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract L1ERC721Bridge (0x6161C14A37Bc428401A011E5941330cD169a0255) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract OptimismMintableERC20Factory (0x65f0819c647E06C3191a8b2dd59031259746FB4F) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract SuperchainConfig (0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      issuedPermissions:
-        [{"permission":"guard","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[]},{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","description":"it can update the preconfer address, the batch submitter (Sequencer) address and the gas configuration of the system.","via":[]},{"permission":"sequence","to":"0x5b99FB854eFA37aD4DCbFcCB94af09f5D4CFb32d","via":[]},{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

```diff
    contract L1StandardBridge (0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2bf43034b9559643e986A2fE3cE015a18247b904","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","via":[{"address":"0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8"}]}]
    }
```

Generated with discovered.json: 0x6ce5d076498ed418260cbd7b523ccb0e3db20d42

# Diff at Thu, 27 Mar 2025 11:14:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21916627
- current block number: 21916627

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract AddressManager (0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      category:
+        {"name":"Spam","priority":-1}
    }
```

Generated with discovered.json: 0x25a37db94fdf9485003f3a0408221395fbbd4faf

# Diff at Wed, 19 Mar 2025 13:04:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract undefined (0x76b7C4dfca62E9F44DD4F04b4a14ba9e84Aa5256) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0x8D882B43220A190779c2dF25901f9E089dd4fa7D) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x736be0fee3f3362bbc9fbb26bbd61c6b63bf8d09

# Diff at Tue, 04 Mar 2025 11:25:42 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@be38e12d3ff947ca8de40f3a23a9ba1875a54f5a block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.opStackDA.isSomeTxsLengthEqualToCelestiaDAExample:
-        true
      values.opStackDA.isUsingCelestia:
+        true
    }
```

Generated with discovered.json: 0x563d5e9f449fc7e18928e40336a3cd1afeccae43

# Diff at Tue, 04 Mar 2025 10:39:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21916627
- current block number: 21916627

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract AddressManager (0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      sinceBlock:
+        21337905
    }
```

```diff
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904) {
    +++ description: None
      sinceBlock:
+        20367195
    }
```

```diff
    contract L2OutputOracle (0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      sinceBlock:
+        21337906
    }
```

```diff
    contract OptimismPortal (0x4E259Ee5F4136408908160dD32295A5031Fa426F) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      sinceBlock:
+        21337905
    }
```

```diff
    contract L1ERC721Bridge (0x6161C14A37Bc428401A011E5941330cD169a0255) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sinceBlock:
+        21337905
    }
```

```diff
    contract OptimismMintableERC20Factory (0x65f0819c647E06C3191a8b2dd59031259746FB4F) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sinceBlock:
+        21337905
    }
```

```diff
    contract SuperchainConfig (0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      sinceBlock:
+        21337905
    }
```

```diff
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sinceBlock:
+        21337905
    }
```

```diff
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8) {
    +++ description: None
      sinceBlock:
+        21337905
    }
```

```diff
    contract L1StandardBridge (0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      sinceBlock:
+        21337905
    }
```

```diff
    contract L1CrossDomainMessenger (0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sinceBlock:
+        21337905
    }
```

Generated with discovered.json: 0xbc454f94f0b56194761c5e2293d712c321b3657e

# Diff at Wed, 26 Feb 2025 10:32:48 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21916627
- current block number: 21916627

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21916627 (main branch discovery), not current.

```diff
    contract L2OutputOracle (0x4ccAAF69F41c5810cA875183648B577CaCf1F67E) {
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract OptimismPortal (0x4E259Ee5F4136408908160dD32295A5031Fa426F) {
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1ERC721Bridge (0x6161C14A37Bc428401A011E5941330cD169a0255) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract SuperchainConfig (0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
      category:
+        {"name":"Governance","priority":3}
    }
```

```diff
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract L1StandardBridge (0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba) {
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

```diff
    contract L1CrossDomainMessenger (0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      category:
+        {"name":"Canonical Bridges","priority":2}
    }
```

Generated with discovered.json: 0xb3a795411023998accc5fb931a30edd019a7aef2

# Diff at Mon, 24 Feb 2025 14:17:24 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 21916627

## Description

Initial discovery of an op stack optimium with unused DisputeGameFactory (uses L2OutputOracle).

## Initial discovery

```diff
+   Status: CREATED
    contract AddressManager (0x15c249E46A2F924C2dB3A1560CF86729bAD1f07B)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract Caldera Multisig 3 (0x2bf43034b9559643e986A2fE3cE015a18247b904)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L2OutputOracle (0x4ccAAF69F41c5810cA875183648B577CaCf1F67E)
    +++ description: Contains a list of proposed state roots which Proposers assert to be a result of block execution. Currently only the PROPOSER address can submit new state roots.
```

```diff
+   Status: CREATED
    contract OptimismPortal (0x4E259Ee5F4136408908160dD32295A5031Fa426F)
    +++ description: The main entry point to deposit funds from host chain to this chain. It also allows to prove and finalize withdrawals.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge (0x6161C14A37Bc428401A011E5941330cD169a0255)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (0x65f0819c647E06C3191a8b2dd59031259746FB4F)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintablERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (0x7280d2BFd18aa1383C2218E6Bb2964bA8287c66e)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract SystemConfig (0x806d48562C224a1332F2De8CCb02DDe8E8a5549E)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xb7e0a0507cAfD755B3527Aa1F8b7449222A79Cf8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1StandardBridge (0xdc20aA63D3DE59574E065957190D8f24e0F7B8Ba)
    +++ description: The main entry point to deposit ERC20 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (0xF333158DCCad1dF6C3F0a3aEe8BC31fA94d9eD5c)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

