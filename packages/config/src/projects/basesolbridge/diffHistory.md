Generated with discovered.json: 0x9ac58b30e63613cb7ed5c00b6c1cf151ca2bd49f

# Diff at Tue, 15 Dec 2026 11:28:40 GMT:

- id: 39febd4b
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1796304029
- current timestamp: 1796304029

## Description

Detect Solady `ERC1967Factory` proxies on `Bridge`, `BridgeValidator`, and `CrossChainERC20Factory`, exposing their actual proxy admin EOA (`base:0xa966054731540a48b28990b63Dcf4f33d8aE57B2`) instead of zero/ownerFallback, and update `BridgeValidator` description and `Bridge` dependencies.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304029 (main branch discovery), not current.

```diff
    contract Bridge (base:0x3eff766C76a1be2Ce1aCF2B69c78bCae257D5188) [basesolbridge/Bridge] {
    +++ description: Core contract of the Base <> Solana bridge on the Base side. Outgoing messages (token transfers and arbitrary Solana instructions) are appended to an onchain merkle mountain range accumulator that is consumed by offchain infrastructure and the bridge program on Solana. Incoming messages from Solana must first be attested in the BridgeValidator and can then be relayed permissionlessly: they mint CrossChainERC20 tokens, release escrowed Base-native assets or execute arbitrary calls through per-user Twin contracts. Base-native assets (ETH, ERC20s) that are bridged to Solana are escrowed in this contract.
      proxyType:
-        "EIP1967 proxy"
+        "ERC1967Factory proxy"
      values.$adminProvenance:
-        "ownerFallback"
      values.$pastUpgrades.0:
+        ["2025-11-26T16:35:47.000Z","0xee0d10969a73e91d58b54bdd8f96dd22feff9a47486b20ede6df51b676df1051",["base:0x9b937e776cb00cE79036e58ff1dE777df8Ebde48"]]
      values.$upgradeCount:
-        0
+        1
      values.$factory:
+        "base:0x0000000000006396FF2a80c067f99B3d2Ab4Df24"
    }
```

```diff
    EOA (base:0xa966054731540a48b28990b63Dcf4f33d8aE57B2) {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"upgrade","from":"base:0xAF24c1c24Ff3BF1e6D882518120fC25442d6794B","role":"admin"}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"base:0xDD56781d0509650f8C2981231B6C917f2d5d7dF2","role":"admin"}
    }
```

```diff
    contract BridgeValidator (base:0xAF24c1c24Ff3BF1e6D882518120fC25442d6794B) [basesolbridge/BridgeValidator] {
    +++ description: Attestation registry for messages passed from Solana to Base: batches of message hashes become valid for execution in the Bridge after being co-signed by at least 2 of 2 Base validators and 3 partner validators listed in the SignerRegistry. The current implementation exposes no functions to change the validator set or thresholds, but the contract is a Solady ERC1967Factory proxy upgradeable by its proxy admin.
      proxyType:
-        "EIP1967 proxy"
+        "ERC1967Factory proxy"
      description:
-        "Attestation registry for messages passed from Solana to Base: batches of message hashes become valid for execution in the Bridge after being co-signed by at least 2 of 2 Base validators and 3 partner validators listed in the SignerRegistry. The validator set and thresholds are fixed at initialization: the contract exposes no functions to change them and its proxy has no admin."
+        "Attestation registry for messages passed from Solana to Base: batches of message hashes become valid for execution in the Bridge after being co-signed by at least 2 of 2 Base validators and 3 partner validators listed in the SignerRegistry. The current implementation exposes no functions to change the validator set or thresholds, but the contract is a Solady ERC1967Factory proxy upgradeable by its proxy admin."
      values.$admin:
-        "base:0x0000000000000000000000000000000000000000"
+        "base:0xa966054731540a48b28990b63Dcf4f33d8aE57B2"
      values.$adminProvenance:
-        "zero"
      values.$pastUpgrades.0:
+        ["2025-11-26T16:35:37.000Z","0xcd4041d7bfbdf3a32ceff0630b2bc0d23085df2dc8e3b96a26a558b6e8ec3579",["base:0x8bb6C703e6928fc1A15132459C1eD3AdE9214b8a"]]
      values.$upgradeCount:
-        0
+        1
      values.$factory:
+        "base:0x0000000000006396FF2a80c067f99B3d2Ab4Df24"
      fieldMeta.baseValidators.description:
-        "Base validator set, fixed at initialization."
+        "Base validator set, fixed in the current implementation (can only change via a BridgeValidator proxy upgrade)."
    }
```

```diff
    contract CrossChainERC20Factory (base:0xDD56781d0509650f8C2981231B6C917f2d5d7dF2) [basesolbridge/CrossChainERC20Factory] {
    +++ description: Factory that permissionlessly deploys CrossChainERC20 token contracts (beacon proxies) representing Solana-native assets (SOL and SPL tokens) on Base. The deployed tokens are minted and burned by the Bridge.
      proxyType:
-        "EIP1967 proxy"
+        "ERC1967Factory proxy"
      values.$admin:
-        "base:0x0000000000000000000000000000000000000000"
+        "base:0xa966054731540a48b28990b63Dcf4f33d8aE57B2"
      values.$adminProvenance:
-        "zero"
      values.$pastUpgrades.0:
+        ["2025-11-26T16:35:25.000Z","0x59ba4ca570887d20f5b14e19798da4a1aa8f635770870b961a1372753ea133cb",["base:0x92Fc5119dC6a68eD161AFfBe59792AA04d8C375c"]]
      values.$upgradeCount:
-        0
+        1
      values.$factory:
+        "base:0x0000000000006396FF2a80c067f99B3d2Ab4Df24"
    }
```

Generated with discovered.json: 0xf4f3b6c93f5d881f40038a5e3457eae554a0ad41

# Diff at Mon, 14 Dec 2026 17:52:43 GMT:

- id: 2b65b4e1
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796304029
- current timestamp: 1796304029

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304029 (main branch discovery), not current.

```diff
    contract Bridge (base:0x3eff766C76a1be2Ce1aCF2B69c78bCae257D5188) [basesolbridge/Bridge] {
    +++ description: Core contract of the Base <> Solana bridge on the Base side. Outgoing messages (token transfers and arbitrary Solana instructions) are appended to an onchain merkle mountain range accumulator that is consumed by offchain infrastructure and the bridge program on Solana. Incoming messages from Solana must first be attested in the BridgeValidator and can then be relayed permissionlessly: they mint CrossChainERC20 tokens, release escrowed Base-native assets or execute arbitrary calls through per-user Twin contracts. Base-native assets (ETH, ERC20s) that are bridged to Solana are escrowed in this contract.
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract BridgeValidator (base:0xAF24c1c24Ff3BF1e6D882518120fC25442d6794B) [basesolbridge/BridgeValidator] {
    +++ description: Attestation registry for messages passed from Solana to Base: batches of message hashes become valid for execution in the Bridge after being co-signed by at least 2 of 2 Base validators and 3 partner validators listed in the SignerRegistry. The validator set and thresholds are fixed at initialization: the contract exposes no functions to change them and its proxy has no admin.
      values.$adminProvenance:
+        "zero"
    }
```

```diff
    contract CrossChainERC20Factory (base:0xDD56781d0509650f8C2981231B6C917f2d5d7dF2) [basesolbridge/CrossChainERC20Factory] {
    +++ description: Factory that permissionlessly deploys CrossChainERC20 token contracts (beacon proxies) representing Solana-native assets (SOL and SPL tokens) on Base. The deployed tokens are minted and burned by the Bridge.
      values.$adminProvenance:
+        "zero"
    }
```

Generated with discovered.json: 0xbc152a0fb7f218fbc4d1b5d58f38f92fa8b97ddd

# Diff at Thu, 03 Dec 2026 13:30:13 GMT:

- id: 29fa2d08
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@346073d66f04ed36382ddd93b601928808fc14f4 block: 1787816633
- current timestamp: 1796304029

## Description

The RBACTimelock that manages the partner signer set lost one of its three proposers, `base:0xdbE2d99519E9C70669129Dfa9387E51E443fb48F`, which was also a canceller. Its delay is unchanged.

## Watched changes

```diff
    contract RBACTimelock (base:0x7B0328745A01634c32eFAf041d91432a075B308D) [transporter/RBACTimelock] {
    +++ description: Role based timelock used to administer CCIP contracts.
      values.accessControl.PROPOSER_ROLE.members.1:
-        "base:0xdbE2d99519E9C70669129Dfa9387E51E443fb48F"
      values.accessControl.CANCELLER_ROLE.members.2:
-        "base:0xdbE2d99519E9C70669129Dfa9387E51E443fb48F"
+++ description: Current accounts granted permission to cancel scheduled operations.
      values.cancellerRoleMembers.2:
-        "base:0xdbE2d99519E9C70669129Dfa9387E51E443fb48F"
+++ description: Current accounts granted permission to schedule operations.
      values.proposerRoleMembers.1:
-        "base:0xdbE2d99519E9C70669129Dfa9387E51E443fb48F"
    }
```

Generated with discovered.json: 0x515e9f9c0cd81c649cbdba5f9b9cf04d6e495326

# Diff at Fri, 16 Oct 2026 05:36:47 GMT:

- id: 08871f6a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1787816633
- current timestamp: 1787816633

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787816633 (main branch discovery), not current.

```diff
    contract TwinBeacon (base:0xb326c02150bb0De265Bb0eCeDA53531ab0163bf6) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as base:0xb0887e4793d944Cf7bA674B3b3FA5C15900ddaA7. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract CrossChainERC20Beacon (base:0xdDc41fdA4B758728d07F4686DbE7D1C75C6b2552) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as base:0x0c39C78Dc31082187D8D7de9937bA46Ddba3c043. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x29a6f3484edc2b815c058288852a5179fdd14d11

# Diff at Fri, 25 Sep 2026 12:12:05 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c54798b83fbfc4919dbd395e330e0bc4be5f7f26 block: 1787816633
- current timestamp: 1787816633

## Description

Replace naive config merge with explicit assignment

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787816633 (main branch discovery), not current.

```diff
    contract TwinBeacon (base:0xb326c02150bb0De265Bb0eCeDA53531ab0163bf6) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as base:0xb0887e4793d944Cf7bA674B3b3FA5C15900ddaA7. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

```diff
    contract CrossChainERC20Beacon (base:0xdDc41fdA4B758728d07F4686DbE7D1C75C6b2552) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as base:0x0c39C78Dc31082187D8D7de9937bA46Ddba3c043. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xac77759fc174c49b48f5170ab7f257ab521e8e1a

# Diff at Mon, 21 Sep 2026 11:23:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1787816633
- current timestamp: 1787816633

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787816633 (main branch discovery), not current.

```diff
    contract TwinBeacon (base:0xb326c02150bb0De265Bb0eCeDA53531ab0163bf6) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as base:0xb0887e4793d944Cf7bA674B3b3FA5C15900ddaA7. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

```diff
    contract CrossChainERC20Beacon (base:0xdDc41fdA4B758728d07F4686DbE7D1C75C6b2552) [global/UpgradeableBeacon] {
    +++ description: A beacon with an upgradeable implementation currently set as base:0x0c39C78Dc31082187D8D7de9937bA46Ddba3c043. Beacon proxy contracts pointing to this beacon will all use its implementation.
      fieldMeta.owner:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x47685e2f84e2d2fe3d393e0614679ba88940f80e

# Diff at Thu, 27 Aug 2026 07:45:21 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1787816633

## Description

Initial discovery of the Base <> Solana native bridge (Base side): Bridge escrow with MMR (merkle mountain range) message accumulator, BridgeValidator (2-of-2 Base validators + 3-of-10 Chainlink partner signers, fixed at initialization), SignerRegistry owned by the CCIP RBACTimelock (border of this discovery), CrossChainERC20/Twin beacon architecture upgradable by a single EOA.

## Initial discovery

```diff
+   Status: CREATED
    contract CrossChainERC20 (base:0x0c39C78Dc31082187D8D7de9937bA46Ddba3c043) [basesolbridge/CrossChainERC20]
    +++ description: Implementation contract for the CrossChainERC20 tokens (beacon proxies) representing Solana-native assets on Base (e.g. SOL, JitoSOL). Only the Bridge can mint and burn them.
```

```diff
+   Status: CREATED
    contract Bridge (base:0x3eff766C76a1be2Ce1aCF2B69c78bCae257D5188) [basesolbridge/Bridge]
    +++ description: Core contract of the Base <> Solana bridge on the Base side. Outgoing messages (token transfers and arbitrary Solana instructions) are appended to an onchain merkle mountain range accumulator that is consumed by offchain infrastructure and the bridge program on Solana. Incoming messages from Solana must first be attested in the BridgeValidator and can then be relayed permissionlessly: they mint CrossChainERC20 tokens, release escrowed Base-native assets or execute arbitrary calls through per-user Twin contracts. Base-native assets (ETH, ERC20s) that are bridged to Solana are escrowed in this contract.
```

```diff
+   Status: CREATED
    contract SignerRegistry (base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a) [basesolbridge/SignerRegistry]
    +++ description: Registry of the partner validator set that co-signs attestations of Solana -> Base messages for the BridgeValidator of the Base <> Solana bridge.
```

```diff
+   Status: CREATED
    contract RBACTimelock (base:0x7B0328745A01634c32eFAf041d91432a075B308D) [transporter/RBACTimelock]
    +++ description: Role based timelock used to administer CCIP contracts.
```

```diff
+   Status: CREATED
    contract BridgeValidator (base:0xAF24c1c24Ff3BF1e6D882518120fC25442d6794B) [basesolbridge/BridgeValidator]
    +++ description: Attestation registry for messages passed from Solana to Base: batches of message hashes become valid for execution in the Bridge after being co-signed by at least 2 of 2 Base validators and 3 partner validators listed in the SignerRegistry. The validator set and thresholds are fixed at initialization: the contract exposes no functions to change them and its proxy has no admin.
```

```diff
+   Status: CREATED
    contract Twin (base:0xb0887e4793d944Cf7bA674B3b3FA5C15900ddaA7) [basesolbridge/Twin]
    +++ description: Implementation contract for Twin accounts: each Solana address gets a deterministic Twin beacon proxy on Base that executes arbitrary calls on its behalf when instructed via bridge messages from Solana. Only the Bridge can call it.
```

```diff
+   Status: CREATED
    contract TwinBeacon (base:0xb326c02150bb0De265Bb0eCeDA53531ab0163bf6) [global/UpgradeableBeacon]
    +++ description: A beacon with an upgradeable implementation currently set as base:0xb0887e4793d944Cf7bA674B3b3FA5C15900ddaA7. Beacon proxy contracts pointing to this beacon will all use its implementation.
```

```diff
+   Status: CREATED
    contract CrossChainERC20Factory (base:0xDD56781d0509650f8C2981231B6C917f2d5d7dF2) [basesolbridge/CrossChainERC20Factory]
    +++ description: Factory that permissionlessly deploys CrossChainERC20 token contracts (beacon proxies) representing Solana-native assets (SOL and SPL tokens) on Base. The deployed tokens are minted and burned by the Bridge.
```

```diff
+   Status: CREATED
    contract CrossChainERC20Beacon (base:0xdDc41fdA4B758728d07F4686DbE7D1C75C6b2552) [global/UpgradeableBeacon]
    +++ description: A beacon with an upgradeable implementation currently set as base:0x0c39C78Dc31082187D8D7de9937bA46Ddba3c043. Beacon proxy contracts pointing to this beacon will all use its implementation.
```
