Generated with discovered.json: 0x5c62c4552ff2d21f54e443d949ebe79b65721546

# Diff at Thu, 03 Dec 2026 13:04:19 GMT:

- id: bd94ccdd
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@4c3c48fc5436e7a5f4cd55c28d37825518a5f00a block: 1787816633
- current timestamp: 1787816633

## Description

Remodel permissions with fail-closed Clingo rules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787816633 (main branch discovery), not current.

```diff
    contract Bridge (base:0x3eff766C76a1be2Ce1aCF2B69c78bCae257D5188) [basesolbridge/Bridge] {
    +++ description: Core contract of the Base <> Solana bridge on the Base side. Outgoing messages (token transfers and arbitrary Solana instructions) are appended to an onchain merkle mountain range accumulator that is consumed by offchain infrastructure and the bridge program on Solana. Incoming messages from Solana must first be attested in the BridgeValidator and can then be relayed permissionlessly: they mint CrossChainERC20 tokens, release escrowed Base-native assets or execute arbitrary calls through per-user Twin contracts. Base-native assets (ETH, ERC20s) that are bridged to Solana are escrowed in this contract.
      unknownControl:
+        {"unaccountedFields":["BRIDGE_VALIDATOR","CROSS_CHAIN_ERC20_FACTORY","TWIN_BEACON"]}
    }
```

```diff
    contract RBACTimelock (base:0x7B0328745A01634c32eFAf041d91432a075B308D) [transporter/RBACTimelock] {
    +++ description: Role based timelock used to administer CCIP contracts.
      receivedPermissions:
-        [{"permission":"interact","from":"base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a","description":"add, remove and rotate the partner validator signers (up to 20) that attest Solana -> Base messages in the BridgeValidator.","role":".owner"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"grant or revoke roles on this timelock.","role":".adminRoleMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a","description":"add, remove and rotate the partner validator signers (up to 20) that attest Solana -> Base messages in the BridgeValidator.","role":".owner"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"grant or revoke roles on this timelock.","role":".adminRoleMembers"}]
      unknownControl:
+        {"unaccountedFields":["accessControl"]}
    }
```

```diff
    contract BridgeValidator (base:0xAF24c1c24Ff3BF1e6D882518120fC25442d6794B) [basesolbridge/BridgeValidator] {
    +++ description: Attestation registry for messages passed from Solana to Base: batches of message hashes become valid for execution in the Bridge after being co-signed by at least 2 of 2 Base validators and 3 partner validators listed in the SignerRegistry. The validator set and thresholds are fixed at initialization: the contract exposes no functions to change them and its proxy has no admin.
      unknownControl:
+        {"unaccountedFields":["BRIDGE","PARTNER_VALIDATORS"]}
    }
```

```diff
    contract CrossChainERC20Factory (base:0xDD56781d0509650f8C2981231B6C917f2d5d7dF2) [basesolbridge/CrossChainERC20Factory] {
    +++ description: Factory that permissionlessly deploys CrossChainERC20 token contracts (beacon proxies) representing Solana-native assets (SOL and SPL tokens) on Base. The deployed tokens are minted and burned by the Bridge.
      unknownControl:
+        {"unaccountedFields":["BEACON"]}
    }
```

```diff
    external contract (base:0x29adcaFEdB612cBDDAfAddB676b72e9Ac80682F2) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"cancel scheduled operations before they are executed.","role":".cancellerRoleMembers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0x68c38b653535daAF7E067CBC814cD34E88280CfE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a","description":"add, remove and rotate the partner validator signers (up to 20) that attest Solana -> Base messages in the BridgeValidator.","role":".owner","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D"}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"cancel scheduled operations before they are executed.","role":".cancellerRoleMembers"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"execute calls through this timelock without waiting for the configured delay.","role":".bypasserRoleMembers"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"grant or revoke roles on this timelock.","role":".adminRoleMembers","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","role":".bypasserRoleMembers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0xA68B757d60B5542F09A3123b72B96A03d07c50aB) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a","description":"add, remove and rotate the partner validator signers (up to 20) that attest Solana -> Base messages in the BridgeValidator.","role":".owner","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"cancel scheduled operations before they are executed.","role":".cancellerRoleMembers"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"grant or revoke roles on this timelock.","role":".adminRoleMembers","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"schedule operations that can be executed after the configured timelock delay.","role":".proposerRoleMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800,"role":".proposerRoleMembers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0xEeE2b71c85Db5c919963Aab330f62AE4a76aC5b1) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"execute scheduled operations after the configured timelock delay has elapsed.","role":".executorRoleMembers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0xF9f0a7B42202fAE9F5c03610dd9eE4Cf48FCc3DA) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a","description":"add, remove and rotate the partner validator signers (up to 20) that attest Solana -> Base messages in the BridgeValidator.","role":".owner","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"cancel scheduled operations before they are executed.","role":".cancellerRoleMembers"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"grant or revoke roles on this timelock.","role":".adminRoleMembers","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"schedule operations that can be executed after the configured timelock delay.","role":".proposerRoleMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800,"role":".proposerRoleMembers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
    }
```

```diff
    external contract (base:0xdbE2d99519E9C70669129Dfa9387E51E443fb48F) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"base:0x50Ea62F44f44C17d48390cc9fd235dac8E5e127a","description":"add, remove and rotate the partner validator signers (up to 20) that attest Solana -> Base messages in the BridgeValidator.","role":".owner","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"cancel scheduled operations before they are executed.","role":".cancellerRoleMembers"},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"grant or revoke roles on this timelock.","role":".adminRoleMembers","via":[{"address":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800}]},{"permission":"interact","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","description":"schedule operations that can be executed after the configured timelock delay.","role":".proposerRoleMembers"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"base:0x7B0328745A01634c32eFAf041d91432a075B308D","delay":10800,"role":".proposerRoleMembers"}]
      unknownControl:
+        {"reasons":["undiscovered"]}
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
