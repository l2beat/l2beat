Generated with discovered.json: 0xa0f4ac6d8b991fe211353f22ac90c7741e372d0a

# Diff at Wed, 16 Dec 2026 11:45:17 GMT:

- id: 2b265bf6
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1762264385
- current timestamp: 1762264385

## Description

Model Timelock normal delay and emergency instant execution as separate paths

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    external contract (eth:0x242daE44F5d8fb54B198D03a94dA45B5a4413e21) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"add new routes from proof selector to verifier / pessimisticVkey for pessimistic proofs.","role":".addPpRouteAC","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","condition":"if in emergency state"}]}
      receivedPermissions.0.via.0.condition:
-        "(no delay if in emergency state)"
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","description":"upgrade the implementation of wrapped tokens deployed by the bridge.","role":".proxiedTokensManager","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","condition":"if in emergency state"}]}
      receivedPermissions.4.via.0.condition:
-        "(no delay if in emergency state)"
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"manage all access control roles, add new rollup types (which are implementation contracts that can then be upgraded to by connected projects), update any connected projects to new rollup types, migrate to pessimistic proofs and rollback batches, connect existing rollups to the PolygonRollupManager.","role":".defaultAdminAC","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","condition":"if in emergency state"}]}
      receivedPermissions.6.via.0.condition:
-        "(no delay if in emergency state)"
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","description":"propose, cancel and execute transactions in the timelock and manage all access control roles.","role":".timelockAdminAC","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","condition":"if in emergency state"}]}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","description":"propose, cancel and execute transactions in the timelock and manage all access control roles.","role":".timelockAdminAC","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200}]}
      receivedPermissions.13:
+        {"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","description":"propose, cancel and execute transactions in the timelock and manage all access control roles.","role":".timelockAdminAC"}
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","role":"admin","via":[{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","condition":"if in emergency state"}]}
      receivedPermissions.15:
+        {"permission":"upgrade","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","role":"admin","via":[{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200}]}
      receivedPermissions.8.via.0.delay:
-        259200
      receivedPermissions.8.via.0.condition:
-        "(no delay if in emergency state)"
+        "if in emergency state"
      receivedPermissions.8.via.0:
+        {"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"}
      receivedPermissions.8.condition:
-        "(no delay if in emergency state)"
      receivedPermissions.8.role:
-        ".timelockAdminAC"
+        "admin"
      receivedPermissions.8.description:
-        "propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay."
      receivedPermissions.8.delay:
-        259200
      receivedPermissions.8.from:
-        "eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF"
+        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
      receivedPermissions.8.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.9.via:
+        [{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200}]
      receivedPermissions.9.condition:
-        "(no delay if in emergency state)"
      receivedPermissions.9.role:
-        ".timelockAdminAC"
+        "admin"
      receivedPermissions.9.description:
-        "propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay."
      receivedPermissions.9.delay:
-        259200
      receivedPermissions.9.from:
-        "eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF"
+        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
      receivedPermissions.9.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.10.via.1.delay:
-        259200
      receivedPermissions.10.via.1.condition:
-        "(no delay if in emergency state)"
+        "if in emergency state"
      receivedPermissions.10.from:
-        "eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      receivedPermissions.11.via.1.condition:
-        "(no delay if in emergency state)"
      receivedPermissions.11.from:
-        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      receivedPermissions.12.via.1.delay:
-        259200
      receivedPermissions.12.via.1.condition:
-        "(no delay if in emergency state)"
+        "if in emergency state"
      receivedPermissions.12.from:
-        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
      receivedPermissions.13.via.1.condition:
-        "(no delay if in emergency state)"
      directlyReceivedPermissions.0:
+        {"permission":"act","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"role":".timelockAdminAC"}
      directlyReceivedPermissions.0.condition:
-        "(no delay if in emergency state)"
+        "if in emergency state"
      directlyReceivedPermissions.0.delay:
-        259200
    }
```

```diff
    external contract (eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF) {
    +++ description: None
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"role":".timelockAdminAC"}
      directlyReceivedPermissions.1.condition:
-        "(no delay if in emergency state)"
+        "if in emergency state"
      directlyReceivedPermissions.1.delay:
-        259200
      directlyReceivedPermissions.5.condition:
-        "(no delay if in emergency state)"
      directlyReceivedPermissions.5.description:
-        "propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay."
+        "propose, cancel and execute transactions in the timelock and manage all access control roles."
      directlyReceivedPermissions.5.delay:
-        259200
    }
```

Generated with discovered.json: 0xb58d84d51724a71bae2e2e5ccd2bedfd71ed1f4c

# Diff at Mon, 14 Dec 2026 17:52:56 GMT:

- id: d20e259c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1762264385
- current timestamp: 1762264385

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract Verifier (eth:0x0775e11309d75aA6b0967917fB0213C5673eDf81) [polygon-cdk/Verifier] {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PolygonDataCommittee (eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 1/2).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xada59D145126A746976F0F56477aafFEB3acc8e3) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Validium (eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6","eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb","eth:0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"]
    }
```

Generated with discovered.json: 0x8a81f0b32bf9a34c1af457d363d9d6df9f6a738a

# Diff at Mon, 07 Dec 2026 08:28:21 GMT:

- id: a4dfebb1
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@202da68465dc6088680cddae791b03cebbe74dcf block: 1762264385
- current timestamp: 1762264385

## Description

Config: the data availability committee threshold is printed as required signatures out of members. The two numbers were reversed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 1/2).
      description:
-        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1)."
+        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 1/2)."
    }
```

Generated with discovered.json: 0x29d82a02b659d36fbc2ee01a03ec1cd19f557a24

# Diff at Fri, 16 Oct 2026 05:36:49 GMT:

- id: 5b487540
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1762264385
- current timestamp: 1762264385

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xada59D145126A746976F0F56477aafFEB3acc8e3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x908b9f2c0211c43f5e6cd4ebd9334036fe75bd6a

# Diff at Wed, 23 Sep 2026 05:46:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1762264385
- current timestamp: 1762264385

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xada59D145126A746976F0F56477aafFEB3acc8e3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"owner":{"severity":"HIGH"},"addressManager":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x49021648278d3e461d71aacd4aa805572c000a7d

# Diff at Mon, 21 Sep 2026 07:13:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb454ea5283bcf30e392f86e07ac240d516636b4 block: 1762264385
- current timestamp: 1762264385

## Description

ossification re-review: pause-role holders are identity, not mechanism (HIGH -> MEDIUM)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xada59D145126A746976F0F56477aafFEB3acc8e3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x3184460f10b437e3d35ad590633eef725d29663d

# Diff at Fri, 18 Sep 2026 09:34:45 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d903624f4bbcd7c3db85ae1858dfd3303fa28c5c block: 1762264385
- current timestamp: 1762264385

## Description

scroll: critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xada59D145126A746976F0F56477aafFEB3acc8e3) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x95579049cafa4e181cb845927b30cfaed069c75c

# Diff at Mon, 07 Sep 2026 08:37:48 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1762264385
- current timestamp: 1762264385

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    external contract AgglayerManager (eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","from":"eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858","role":"admin"}]
    }
```

```diff
    external contract (eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","role":"admin"},{"permission":"upgrade","from":"eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","role":"admin"},{"permission":"upgrade","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","role":"admin"},{"permission":"upgrade","from":"eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb","role":"admin"}]
    }
```

```diff
    external contract (eth:0x20A53dCb196cD2bcc14Ece01F358f1C849aA51dE) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"Permissioned to post new state roots and global exit roots accompanied by ZK proofs.","role":".trustedAggregatorAC"}]
    }
```

```diff
    external contract (eth:0x242daE44F5d8fb54B198D03a94dA45B5a4413e21) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"add new routes from proof selector to verifier / pessimisticVkey for pessimistic proofs.","role":".addPpRouteAC","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"add or update default aggchain verification keys (aggchainVkey) for any given selectors.","role":".aggchainDefaultVKeyAC"},{"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"change the aggchainSigners and threshold (a multisig used for permissioned state transitions).","role":".alMultisigAC"},{"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"freeze routes from proof selector to verifier / pessimisticVkey for pessimistic proofs.","role":".freezePpRouteAC"},{"permission":"interact","from":"eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","description":"upgrade the implementation of wrapped tokens deployed by the bridge.","role":".proxiedTokensManager","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"deploy new projects that use predefined rollup types (implementations) and connect them or other Agglayer chains to the PolygonRollupManager.","role":".createRollupAC"},{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"manage all access control roles, add new rollup types (which are implementation contracts that can then be upgraded to by connected projects), update any connected projects to new rollup types, migrate to pessimistic proofs and rollback batches, connect existing rollups to the PolygonRollupManager.","role":".defaultAdminAC","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"manage parameters like fees for all connected projects, set the trusted aggregator, stop the emergency state, update projects and obsolete rollup types.","role":".tweakParametersAC"},{"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"description":"propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay.","role":".timelockAdminAC","condition":"(no delay if in emergency state)","via":[{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"description":"propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay.","role":".timelockAdminAC","condition":"(no delay if in emergency state)"},{"permission":"upgrade","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","role":"admin","via":[{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"upgrade","from":"eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","role":"admin","via":[{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"upgrade","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","role":"admin","via":[{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]},{"permission":"upgrade","from":"eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb","role":"admin","via":[{"address":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A"},{"address":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"condition":"(no delay if in emergency state)"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"role":".timelockAdminAC","condition":"(no delay if in emergency state)"}]
    }
```

```diff
    external contract (eth:0x37c58Dfa7BF0A165C5AAEdDf3e2EdB475ac6Dcb6) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"activate the emergency state in the PolygonRollupManager and in the shared bridge immediately, effectively pausing all projects connected to them and making system contracts instantly upgradable.","role":".emergencyCouncilAdminAC"}]
    }
```

```diff
    external contract (eth:0xC74eFc7fdb3BeC9c6930E91FFDF761b160dF79dB) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"deploy new projects that use predefined rollup types (implementations) and connect them or other Agglayer chains to the PolygonRollupManager.","role":".createRollupAC"}]
    }
```

```diff
    external contract (eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A","role":".owner"},{"permission":"act","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"role":".timelockAdminAC","condition":"(no delay if in emergency state)"},{"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"add new routes from proof selector to verifier / pessimisticVkey for pessimistic proofs.","role":".addPpRouteAC"},{"permission":"interact","from":"eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","description":"upgrade the implementation of wrapped tokens deployed by the bridge.","role":".proxiedTokensManager"},{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"manage all access control roles, add new rollup types (which are implementation contracts that can then be upgraded to by connected projects), update any connected projects to new rollup types, migrate to pessimistic proofs and rollback batches, connect existing rollups to the PolygonRollupManager.","role":".defaultAdminAC"},{"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"description":"propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay.","role":".timelockAdminAC","condition":"(no delay if in emergency state)"}]
    }
```

Generated with discovered.json: 0xeefd40b01d5fbbba04695fe46c5c9845d85e2dc7

# Diff at Wed, 29 Jul 2026 09:59:44 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e856505e0900740c5b57461c7b3471e0e0960ebe block: 1762264385
- current timestamp: 1762264385

## Description

Make shared-polygon-cdk use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    contract Verifier (eth:0x0775e11309d75aA6b0967917fB0213C5673eDf81) [polygon-cdk/Verifier] {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      deployerAddress:
+        "eth:0x0F8352cA7C57731382cB7e1b80D2603e31e056F4"
    }
```

```diff
    contract PolygonDataCommittee (eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      sourceHashes.1:
-        "0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"
+        "0x104785224960bd811f19412b23435d0d80fa4eb4d05a7d50a857009b583bafa5"
      deployerAddress:
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract ProxyAdmin (eth:0xada59D145126A746976F0F56477aafFEB3acc8e3) [global/ProxyAdmin] {
    +++ description: None
      deployerAddress:
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract Validium (eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      sourceHashes.1:
-        "0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"
+        "0xc2c916e82f16c757dfd984fa2f02882312e7b4e546567608931fde689d1f0a78"
      deployerAddress:
+        "eth:0x4c1665d6651ecEfa59B9B3041951608468b18891"
    }
```

Generated with discovered.json: 0x589af6e4b0635fc4fffab704003bfb3b331d373e

# Diff at Fri, 12 Jun 2026 10:18:49 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1762264385
- current timestamp: 1762264385

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    EOA  (eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xc4e3f0f8a539b238727629848e02ccd581844d7e

# Diff at Tue, 09 Jun 2026 12:43:34 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1762264385
- current timestamp: 1762264385

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264385 (main branch discovery), not current.

```diff
    EOA  (eth:0x3451F208447c4D81346c10239eF92A1eB98b65C3) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x8d612e9099446825668bf2debaaa5824b183022f

# Diff at Tue, 04 Nov 2025 11:32:51 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1738322195
- current timestamp: 1738322195

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1738322195 (main branch discovery), not current.

```diff
    reference AgglayerBridge (eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe) {
    +++ description: None
      name:
-        "PolygonSharedBridge"
+        "AgglayerBridge"
    }
```

```diff
    reference AgglayerManager (eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2) {
    +++ description: None
      name:
-        "PolygonRollupManager"
+        "AgglayerManager"
    }
```

```diff
    reference AgglayerGER (eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb) {
    +++ description: None
      name:
-        "PolygonGlobalExitRootV2"
+        "AgglayerGER"
    }
```

Generated with discovered.json: 0x950eba8b9ede82d116d5d9c7f78f53da44ed4b2d

# Diff at Wed, 03 Sep 2025 15:52:15 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1738322195
- current timestamp: 1738322195

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1738322195 (main branch discovery), not current.

```diff
+   Status: CREATED
    reference PolygonSharedBridge (eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe)
    +++ description: None
```

```diff
+   Status: CREATED
    reference PolygonRollupManager (eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2)
    +++ description: None
```

```diff
+   Status: CREATED
    reference PolygonGlobalExitRootV2 (eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb)
    +++ description: None
```

Generated with discovered.json: 0x9859ab2f8aaed5437298cf788253b0eaa45e61cc

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x1900bf811105819f8ab2f6d7720c9bf6b2b6bc8e

# Diff at Mon, 14 Jul 2025 12:45:08 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      address:
-        "0x0775e11309d75aA6b0967917fB0213C5673eDf81"
+        "eth:0x0775e11309d75aA6b0967917fB0213C5673eDf81"
      implementationNames.0x0775e11309d75aA6b0967917fB0213C5673eDf81:
-        "FflonkVerifier"
      implementationNames.eth:0x0775e11309d75aA6b0967917fB0213C5673eDf81:
+        "FflonkVerifier"
    }
```

```diff
    EOA  (0x208C0bCD77F921209932081c27C543098838BF9e) {
    +++ description: None
      address:
-        "0x208C0bCD77F921209932081c27C543098838BF9e"
+        "eth:0x208C0bCD77F921209932081c27C543098838BF9e"
    }
```

```diff
    EOA  (0x3451F208447c4D81346c10239eF92A1eB98b65C3) {
    +++ description: None
      address:
-        "0x3451F208447c4D81346c10239eF92A1eB98b65C3"
+        "eth:0x3451F208447c4D81346c10239eF92A1eB98b65C3"
    }
```

```diff
    EOA  (0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40) {
    +++ description: None
      address:
-        "0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
+        "eth:0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
    }
```

```diff
    EOA  (0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527) {
    +++ description: None
      address:
-        "0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527"
+        "eth:0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527"
    }
```

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      address:
-        "0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
+        "eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
      values.$admin:
-        "0xada59D145126A746976F0F56477aafFEB3acc8e3"
+        "eth:0xada59D145126A746976F0F56477aafFEB3acc8e3"
      values.$implementation:
-        "0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"
+        "eth:0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"
      values.$pastUpgrades.0.2.0:
-        "0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"
+        "eth:0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"
      values.members.0.addr:
-        "0x208C0bCD77F921209932081c27C543098838BF9e"
+        "eth:0x208C0bCD77F921209932081c27C543098838BF9e"
      values.members.1.addr:
-        "0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527"
+        "eth:0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527"
      values.owner:
-        "0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
+        "eth:0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
      implementationNames.0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8:
-        "TransparentUpgradeableProxy"
      implementationNames.0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8:
-        "PolygonDataCommittee"
      implementationNames.eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8:
+        "PolygonDataCommittee"
    }
```

```diff
    contract ProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      address:
-        "0xada59D145126A746976F0F56477aafFEB3acc8e3"
+        "eth:0xada59D145126A746976F0F56477aafFEB3acc8e3"
      values.owner:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
      implementationNames.0xada59D145126A746976F0F56477aafFEB3acc8e3:
-        "ProxyAdmin"
      implementationNames.eth:0xada59D145126A746976F0F56477aafFEB3acc8e3:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      address:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      address:
-        "0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
+        "eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
      values.$admin:
-        "0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      values.$implementation:
-        "0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
+        "eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
      values.$pastUpgrades.0.2.0:
-        "0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
+        "eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
      values.admin:
-        "0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
+        "eth:0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
      values.bridgeAddress:
-        "0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
+        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
      values.dataAvailabilityProtocol:
-        "0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
+        "eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
+++ description: If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone.
+++ severity: HIGH
      values.forceBatchAddress:
-        "0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
+        "eth:0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
      values.gasTokenAddress:
-        "0xCdb4A8742ed7D0259b51E3454C46C9D6C48d5e88"
+        "eth:0xCdb4A8742ed7D0259b51E3454C46C9D6C48d5e88"
      values.GLOBAL_EXIT_ROOT_MANAGER_L2:
-        "0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
+        "eth:0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
      values.globalExitRootManager:
-        "0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
+        "eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
      values.pendingAdmin:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.pol:
-        "0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
+        "eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
      values.rollupManager:
-        "0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      values.trustedSequencer:
-        "0x3451F208447c4D81346c10239eF92A1eB98b65C3"
+        "eth:0x3451F208447c4D81346c10239eF92A1eB98b65C3"
      implementationNames.0xC4E903D3Af4c3d2e437492d602adcC9d9b536858:
-        "PolygonTransparentProxy"
      implementationNames.0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C:
-        "PolygonValidiumStorageMigration"
      implementationNames.eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858:
+        "PolygonTransparentProxy"
      implementationNames.eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C:
+        "PolygonValidiumStorageMigration"
    }
```

```diff
+   Status: CREATED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

```diff
+   Status: CREATED
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8)
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858)
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
```

Generated with discovered.json: 0xc1d9fe2a17136cd12163f876005f87931f4b3990

# Diff at Fri, 04 Jul 2025 12:19:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    EOA  (0x3451F208447c4D81346c10239eF92A1eB98b65C3) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
+        "eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
    }
```

```diff
    EOA  (0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
+        "eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
      receivedPermissions.1.from:
-        "ethereum:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
+        "eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
      receivedPermissions.2.from:
-        "ethereum:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
+        "eth:0xC4E903D3Af4c3d2e437492d602adcC9d9b536858"
    }
```

```diff
    contract ProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
+        "eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
    }
```

```diff
    EOA  (0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xada59D145126A746976F0F56477aafFEB3acc8e3"
+        "eth:0xada59D145126A746976F0F56477aafFEB3acc8e3"
      receivedPermissions.0.from:
-        "ethereum:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
+        "eth:0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xada59D145126A746976F0F56477aafFEB3acc8e3"
+        "eth:0xada59D145126A746976F0F56477aafFEB3acc8e3"
    }
```

Generated with discovered.json: 0x38c3071c4ca181d1f20472aafe3174232ba3ca3d

# Diff at Fri, 23 May 2025 09:40:57 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21744154
- current block number: 21744154

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    EOA  (0x3451F208447c4D81346c10239eF92A1eB98b65C3) {
    +++ description: None
      receivedPermissions.0.role:
+        ".trustedSequencer"
    }
```

```diff
    EOA  (0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40) {
    +++ description: None
      receivedPermissions.2.role:
+        ".admin"
      receivedPermissions.1.role:
+        ".forceBatchAddress"
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA  (0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x6c4cfa82b7e4616ec3aa4d6b50c7b55cfdda7ac7

# Diff at Tue, 06 May 2025 10:56:50 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 21744154
- current block number: 21744154

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    EOA  (0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xa8582bd17572955f4f2dcaefa3c44c695e28e7ca

# Diff at Tue, 29 Apr 2025 08:19:03 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21744154
- current block number: 21744154

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      issuedPermissions:
-        [{"permission":"interact","to":"0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40","description":"manage the members of the data availability committee and the threshold for valid commitments.","via":[]},{"permission":"upgrade","to":"0xb8605297399baEb6628C9E8F5D3E52A056492cfe","via":[{"address":"0xada59D145126A746976F0F56477aafFEB3acc8e3"}]}]
    }
```

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions:
-        [{"permission":"interact","to":"0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"interact","to":"0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40","description":"sole address that can force batches.","via":[]},{"permission":"sequence","to":"0x3451F208447c4D81346c10239eF92A1eB98b65C3","via":[]}]
    }
```

Generated with discovered.json: 0x52aaa9f17bfc9b1df8324e3a29dcef4668a1ca37

# Diff at Thu, 24 Apr 2025 10:30:08 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@564f772ef796772c9952d7432df8286347a08d9e block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      values.members.1:
-        ["https://gpt-mainnet-da-2.eu-north-2.gateway.fm/","0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527"]
+        {"url":"https://gpt-mainnet-da-2.eu-north-2.gateway.fm/","addr":"0x7417EDBE8906093Ef3a5eF67D9d422aBe3398527"}
      values.members.0:
-        ["https://gpt-mainnet-da-1.eu-north-2.gateway.fm/","0x208C0bCD77F921209932081c27C543098838BF9e"]
+        {"url":"https://gpt-mainnet-da-1.eu-north-2.gateway.fm/","addr":"0x208C0bCD77F921209932081c27C543098838BF9e"}
    }
```

Generated with discovered.json: 0xd9a61cc06242ff7816742beee45953e8da45cd47

# Diff at Thu, 10 Apr 2025 14:42:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      displayName:
-        "PolygonZkEVM"
    }
```

Generated with discovered.json: 0x83c303b75cfdddc281166d80ac4f2e6ab8682707

# Diff at Wed, 19 Mar 2025 13:04:46 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract undefined (0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x31f6d42659a68cda27669126490f4dd406b5d109

# Diff at Tue, 04 Mar 2025 10:39:13 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      sinceBlock:
+        19505052
    }
```

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      sinceBlock:
+        20125601
    }
```

```diff
    contract ProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      sinceBlock:
+        20125600
    }
```

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      sinceBlock:
+        19960801
    }
```

Generated with discovered.json: 0x98f1ced001a0241dd3f7d57041d34d159a3b18ee

# Diff at Thu, 27 Feb 2025 11:45:44 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21744154
- current block number: 21744154

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      name:
-        "FflonkVerifier"
+        "Verifier"
      displayName:
-        "Verifier"
    }
```

Generated with discovered.json: 0x7819947ddaec0744fb2bdc9116b251053fa37543

# Diff at Wed, 26 Feb 2025 10:32:49 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21744154
- current block number: 21744154

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract FflonkVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x0974f0953d39381a030d46ef8655abde90a7ac3c

# Diff at Tue, 04 Feb 2025 12:31:29 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21744154
- current block number: 21744154

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x45609a98af3614dacd940df0d10bc4a6d0148962

# Diff at Mon, 03 Feb 2025 09:18:01 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a86862ef704cb8a38295607226918095f937c05b block: 21744154
- current block number: 21744154

## Description

discodrive polygoncdk chains!

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744154 (main branch discovery), not current.

```diff
    contract FflonkVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      name:
-        "Verifier"
+        "FflonkVerifier"
      template:
+        "polygon-cdk/Verifier"
      displayName:
+        "Verifier"
      description:
+        "Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager."
    }
```

```diff
    contract PolygonDataCommittee (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      name:
-        "GptProtocolDAC"
+        "PolygonDataCommittee"
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xb8605297399baEb6628C9E8F5D3E52A056492cfe","via":[{"address":"0xada59D145126A746976F0F56477aafFEB3acc8e3"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
+        "0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40"
      issuedPermissions.0.via.0:
-        {"address":"0xada59D145126A746976F0F56477aafFEB3acc8e3"}
      issuedPermissions.0.description:
+        "manage the members of the data availability committee and the threshold for valid commitments."
      template:
+        "polygon-cdk/PolygonDataCommittee"
      description:
+        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1)."
    }
```

```diff
    contract ProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      name:
-        "DACProxyAdmin"
+        "ProxyAdmin"
      displayName:
-        "ProxyAdmin"
    }
```

```diff
    contract Validium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches.
      name:
-        "GptProtocolValidium"
+        "Validium"
      template:
+        "polygon-cdk/PolygonZkEVM"
      displayName:
+        "PolygonZkEVM"
      description:
+        "The main system contract defining the gpt-mainnet Layer 2 logic. Entry point for sequencing batches."
      issuedPermissions:
+        [{"permission":"configure","to":"0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"configure","to":"0x5B8C9f36c8F84E49EC89Ae2881D920Ceb36D7F40","description":"sole address that can force batches.","via":[]},{"permission":"sequence","to":"0x3451F208447c4D81346c10239eF92A1eB98b65C3","via":[]}]
      fieldMeta:
+        {"forceBatchAddress":{"severity":"HIGH","description":"If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone."}}
    }
```

Generated with discovered.json: 0x88c43e6dad7121eee5424175b01f0a26d848b77a

# Diff at Mon, 20 Jan 2025 11:09:33 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628462
- current block number: 21628462

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628462 (main branch discovery), not current.

```diff
    contract GptProtocolDAC (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract DACProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
      directlyReceivedPermissions.0.from:
+        "0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"
    }
```

Generated with discovered.json: 0x995d8baa2ff158e4a0ea6f11adef584786f95b3c

# Diff at Wed, 15 Jan 2025 07:42:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 20676773
- current block number: 21628462

## Description

Config related: displayName.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20676773 (main branch discovery), not current.

```diff
    contract DACProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xc95e2ee9b64a05feae5e290a7c42226c54d55ae2

# Diff at Mon, 21 Oct 2024 11:06:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20676773
- current block number: 20676773

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20676773 (main branch discovery), not current.

```diff
    contract GptProtocolDAC (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"]
      values.$pastUpgrades.0.1:
-        ["0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"]
+        "0x0a7c7231ed11b5452e24014b44c25286a58b4048cb401623b23a77ff1ee67fe7"
    }
```

```diff
    contract GptProtocolValidium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
      values.$pastUpgrades.0.1:
-        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
+        "0x3dc530423d40c84109b6c3c014ee3182ae576375dc5888187e4a33380930d54a"
    }
```

Generated with discovered.json: 0xd5475b6e2ea44681e3418c1c98714c3b59dee9c5

# Diff at Mon, 14 Oct 2024 10:51:22 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20676773
- current block number: 20676773

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20676773 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: None
      sourceHashes:
+        ["0x0bc67d276b40b2ba13903d94fd6c25ae4d3d5162bc942763c418afdc11bc9b32"]
    }
```

```diff
    contract GptProtocolDAC (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xada59D145126A746976F0F56477aafFEB3acc8e3"
+        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
      issuedPermissions.0.via.0:
+        {"address":"0xada59D145126A746976F0F56477aafFEB3acc8e3","delay":0}
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"]
    }
```

```diff
    contract DACProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"}]
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8"}]
    }
```

```diff
    contract GptProtocolValidium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: None
      sourceHashes:
+        ["0xa25e4c87882527d75fa2198c374939dd0c3b3fd509be89ee51c9b206bc62bdc4","0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"]
    }
```

Generated with discovered.json: 0xb39d956055fabaea2143d896b9e483af6c66d214

# Diff at Tue, 01 Oct 2024 10:51:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20676773
- current block number: 20676773

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20676773 (main branch discovery), not current.

```diff
    contract GptProtocolDAC (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-06-19T11:51:11.000Z",["0xA36aFB6b79A3d164a3d12C141c916BECc6e012D8"]]]
    }
```

```diff
    contract GptProtocolValidium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-05-27T11:06:11.000Z",["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]]]
    }
```

Generated with discovered.json: 0x6f161e5e223889737465ce1e4b0eb818906ad14f

# Diff at Wed, 04 Sep 2024 10:59:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 20676773

## Description

Initial discovery: type 4 polygonCDK Validium with shared verifier and main contract implementation. Custom gas token (GPT), no TVL tracking yet due to shared bridge.

## Initial discovery

```diff
+   Status: CREATED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GptProtocolDAC (0x75E26A2996DEAbA20386B6f3c1C957eFadb3f6E8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DACProxyAdmin (0xada59D145126A746976F0F56477aafFEB3acc8e3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract GptProtocolValidium (0xC4E903D3Af4c3d2e437492d602adcC9d9b536858)
    +++ description: None
```

