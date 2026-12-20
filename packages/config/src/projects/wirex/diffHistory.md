Generated with discovered.json: 0xcc1c294e4b813cab8031f26f84e885b6de3535d2

# Diff at Wed, 16 Dec 2026 11:45:22 GMT:

- id: 17a914f3
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1787645820
- current timestamp: 1787645820

## Description

Model Timelock normal delay and emergency instant execution as separate paths

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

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

Generated with discovered.json: 0x45da5b31bf0a126a653fe63c3198d260a7a70875

# Diff at Mon, 14 Dec 2026 17:53:25 GMT:

- id: 963f204c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1787645820
- current timestamp: 1787645820

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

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
    contract ProxyAdmin (eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PolygonDataCommittee (eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 1/2).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6","eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb","eth:0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"]
    }
```

Generated with discovered.json: 0xd51603851452ffe6ccbc7497ce240e882ca90304

# Diff at Mon, 07 Dec 2026 08:28:53 GMT:

- id: 60ffe52d
- author: Mateusz Radomski (<33978857+mateuszradomski@users.noreply.github.com>)
- comparing to: main@202da68465dc6088680cddae791b03cebbe74dcf block: 1787645820
- current timestamp: 1787645820

## Description

Config: the data availability committee threshold is printed as required signatures out of members. The two numbers were reversed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 1/2).
      description:
-        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1)."
+        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 1/2)."
    }
```

Generated with discovered.json: 0x34de5d3f153c9dab81ae2ade9f4a9bd9e240bde6

# Diff at Fri, 16 Oct 2026 05:36:54 GMT:

- id: a6ea0a69
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1787645820
- current timestamp: 1787645820

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xe26d8f9c2e0e52ace3bdc1611932cd6880bdd800

# Diff at Wed, 23 Sep 2026 05:50:14 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1787645820
- current timestamp: 1787645820

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xdb55f323de2926dad85b060529160a788774e47d

# Diff at Sun, 20 Sep 2026 18:21:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb454ea5283bcf30e392f86e07ac240d516636b4 block: 1787645820
- current timestamp: 1787645820

## Description

ossification re-review: record field severities on critical contracts in shared templates

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9077e46c29c4149856c167e2b93ca4b3042ed7f6

# Diff at Fri, 18 Sep 2026 09:34:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d903624f4bbcd7c3db85ae1858dfd3303fa28c5c block: 1787645820
- current timestamp: 1787645820

## Description

scroll: critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x8e24931fdd4a8b8355c07fb749c940e88eca80fd

# Diff at Mon, 07 Sep 2026 08:38:03 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1787645820
- current timestamp: 1787645820

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1787645820 (main branch discovery), not current.

```diff
    external contract AgglayerManager (eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9","role":"admin"}]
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

Generated with discovered.json: 0x5fbef36b98efcfa4ae49525b609427e0b434939f

# Diff at Tue, 25 Aug 2026 08:18:10 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@19c383d3b8961aa173298f261cae4a76da50a99d block: 1768370794
- current timestamp: 1787645820

## Description

Centralised sequencer change.

## Watched changes

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      values.trustedSequencer:
-        "eth:0xdF1384abe257F41569cC20bc9d7C4f022d2a4826"
+        "eth:0x3Be66949eAD195BdCF18DbefAF4606e20468D4d6"
    }
```

Generated with discovered.json: 0xbab8105f4216a1020a39d79ae3da6060ccfc78bc

# Diff at Fri, 12 Jun 2026 10:19:07 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1768370794
- current timestamp: 1768370794

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768370794 (main branch discovery), not current.

```diff
    EOA  (eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xe919806aa3381c6082d9d265938ee8bb6cb72c9d

# Diff at Tue, 09 Jun 2026 12:43:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1768370794
- current timestamp: 1768370794

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768370794 (main branch discovery), not current.

```diff
    EOA  (eth:0xdF1384abe257F41569cC20bc9d7C4f022d2a4826) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0xf0d7fb70ef8677595b65fa7b5347e29164f46a3c

# Diff at Fri, 08 May 2026 07:52:39 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1768370794
- current timestamp: 1768370794

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768370794 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      sourceHashes.1:
-        "0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"
+        "0x104785224960bd811f19412b23435d0d80fa4eb4d05a7d50a857009b583bafa5"
    }
```

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      sourceHashes.1:
-        "0x78d1eb2b96633fb1f594ef672a3791fa85a077fe0cf415ef79d93bc9a2aebd9c"
+        "0x5684ac32eb941b26475b5792fd1549caa9c2a7b9da3c5163c16ca5cd4eb4b4a5"
    }
```

Generated with discovered.json: 0xc99f73a2c6050dc10fab1b25152d2c98ceb880bc

# Diff at Tue, 05 May 2026 10:23:22 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1768370794
- current timestamp: 1768370794

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768370794 (main branch discovery), not current.

```diff
    contract Verifier (eth:0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      deployerAddress:
+        "eth:0x0F8352cA7C57731382cB7e1b80D2603e31e056F4"
    }
```

```diff
    contract ProxyAdmin (eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      deployerAddress:
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract PolygonDataCommittee (eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      deployerAddress:
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      deployerAddress:
+        "eth:0xEad77b01ea770839F7f576Cd1516Ff6A298d9dB2"
    }
```

Generated with discovered.json: 0x2e11c1665fdeae2873b843a6590d8b55b692e155

# Diff at Wed, 14 Jan 2026 06:07:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@109a5d8ec861590e65983ea0257074c65c29ed21 block: 1762264409
- current timestamp: 1768370794

## Description

Trusted Sequencer change.

## Watched changes

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      values.trustedSequencer:
-        "eth:0xc303511902D613b6Cd4635Ccf5E40066B4bde1B1"
+        "eth:0xdF1384abe257F41569cC20bc9d7C4f022d2a4826"
    }
```

Generated with discovered.json: 0x3c26dedee6e53ae7886a87e3da18661459cf545c

# Diff at Tue, 04 Nov 2025 13:54:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f12d06bbf120eab9f5356a235918d4d6b2484290 block: 1758532079
- current timestamp: 1762264409

## Description

Config: Agglayer rename.

## Watched changes

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      values.trustedSequencer:
-        "eth:0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
+        "eth:0xc303511902D613b6Cd4635Ccf5E40066B4bde1B1"
    }
```

Generated with discovered.json: 0x748334b27db294d6d4151c0c300daeac05bca04e

# Diff at Tue, 04 Nov 2025 11:34:51 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1758532079
- current timestamp: 1758532079

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758532079 (main branch discovery), not current.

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

Generated with discovered.json: 0x6a4c10d9d4b8060956f4e8f84a9f6a1ea80df613

# Diff at Mon, 22 Sep 2025 09:09:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3aa102df1ae0b60ff981cfe12b1d0c919b4c2704 block: 1754397932
- current timestamp: 1758532079

## Description

upgrade to validium contracts standard type 7, forkID 12 (pay chain was the last chain to upgrade out of all cdk chains).

## Watched changes

```diff
    contract Validium (eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      sourceHashes.1:
-        "0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"
+        "0x78d1eb2b96633fb1f594ef672a3791fa85a077fe0cf415ef79d93bc9a2aebd9c"
      values.$implementation:
-        "eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
+        "eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
      values.$pastUpgrades.1:
+        ["2025-09-22T07:25:47.000Z","0x23960a8fc591368d7d73c22322e32c5c287f44cc412fd5ccd03916238f12400b",["eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C:
-        "PolygonValidiumStorageMigration"
      implementationNames.eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
+        "PolygonValidiumEtrog"
    }
```

## Source code changes

```diff
.../Validium/PolygonValidiumEtrog.sol}             | 203 +++++++++++----------
 1 file changed, 111 insertions(+), 92 deletions(-)
```

Generated with discovered.json: 0x4c0a9e242ebd8cd323472db035effcf182f1f5bb

# Diff at Wed, 03 Sep 2025 15:52:05 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1754397932
- current timestamp: 1754397932

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1754397932 (main branch discovery), not current.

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

Generated with discovered.json: 0xd2dbba8a90682fdfab36cc1a98ef84ad74703307

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x1f0b1e84c6dcf9f709d84118b399ccd6aa154a9a

# Diff at Mon, 14 Jul 2025 12:46:41 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22187530
- current block number: 22187530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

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
    EOA  (0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164) {
    +++ description: None
      address:
-        "0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
+        "eth:0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
    }
```

```diff
    contract ProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      address:
-        "0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
+        "eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
      values.owner:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
      implementationNames.0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78:
-        "ProxyAdmin"
      implementationNames.eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986) {
    +++ description: None
      address:
-        "0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"
+        "eth:0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"
    }
```

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      address:
-        "0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
+        "eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
      values.$admin:
-        "0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
+        "eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
      values.$implementation:
-        "0xAce9269EaC3419937093154dea0AD44C36Df6963"
+        "eth:0xAce9269EaC3419937093154dea0AD44C36Df6963"
      values.$pastUpgrades.0.2.0:
-        "0xAce9269EaC3419937093154dea0AD44C36Df6963"
+        "eth:0xAce9269EaC3419937093154dea0AD44C36Df6963"
      values.members.0.addr:
-        "0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"
+        "eth:0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"
      values.members.1.addr:
-        "0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"
+        "eth:0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"
      values.owner:
-        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
+        "eth:0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      implementationNames.0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5:
-        "TransparentUpgradeableProxy"
      implementationNames.0xAce9269EaC3419937093154dea0AD44C36Df6963:
-        "PolygonDataCommittee"
      implementationNames.eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xAce9269EaC3419937093154dea0AD44C36Df6963:
+        "PolygonDataCommittee"
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      address:
-        "0x78253E2E6120164bd826668A4C96Db20f78A94c9"
+        "eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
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
-        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
+        "eth:0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      values.bridgeAddress:
-        "0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
+        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
      values.dataAvailabilityProtocol:
-        "0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
+        "eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
+++ description: If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone.
+++ severity: HIGH
      values.forceBatchAddress:
-        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
+        "eth:0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
      values.gasTokenAddress:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.GLOBAL_EXIT_ROOT_MANAGER_L2:
-        "0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
+        "eth:0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
      values.globalExitRootManager:
-        "0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
+        "eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
      values.pendingAdmin:
-        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
+        "eth:0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      values.pol:
-        "0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
+        "eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
      values.rollupManager:
-        "0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      values.trustedSequencer:
-        "0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
+        "eth:0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
      implementationNames.0x78253E2E6120164bd826668A4C96Db20f78A94c9:
-        "PolygonTransparentProxy"
      implementationNames.0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C:
-        "PolygonValidiumStorageMigration"
      implementationNames.eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9:
+        "PolygonTransparentProxy"
      implementationNames.eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C:
+        "PolygonValidiumStorageMigration"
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
    EOA  (0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD) {
    +++ description: None
      address:
-        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
+        "eth:0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
    }
```

```diff
    EOA  (0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A) {
    +++ description: None
      address:
-        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
+        "eth:0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
    }
```

```diff
    EOA  (0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0) {
    +++ description: None
      address:
-        "0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"
+        "eth:0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"
    }
```

```diff
+   Status: CREATED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5)
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
```

```diff
+   Status: CREATED
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9)
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
```

Generated with discovered.json: 0xbb9bda1197c0054137d64f025e159cc3d8b7edb1

# Diff at Fri, 04 Jul 2025 12:19:27 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22187530
- current block number: 22187530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

```diff
    EOA  (0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
+        "eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
    }
```

```diff
    contract ProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
+        "eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
    }
```

```diff
    EOA  (0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
+        "eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
      receivedPermissions.0.from:
-        "ethereum:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
+        "eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
+        "eth:0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
    }
```

```diff
    EOA  (0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
+        "eth:0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
      receivedPermissions.1.from:
-        "ethereum:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
+        "eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
    }
```

```diff
    EOA  (0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
+        "eth:0x78253E2E6120164bd826668A4C96Db20f78A94c9"
    }
```

Generated with discovered.json: 0x5515be5c0000a126351e18d1aa5b923669011bf8

# Diff at Fri, 23 May 2025 09:41:07 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22187530
- current block number: 22187530

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

```diff
    EOA  (0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164) {
    +++ description: None
      receivedPermissions.0.role:
+        ".trustedSequencer"
    }
```

```diff
    contract ProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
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

```diff
    EOA  (0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD) {
    +++ description: None
      receivedPermissions.1.role:
+        ".admin"
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    EOA  (0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A) {
    +++ description: None
      receivedPermissions.0.role:
+        ".forceBatchAddress"
    }
```

Generated with discovered.json: 0xddbf4237ea0a8dc90036b7be225301e1641f9002

# Diff at Tue, 06 May 2025 10:56:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 22187530
- current block number: 22187530

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

```diff
    EOA  (0xb8605297399baEb6628C9E8F5D3E52A056492cfe) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xb6b6783d2aef88fe58cf5747ed12c192e33b5bc4

# Diff at Tue, 29 Apr 2025 08:19:15 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22187530
- current block number: 22187530

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      issuedPermissions:
-        [{"permission":"interact","to":"0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD","description":"manage the members of the data availability committee and the threshold for valid commitments.","via":[]},{"permission":"upgrade","to":"0xb8605297399baEb6628C9E8F5D3E52A056492cfe","via":[{"address":"0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"}]}]
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions:
-        [{"permission":"interact","to":"0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"interact","to":"0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A","description":"sole address that can force batches.","via":[]},{"permission":"sequence","to":"0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164","via":[]}]
    }
```

Generated with discovered.json: 0x159ac2c3000d7e845d3924a0212c44b5bee16fa8

# Diff at Thu, 24 Apr 2025 10:31:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@564f772ef796772c9952d7432df8286347a08d9e block: 22187530
- current block number: 22187530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      values.members.1:
-        ["https://dac2.wirexpaychain.zeeve.online","0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"]
+        {"url":"https://dac2.wirexpaychain.zeeve.online","addr":"0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"}
      values.members.0:
-        ["https://dac.wirexpaychain.zeeve.online","0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"]
+        {"url":"https://dac.wirexpaychain.zeeve.online","addr":"0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"}
    }
```

Generated with discovered.json: 0x3357802216bc5d73e12eb1c83d68dd743d5d81aa

# Diff at Thu, 10 Apr 2025 14:43:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22187530
- current block number: 22187530

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22187530 (main branch discovery), not current.

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      displayName:
-        "PolygonZkEVM"
    }
```

Generated with discovered.json: 0x9f2750eac76ead5098bb7f90b40546469fc0a7c7

# Diff at Thu, 03 Apr 2025 09:36:05 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ad19dfb413ff34348157f743c194a146b6447e05 block: 21766767
- current block number: 22187530

## Description

DAC and rpc changes (project is archived).

## Watched changes

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      issuedPermissions.0.to:
-        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
+        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      values.committeeHash:
-        "0xe6f885fcfef296a71bcc466caa039d3a8e72b1c43f5b110d5045776b5680750b"
+        "0xe27c1d4c1b3048b06294d26a28223926b5bdc4efe8e725b8c59e95a92c88b397"
      values.members.1.1:
-        "https://pay-chain-da-1.eu-central-6.gateway.fm/"
+        "0xee754f8Da8e2D8F0F97f6EBe1554390c0266d4d0"
      values.members.1.0:
-        "0xCEb82CC6e0C2541a19E4b6E2DBF237fF2d8E96f8"
+        "https://dac2.wirexpaychain.zeeve.online"
      values.members.0.1:
-        "https://pay-chain-da-2.eu-central-6.gateway.fm/"
+        "0x57d836bD4834bc2DB8C3F9Eb769cEbC0d93E6986"
      values.members.0.0:
-        "0xBf5B50887F0B2b3160A3a097EBA4edEd8A9dDed1"
+        "https://dac.wirexpaychain.zeeve.online"
      values.owner:
-        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
+        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions.2.to:
-        "0x49a191471F248f7c86cA29477e6E969970BaEAdA"
+        "0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
      issuedPermissions.1.to:
-        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
+        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      values.admin:
-        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
+        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      values.pendingAdmin:
-        "0x0000000000000000000000000000000000000000"
+        "0xe218f50Aa347687E449B8FCcAc81B6Fbe27C7aDD"
      values.trustedSequencer:
-        "0x49a191471F248f7c86cA29477e6E969970BaEAdA"
+        "0x0AE999d2d668f12f2b46C4Fd3e13A32D478A9164"
      values.trustedSequencerURL:
-        "https://pay-chain-sequencer.eu-central-6.gateway.fm/"
+        "https://rpc.wirexpaychain.com"
    }
```

```diff
    contract undefined (0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A) {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"interact","from":"0x78253E2E6120164bd826668A4C96Db20f78A94c9","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches."}
      receivedPermissions.1:
-        {"permission":"interact","from":"0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5","description":"manage the members of the data availability committee and the threshold for valid commitments."}
    }
```

Generated with discovered.json: 0x6e575cd99e9acb959b88c556424e9b27de2deb31

# Diff at Wed, 19 Mar 2025 13:05:53 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21766767
- current block number: 21766767

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766767 (main branch discovery), not current.

```diff
    contract undefined (0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x2940267a95e4620401ba378407c2c70898d7f0e9

# Diff at Tue, 04 Mar 2025 10:40:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21766767
- current block number: 21766767

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766767 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      sinceBlock:
+        19505052
    }
```

```diff
    contract ProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      sinceBlock:
+        20270515
    }
```

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      sinceBlock:
+        20270516
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      sinceBlock:
+        20232613
    }
```

Generated with discovered.json: 0x37490b7438d38c5274263a2ceb43d97803f7d6ba

# Diff at Thu, 27 Feb 2025 11:47:06 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21766767
- current block number: 21766767

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766767 (main branch discovery), not current.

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

Generated with discovered.json: 0x85f0ba3baae963c17c0ecd202de2d7b36cc8fc33

# Diff at Wed, 26 Feb 2025 10:33:15 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21766767
- current block number: 21766767

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766767 (main branch discovery), not current.

```diff
    contract FflonkVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x8998cc447ebe71b90e2965bfb4c9f86e6ee4af83

# Diff at Tue, 04 Feb 2025 12:33:23 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21766767
- current block number: 21766767

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766767 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xd7f87508fd92685be6282803ba7c198e613b7502

# Diff at Mon, 03 Feb 2025 09:09:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a86862ef704cb8a38295607226918095f937c05b block: 21744311
- current block number: 21744311

## Description

discodrive polygoncdk chains!

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744311 (main branch discovery), not current.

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
    contract ProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      name:
-        "DACProxyAdmin"
+        "ProxyAdmin"
      displayName:
-        "ProxyAdmin"
    }
```

```diff
    contract PolygonDataCommittee (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1).
      name:
-        "WirexPayChainDAC"
+        "PolygonDataCommittee"
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xb8605297399baEb6628C9E8F5D3E52A056492cfe","via":[{"address":"0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
+        "0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A"
      issuedPermissions.0.via.0:
-        {"address":"0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"}
      issuedPermissions.0.description:
+        "manage the members of the data availability committee and the threshold for valid commitments."
      template:
+        "polygon-cdk/PolygonDataCommittee"
      description:
+        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/1)."
    }
```

```diff
    contract Validium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches.
      name:
-        "WirexPayChainValidium"
+        "Validium"
      template:
+        "polygon-cdk/PolygonZkEVM"
      displayName:
+        "PolygonZkEVM"
      description:
+        "The main system contract defining the pay-chain Layer 2 logic. Entry point for sequencing batches."
      issuedPermissions:
+        [{"permission":"configure","to":"0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"configure","to":"0xecEA75e2854FD52b0aE5C51C88f5eA8e2eC4bf9A","description":"sole address that can force batches.","via":[]},{"permission":"sequence","to":"0x49a191471F248f7c86cA29477e6E969970BaEAdA","via":[]}]
      fieldMeta:
+        {"forceBatchAddress":{"severity":"HIGH","description":"If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone."}}
    }
```

Generated with discovered.json: 0xb1c46d9bf0ddb845aa2e66e34c6d27da840081fa

# Diff at Mon, 20 Jan 2025 11:10:20 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628493
- current block number: 21628493

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628493 (main branch discovery), not current.

```diff
    contract DACProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
      directlyReceivedPermissions.0.from:
+        "0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"
    }
```

```diff
    contract WirexPayChainDAC (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

Generated with discovered.json: 0xda273b56a8732f100bfe957628930f248386445c

# Diff at Wed, 15 Jan 2025 07:48:58 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 20677136
- current block number: 21628493

## Description

Config related: displayName.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20677136 (main branch discovery), not current.

```diff
    contract DACProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x3748c865fbc30f1a153a66160d6761d3ab9c5596

# Diff at Mon, 21 Oct 2024 11:11:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20677136
- current block number: 20677136

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20677136 (main branch discovery), not current.

```diff
    contract WirexPayChainDAC (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xAce9269EaC3419937093154dea0AD44C36Df6963"]
      values.$pastUpgrades.0.1:
-        ["0xAce9269EaC3419937093154dea0AD44C36Df6963"]
+        "0xf72b5eafd4612b45278a8d49041d0736c6c4a6de6069160dec9a086e08027762"
    }
```

```diff
    contract WirexPayChainValidium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
      values.$pastUpgrades.0.1:
-        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
+        "0xb727fee71f71c51e9d5fe335b8c6382b80f576364002f5986149004578a16af9"
    }
```

Generated with discovered.json: 0xa95a7e97b3b97875a1638147c61c6d243f153a4a

# Diff at Mon, 14 Oct 2024 10:57:48 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20677136
- current block number: 20677136

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20677136 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: None
      sourceHashes:
+        ["0x0bc67d276b40b2ba13903d94fd6c25ae4d3d5162bc942763c418afdc11bc9b32"]
    }
```

```diff
    contract DACProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"}]
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5"}]
    }
```

```diff
    contract WirexPayChainDAC (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78"
+        "0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
      issuedPermissions.0.via.0:
+        {"address":"0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78","delay":0}
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"]
    }
```

```diff
    contract WirexPayChainValidium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: None
      sourceHashes:
+        ["0xa25e4c87882527d75fa2198c374939dd0c3b3fd509be89ee51c9b206bc62bdc4","0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"]
    }
```

Generated with discovered.json: 0x39961efda43844f0cba42161f343746d162f8572

# Diff at Tue, 01 Oct 2024 11:11:45 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20677136
- current block number: 20677136

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20677136 (main branch discovery), not current.

```diff
    contract WirexPayChainDAC (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-07-09T17:46:23.000Z",["0xAce9269EaC3419937093154dea0AD44C36Df6963"]]]
    }
```

```diff
    contract WirexPayChainValidium (0x78253E2E6120164bd826668A4C96Db20f78A94c9) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-07-04T10:40:23.000Z",["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]]]
    }
```

Generated with discovered.json: 0x6dbe8280005c0dd93f94d92e6c37c6e4ec7c7721

# Diff at Wed, 04 Sep 2024 12:11:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 20677136

## Description

Initial discovery: Type 4 polygonCDK Validium with shared verifier and main contract implementation. No TVL tracking yet due to shared bridge.

## Initial discovery

```diff
+   Status: CREATED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DACProxyAdmin (0x2B966b9824c11f274aa39f2f72cF25C4b47c3A78)
    +++ description: None
```

```diff
+   Status: CREATED
    contract WirexPayChainDAC (0x755e9A5B4BAEFc78Bb82BA7E6d2386CCB2F238a5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract WirexPayChainValidium (0x78253E2E6120164bd826668A4C96Db20f78A94c9)
    +++ description: None
```

