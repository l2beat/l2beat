Generated with discovered.json: 0xef416761ad7bc92ba31e34afc4bf36993b0a6c37

# Diff at Wed, 16 Dec 2026 11:45:21 GMT:

- id: 6354b93c
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1790850865
- current timestamp: 1790850865

## Description

Model Timelock normal delay and emergency instant execution as separate paths

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790850865 (main branch discovery), not current.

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

Generated with discovered.json: 0x9a4754205682533b718af81ae8e777fd3bb8b3ec

# Diff at Mon, 14 Dec 2026 17:53:18 GMT:

- id: 1ee31c73
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1790850865
- current timestamp: 1790850865

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790850865 (main branch discovery), not current.

```diff
    contract AggchainECDSAMultisig (eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) [polygon-cdk/AggchainECDSAMultisig] {
    +++ description: System contract defining the silicon-zk Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6","eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"]
    }
```

Generated with discovered.json: 0xc7473b40198ab975182b97527ce0db918bf6a881

# Diff at Thu, 01 Oct 2026 12:51:16 GMT:

- id: e53e6063
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1762264428
- current timestamp: 1790850865

## Description

Silicon (rollupID 10) migrated from Validium to AggchainECDSAMultisig: https://disco.l2beat.com/diff/eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F/eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21. State transitions are no longer proven, only pessimistic (bridge accounting) proofs plus a 1/1 aggchainSigner (the former trusted sequencer). The DAC and its ProxyAdmin are dropped, no data is posted onchain.

## Watched changes

```diff
-   Status: DELETED
    contract PolygonDataCommittee (eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) [polygon-cdk/PolygonDataCommittee]
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
```

```diff
-   Status: DELETED
    contract ProxyAdmin (eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) [global/ProxyAdmin]
    +++ description: None
```

```diff
    contract AggchainECDSAMultisig (eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) [polygon-cdk/AggchainECDSAMultisig] {
    +++ description: System contract defining the silicon-zk Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      name:
-        "PolygonZkEVM"
+        "AggchainECDSAMultisig"
      template:
-        "polygon-cdk/PolygonZkEVM"
+        "polygon-cdk/AggchainECDSAMultisig"
      sourceHashes.1:
-        "0x5684ac32eb941b26475b5792fd1549caa9c2a7b9da3c5163c16ca5cd4eb4b4a5"
+        "0xa58b59f574674919f2c3fb755a6e3e369c0d5f734d8fcca6fe2664629ad8b25e"
      description:
-        "The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches."
+        "System contract defining the silicon-zk Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s)."
      values.$implementation:
-        "eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
+        "eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21"
      values.$pastUpgrades.2:
+        ["2026-09-23T08:30:47.000Z","0xa5a1c5e3c627e972e6c3656017e900007567f9e8b7ecbd9cebd15d317c3c173d",["eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21"]]
      values.$upgradeCount:
-        2
+        3
      values.calculatePolPerForceBatch:
-        0
      values.dataAvailabilityProtocol:
-        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
      values.GLOBAL_EXIT_ROOT_MANAGER_L2:
-        "eth:0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
      values.INITIALIZE_TX_BRIDGE_LIST_LEN_LEN:
-        249
      values.INITIALIZE_TX_BRIDGE_PARAMS:
-        "0x80808401c9c38094"
      values.INITIALIZE_TX_BRIDGE_PARAMS_AFTER_BRIDGE_ADDRESS:
-        "0x80b9"
      values.INITIALIZE_TX_BRIDGE_PARAMS_AFTER_BRIDGE_ADDRESS_EMPTY_METADATA:
-        "0x80b8"
      values.INITIALIZE_TX_CONSTANT_BYTES:
-        32
      values.INITIALIZE_TX_CONSTANT_BYTES_EMPTY_METADATA:
-        31
      values.INITIALIZE_TX_DATA_LEN_EMPTY_METADATA:
-        228
      values.INITIALIZE_TX_EFFECTIVE_PERCENTAGE:
-        "0xff"
      values.isSequenceWithDataAvailabilityAllowed:
-        false
      values.SIGNATURE_INITIALIZE_TX_R:
-        "0x00000000000000000000000000000000000000000000000000000005ca1ab1e0"
      values.SIGNATURE_INITIALIZE_TX_S:
-        "0x000000000000000000000000000000000000000000000000000000005ca1ab1e"
      values.SIGNATURE_INITIALIZE_TX_V:
-        27
      values.TIMESTAMP_RANGE:
-        36
      values._legacypendingVKeyManager:
+        "eth:0x0000000000000000000000000000000000000000"
      values._legacyvKeyManager:
+        "eth:0x0000000000000000000000000000000000000000"
      values.AGGCHAIN_ECDSA_MULTISIG_VERSION:
+        "v1.0.0"
+++ description: 0: ECDSA sig verification, 1: limited to vkeys in AggchainGateway with 1 as second byte
+++ severity: HIGH
      values.AGGCHAIN_TYPE:
+        "0x0000"
      values.aggchainManager:
+        "eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      values.aggchainMetadataManager:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.aggchainMultisigHash:
+        "0xdeb4738af69bba13c53cafd89af8aa09f7068cbb6ad1a36f6105a7a6378a03d7"
      values.aggchainSigners:
+        ["eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D"]
      values.aggLayerGateway:
+        "eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3"
+++ description: Read by the pessimistic program. 0 - legacy single ECDSA signature, 1 - aggchain hash consisting of the multisig hash (aggchainSigners and threshold), plus an optional aggchain proof vkey and params. This contract sets the vkey and params to zero, so the pessimistic program only verifies the aggchainSigners' ECDSA signatures (multisig-only).
+++ severity: HIGH
      values.CONSENSUS_TYPE:
+        1
      values.getAggchainMultisigHash:
+        "0xdeb4738af69bba13c53cafd89af8aa09f7068cbb6ad1a36f6105a7a6378a03d7"
      values.getAggchainSignerInfos:
+        [{"addr":"eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D","url":"https://rpc.silicon.network"}]
      values.getAggchainSigners:
+        ["eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D"]
      values.getAggchainSignersCount:
+        1
      values.getThreshold:
+        1
      values.MAX_AGGCHAIN_SIGNERS:
+        255
      values.pendingAggchainManager:
+        "eth:0x0000000000000000000000000000000000000000"
      values.threshold:
+        1
+++ severity: HIGH
      values.useDefaultSigners:
+        false
+++ severity: HIGH
      values.useDefaultVkeys:
+        false
      values.version:
+        "v1.0.0"
      fieldMeta.CONSENSUS_TYPE:
+        {"severity":"HIGH","description":"Read by the pessimistic program. 0 - legacy single ECDSA signature, 1 - aggchain hash consisting of the multisig hash (aggchainSigners and threshold), plus an optional aggchain proof vkey and params. This contract sets the vkey and params to zero, so the pessimistic program only verifies the aggchainSigners' ECDSA signatures (multisig-only)."}
      fieldMeta.aggchainMultisigHash:
+        {"severity":"HIGH"}
      fieldMeta.useDefaultSigners:
+        {"severity":"HIGH"}
      fieldMeta.useDefaultVkeys:
+        {"severity":"HIGH"}
      fieldMeta.AGGCHAIN_TYPE:
+        {"severity":"HIGH","description":"0: ECDSA sig verification, 1: limited to vkeys in AggchainGateway with 1 as second byte"}
      implementationNames.eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
-        "PolygonValidiumEtrog"
      implementationNames.eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21:
+        "AggchainECDSAMultisig"
    }
```

```diff
    EOA (eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D) {
    +++ description: None
      receivedPermissions.0.role:
-        ".trustedSequencer"
+        ".aggchainSigners"
      receivedPermissions.0.description:
-        "Allowed to commit transactions from the current layer to the host chain."
+        "sign state transitions (replaces state validation for this aggchain)."
    }
```

```diff
    EOA (eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A","description":"manage the members of the data availability committee and the threshold for valid commitments.","role":".owner"}
      receivedPermissions.1.role:
-        ".admin"
+        ".aggchainManager"
      receivedPermissions.1.description:
-        "set core system parameters like the trusted sequencer and manage forced transactions/batches."
+        "replace the aggchainSigners and the signature threshold (which sign the state transitions of this aggchain), switch to the default signers of the AgglayerGateway, upgrade the aggchain to a newer rollup type of the same aggchain type registered in the AgglayerManager, set the aggchain metadata manager and transfer the aggchainManager role."
      receivedPermissions.2.description:
+        "set the trusted sequencer address."
      receivedPermissions.2.via:
-        [{"address":"eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"}]
      receivedPermissions.2.role:
-        "admin"
+        ".admin"
      receivedPermissions.2.from:
-        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
      receivedPermissions.2.permission:
-        "upgrade"
+        "interact"
      directlyReceivedPermissions:
-        [{"permission":"act","from":"eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1","role":".owner"}]
      eoaWithUpgradePermissions:
-        true
    }
```

```diff
+   Status: CREATED
    external contract AgglayerGateway (eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3)
    +++ description: None
```

## Source code changes

```diff
.../AggchainECDSAMultisig.sol}                     | 7179 +++++++++++---------
 .../PolygonTransparentProxy.p.sol                  |    0
 .../PolygonDataCommittee.sol => /dev/null          | 1344 ----
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  831 ---
 .../.flat@1762264428/ProxyAdmin.sol => /dev/null   |  213 -
 5 files changed, 4155 insertions(+), 5412 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    contract PolygonZkEVM (eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      name:
-        "Validium"
+        "PolygonZkEVM"
    }
```

```diff
-   Status: DELETED
    contract Verifier (eth:0x9B9671dB83CfcB4508bF361942488C5cA2b1286D) [polygon-cdk/Verifier]
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

Generated with discovered.json: 0x26a899b2d53bb3cd05df8562c8e5d12531c5c619

# Diff at Wed, 23 Sep 2026 05:49:43 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1762264428
- current timestamp: 1762264428

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x8d4342ba604b13c43f84aeae519d9f3357a034d9

# Diff at Sun, 20 Sep 2026 18:19:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb454ea5283bcf30e392f86e07ac240d516636b4 block: 1762264428
- current timestamp: 1762264428

## Description

ossification re-review: record field severities on critical contracts in shared templates

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x2cde7a83107a85d781ae04677ecce9e18c6f01ac

# Diff at Fri, 18 Sep 2026 09:34:52 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d903624f4bbcd7c3db85ae1858dfd3303fa28c5c block: 1762264428
- current timestamp: 1762264428

## Description

scroll: critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xb8b2c651890a0dc140a1ea4759e9b01646f5ad8c

# Diff at Mon, 07 Sep 2026 08:38:00 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1762264428
- current timestamp: 1762264428

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    external contract AgglayerManager (eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB","role":"admin"}]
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

Generated with discovered.json: 0xfd4f74b39fa902a3cf78183aa45dd1f901be2627

# Diff at Fri, 12 Jun 2026 10:19:03 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1762264428
- current timestamp: 1762264428

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    EOA  (eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xf134221addbf891dcf6dd02193a16b88c532f37e

# Diff at Tue, 09 Jun 2026 12:43:39 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1762264428
- current timestamp: 1762264428

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    EOA  (eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

Generated with discovered.json: 0x521531382d78933c319cecfdeefc3a65e6f5be5f

# Diff at Fri, 08 May 2026 07:52:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1762264428
- current timestamp: 1762264428

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) [polygon-cdk/PolygonDataCommittee] {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      sourceHashes.1:
-        "0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"
+        "0x104785224960bd811f19412b23435d0d80fa4eb4d05a7d50a857009b583bafa5"
    }
```

```diff
    contract Validium (eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) [polygon-cdk/PolygonZkEVM] {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      sourceHashes.1:
-        "0x78d1eb2b96633fb1f594ef672a3791fa85a077fe0cf415ef79d93bc9a2aebd9c"
+        "0x5684ac32eb941b26475b5792fd1549caa9c2a7b9da3c5163c16ca5cd4eb4b4a5"
    }
```

Generated with discovered.json: 0x240c4e3ea8df9473e03380feaea97a924c8dcc59

# Diff at Tue, 05 May 2026 10:23:07 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1762264428
- current timestamp: 1762264428

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1762264428 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      deployerAddress:
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract ProxyAdmin (eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      deployerAddress:
+        "eth:0xb8605297399baEb6628C9E8F5D3E52A056492cfe"
    }
```

```diff
    contract Validium (eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      deployerAddress:
+        "eth:0x4c1665d6651ecEfa59B9B3041951608468b18891"
    }
```

```diff
    contract Verifier (eth:0x9B9671dB83CfcB4508bF361942488C5cA2b1286D) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      deployerAddress:
+        "eth:0x082cCe3072A26a3871D3e5D40afB425fF5038Cf6"
    }
```

Generated with discovered.json: 0xce1cc2c179ccd2f3fb08afacac2908b89561b324

# Diff at Tue, 04 Nov 2025 11:34:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1753192487
- current timestamp: 1753192487

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753192487 (main branch discovery), not current.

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

Generated with discovered.json: 0x8e7c03cf630733d1ba849a112988bdfc9522a3e6

# Diff at Wed, 03 Sep 2025 15:52:11 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1753192487
- current timestamp: 1753192487

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753192487 (main branch discovery), not current.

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

Generated with discovered.json: 0xead948665d91022a7ceea7a46b33f4de2b200792

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x90c4f1bc7d2d46d6de29cba29d0655a4e27fc3af

# Diff at Tue, 22 Jul 2025 13:54:56 GMT:

- chain: ethereum
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@713d113ee2954529e09a88c55545a95e9ba43ca7 block: 22397534
- current block number: 22975146

## Description

Updated Fflonk verifier in the initial addresses to the correct one.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22397534 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

```diff
+   Status: CREATED
    contract Verifier (0x9B9671dB83CfcB4508bF361942488C5cA2b1286D)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

Generated with discovered.json: 0x1f730a21e9de2bef611b5ab993bdfaad573dcdb6

# Diff at Mon, 14 Jul 2025 12:46:17 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22397534
- current block number: 22397534

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22397534 (main branch discovery), not current.

```diff
    EOA  (0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0) {
    +++ description: None
      address:
-        "0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0"
+        "eth:0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0"
    }
```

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
    EOA  (0x113958b2E9FFDECC74EEDb206A12b5f1168164fb) {
    +++ description: None
      address:
-        "0x113958b2E9FFDECC74EEDb206A12b5f1168164fb"
+        "eth:0x113958b2E9FFDECC74EEDb206A12b5f1168164fb"
    }
```

```diff
    EOA  (0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71) {
    +++ description: None
      address:
-        "0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71"
+        "eth:0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71"
    }
```

```diff
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      address:
-        "0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
      values.$admin:
-        "0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
+        "eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
      values.$implementation:
-        "0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"
+        "eth:0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"
      values.$pastUpgrades.0.2.0:
-        "0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"
+        "eth:0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"
      values.members.0.addr:
-        "0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0"
+        "eth:0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0"
      values.members.1.addr:
-        "0x113958b2E9FFDECC74EEDb206A12b5f1168164fb"
+        "eth:0x113958b2E9FFDECC74EEDb206A12b5f1168164fb"
      values.members.2.addr:
-        "0x88eb99475d70cCdB891171344c7Ee90688Fa134c"
+        "eth:0x88eb99475d70cCdB891171344c7Ee90688Fa134c"
      values.owner:
-        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
+        "eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      implementationNames.0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A:
-        "TransparentUpgradeableProxy"
      implementationNames.0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608:
-        "PolygonDataCommittee"
      implementationNames.eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608:
+        "PolygonDataCommittee"
    }
```

```diff
    contract ProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      address:
-        "0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
+        "eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
      values.owner:
-        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
+        "eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      implementationNames.0x3F74698A4ADb075c0501DF739745ACA55Ae543a1:
-        "ProxyAdmin"
      implementationNames.eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1:
+        "ProxyAdmin"
    }
```

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      address:
-        "0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
+        "eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
      values.$admin:
-        "0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      values.$implementation:
-        "0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
+        "eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
      values.$pastUpgrades.0.2.0:
-        "0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
+        "eth:0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
      values.$pastUpgrades.1.2.0:
-        "0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
+        "eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
      values.admin:
-        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
+        "eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      values.bridgeAddress:
-        "0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
+        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
      values.dataAvailabilityProtocol:
-        "0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+++ description: If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone.
+++ severity: HIGH
      values.forceBatchAddress:
-        "0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71"
+        "eth:0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71"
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
-        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
+        "eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      values.pol:
-        "0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
+        "eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
      values.rollupManager:
-        "0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      values.trustedSequencer:
-        "0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D"
+        "eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D"
      implementationNames.0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB:
-        "PolygonTransparentProxy"
      implementationNames.0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
-        "PolygonValidiumEtrog"
      implementationNames.eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB:
+        "PolygonTransparentProxy"
      implementationNames.eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
+        "PolygonValidiumEtrog"
    }
```

```diff
    EOA  (0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D) {
    +++ description: None
      address:
-        "0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D"
+        "eth:0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D"
    }
```

```diff
    EOA  (0x88eb99475d70cCdB891171344c7Ee90688Fa134c) {
    +++ description: None
      address:
-        "0x88eb99475d70cCdB891171344c7Ee90688Fa134c"
+        "eth:0x88eb99475d70cCdB891171344c7Ee90688Fa134c"
    }
```

```diff
    EOA  (0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7) {
    +++ description: None
      address:
-        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
+        "eth:0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
    }
```

```diff
+   Status: CREATED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

```diff
+   Status: CREATED
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A)
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB)
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
```

Generated with discovered.json: 0x0ab04b19723a821ca217804e3cee6a9ecc171f07

# Diff at Fri, 04 Jul 2025 12:19:20 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22397534
- current block number: 22397534

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22397534 (main branch discovery), not current.

```diff
    EOA  (0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
+        "eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
    }
```

```diff
    contract ProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
    }
```

```diff
    EOA  (0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
+        "eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
    }
```

```diff
    EOA  (0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
      receivedPermissions.1.from:
-        "ethereum:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
+        "eth:0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
      receivedPermissions.2.via.0.address:
-        "ethereum:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
+        "eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
      receivedPermissions.2.from:
-        "ethereum:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "eth:0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
+        "eth:0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
    }
```

Generated with discovered.json: 0x5d96cdc5893a07864467c1eca1ee212deddcf5c6

# Diff at Fri, 23 May 2025 09:41:04 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22397534
- current block number: 22397534

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22397534 (main branch discovery), not current.

```diff
    EOA  (0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71) {
    +++ description: None
      receivedPermissions.0.role:
+        ".forceBatchAddress"
    }
```

```diff
    contract ProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA  (0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D) {
    +++ description: None
      receivedPermissions.0.role:
+        ".trustedSequencer"
    }
```

```diff
    EOA  (0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7) {
    +++ description: None
      receivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.2.from:
-        "0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
+        "0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
      receivedPermissions.2.description:
-        "set core system parameters like the trusted sequencer and manage forced transactions/batches."
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.2.via:
+        [{"address":"0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"}]
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
+        "0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB"
      receivedPermissions.1.via:
-        [{"address":"0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"}]
      receivedPermissions.1.description:
+        "set core system parameters like the trusted sequencer and manage forced transactions/batches."
      receivedPermissions.1.role:
+        ".admin"
      receivedPermissions.0.role:
+        ".owner"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0xe87bfae82c39b8f88dc8284ab4147645803b19fd

# Diff at Tue, 06 May 2025 10:56:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 22397534
- current block number: 22397534

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22397534 (main branch discovery), not current.

```diff
    EOA  (0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x4af048fa907bfda5ed2a1ff350ddd97ce6a75e18

# Diff at Fri, 02 May 2025 17:24:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 21766766
- current block number: 22397534

## Description

Upgrade to known source: validium type 7 (latest validium). Updated sequencer url.

## Watched changes

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      sourceHashes.1:
-        "0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"
+        "0x78d1eb2b96633fb1f594ef672a3791fa85a077fe0cf415ef79d93bc9a2aebd9c"
      values.$implementation:
-        "0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
+        "0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
      values.$pastUpgrades.1:
+        ["2025-04-29T13:09:35.000Z","0xdadc987a1a0f2da5a24bcf9c6958c3e4bbe015686cfd2f954ba4f3ee4884dc07",["0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"]]
      values.$upgradeCount:
-        1
+        2
      values.trustedSequencerURL:
-        "http://sequencer.silicon.network:8123"
+        "https://rpc.silicon.network"
      derivedName:
-        "PolygonValidiumStorageMigration"
+        "PolygonValidiumEtrog"
    }
```

## Source code changes

```diff
.../Validium/PolygonValidiumEtrog.sol}             | 203 +++++++++++----------
 1 file changed, 111 insertions(+), 92 deletions(-)
```

Generated with discovered.json: 0xca8c220898a117ef7f8a6b327dce62eb51d1692d

# Diff at Tue, 29 Apr 2025 08:19:12 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21766766
- current block number: 21766766

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      issuedPermissions:
-        [{"permission":"interact","to":"0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7","description":"manage the members of the data availability committee and the threshold for valid commitments.","via":[]},{"permission":"upgrade","to":"0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7","via":[{"address":"0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"}]}]
    }
```

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions:
-        [{"permission":"interact","to":"0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71","description":"sole address that can force batches.","via":[]},{"permission":"interact","to":"0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"sequence","to":"0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D","via":[]}]
    }
```

Generated with discovered.json: 0xdb469a019ccf8d75ae2e8d365966cfbf6e62db12

# Diff at Thu, 24 Apr 2025 10:30:55 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@564f772ef796772c9952d7432df8286347a08d9e block: 21766766
- current block number: 21766766

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      values.members.2:
-        ["http://da2.silicon.network:8444","0x88eb99475d70cCdB891171344c7Ee90688Fa134c"]
+        {"url":"http://da2.silicon.network:8444","addr":"0x88eb99475d70cCdB891171344c7Ee90688Fa134c"}
      values.members.1:
-        ["http://silicon-mainnet-da-3.nodeinfra.com:8444","0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0"]
+        {"url":"http://da1.silicon.network:8444","addr":"0x113958b2E9FFDECC74EEDb206A12b5f1168164fb"}
      values.members.0:
-        ["http://da1.silicon.network:8444","0x113958b2E9FFDECC74EEDb206A12b5f1168164fb"]
+        {"url":"http://silicon-mainnet-da-3.nodeinfra.com:8444","addr":"0x07389Ba04a3D39c04BAf605bF9d254B5EB0bC3e0"}
    }
```

Generated with discovered.json: 0x7fda88dffb4e775f0674b352ac22b1e389237ead

# Diff at Thu, 10 Apr 2025 14:43:13 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 21766766
- current block number: 21766766

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      displayName:
-        "PolygonZkEVM"
    }
```

Generated with discovered.json: 0x78f496a41665f5cc37b25b0e205db5d89d9a2808

# Diff at Wed, 19 Mar 2025 13:05:32 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21766766
- current block number: 21766766

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract undefined (0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0xd158840f8a00cf7fc8645f902ff0817bb6c3df02

# Diff at Tue, 04 Mar 2025 10:39:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21766766
- current block number: 21766766

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      sinceBlock:
+        19505052
    }
```

```diff
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      sinceBlock:
+        20578326
    }
```

```diff
    contract ProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      sinceBlock:
+        20578325
    }
```

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      sinceBlock:
+        20572039
    }
```

Generated with discovered.json: 0xea4d92847d2f00d6c0c6998eb72d734abeb5c465

# Diff at Thu, 27 Feb 2025 11:46:39 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21766766
- current block number: 21766766

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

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

Generated with discovered.json: 0x5c33254f40d986a8d5629bc381a8c90af4839978

# Diff at Wed, 26 Feb 2025 10:33:08 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21766766
- current block number: 21766766

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract FflonkVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x11a50e9af306320f73f9c72d27a78d56847353d6

# Diff at Tue, 04 Feb 2025 12:32:36 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21766766
- current block number: 21766766

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21766766 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0xbd2cc4f95d141fd4e51c89301c7ab06a492e7f5b

# Diff at Mon, 03 Feb 2025 09:09:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a86862ef704cb8a38295607226918095f937c05b block: 21744175
- current block number: 21744175

## Description

discodrive polygoncdk chains!

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21744175 (main branch discovery), not current.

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
    contract PolygonDataCommittee (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2).
      name:
-        "SiliconDAC"
+        "PolygonDataCommittee"
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7","via":[{"address":"0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.via.0:
-        {"address":"0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"}
      issuedPermissions.0.description:
+        "manage the members of the data availability committee and the threshold for valid commitments."
      template:
+        "polygon-cdk/PolygonDataCommittee"
      description:
+        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 3/2)."
    }
```

```diff
    contract ProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      name:
-        "DACProxyAdmin"
+        "ProxyAdmin"
      displayName:
-        "ProxyAdmin"
    }
```

```diff
    contract Validium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches.
      name:
-        "SiliconValidium"
+        "Validium"
      template:
+        "polygon-cdk/PolygonZkEVM"
      displayName:
+        "PolygonZkEVM"
      description:
+        "The main system contract defining the silicon-zk Layer 2 logic. Entry point for sequencing batches."
      issuedPermissions:
+        [{"permission":"configure","to":"0x121EA966b6AA6A361CD4c0b01cb39C6dc65e1b71","description":"sole address that can force batches.","via":[]},{"permission":"configure","to":"0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"sequence","to":"0x47ed9538faA1522be7abD8a8BCAEc8d9C04Ed60D","via":[]}]
      fieldMeta:
+        {"forceBatchAddress":{"severity":"HIGH","description":"If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone."}}
    }
```

Generated with discovered.json: 0xb14ae424f86bb39f0dba3f094679923b8974709c

# Diff at Mon, 20 Jan 2025 11:10:06 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21628488
- current block number: 21628488

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21628488 (main branch discovery), not current.

```diff
    contract SiliconDAC (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
    }
```

```diff
    contract DACProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
      directlyReceivedPermissions.0.from:
+        "0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"
    }
```

Generated with discovered.json: 0x6423bc1c15bb92d059efe23e320a4cec0f2c1dd7

# Diff at Wed, 15 Jan 2025 07:48:05 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 20783770
- current block number: 21628488

## Description

Config related: displayName.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20783770 (main branch discovery), not current.

```diff
    contract DACProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x2b8632604e7d35a2da4a5e94f58b96b40b5c5c51

# Diff at Mon, 21 Oct 2024 11:10:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20783770
- current block number: 20783770

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20783770 (main branch discovery), not current.

```diff
    contract SiliconDAC (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"]
      values.$pastUpgrades.0.1:
-        ["0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"]
+        "0xee62b099c28e601917f60c0abff8441d48a2e7aee41711ff89a9ae0cc2fc647c"
    }
```

```diff
    contract SiliconValidium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
      values.$pastUpgrades.0.1:
-        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
+        "0xc47c5c6b0ea1740437487c101b78895a761501a35bfa97a77d79e803151ccf41"
    }
```

Generated with discovered.json: 0xb1b4c87ab571797807e79aed98859f9e281950c7

# Diff at Mon, 14 Oct 2024 10:55:51 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20783770
- current block number: 20783770

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20783770 (main branch discovery), not current.

```diff
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: None
      sourceHashes:
+        ["0x0bc67d276b40b2ba13903d94fd6c25ae4d3d5162bc942763c418afdc11bc9b32"]
    }
```

```diff
    contract SiliconDAC (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x3F74698A4ADb075c0501DF739745ACA55Ae543a1"
+        "0xef5D7af5dbBeE845860E75cE8f8e8fE7F6e8dBF7"
      issuedPermissions.0.via.0:
+        {"address":"0x3F74698A4ADb075c0501DF739745ACA55Ae543a1","delay":0}
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"]
    }
```

```diff
    contract DACProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"}]
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A"}]
    }
```

```diff
    contract SiliconValidium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: None
      sourceHashes:
+        ["0xa25e4c87882527d75fa2198c374939dd0c3b3fd509be89ee51c9b206bc62bdc4","0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"]
    }
```

Generated with discovered.json: 0x354389dbc886521e157175c6f68986d5d3ec26d4

# Diff at Tue, 01 Oct 2024 10:55:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20783770
- current block number: 20783770

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20783770 (main branch discovery), not current.

```diff
    contract SiliconDAC (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-08-21T16:55:59.000Z",["0xa2F7e6Dfd6f43976ee1E2e8A122984ECa8e38608"]]]
    }
```

```diff
    contract SiliconValidium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-08-20T19:52:11.000Z",["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]]]
    }
```

Generated with discovered.json: 0x9487c18c1d17b81e0e06559883359d3be5b8dd21

# Diff at Thu, 19 Sep 2024 09:33:54 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current block number: 20783770

## Description

Initial discovery of a standard type 4 PolygonCDK validium. LocalAdmin / Chain Owner is an EOA.

## Initial discovery

```diff
+   Status: CREATED
    contract Verifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SiliconDAC (0x24e09Ef4F69B6058E047EE5E709B345F3cA47F3A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DACProxyAdmin (0x3F74698A4ADb075c0501DF739745ACA55Ae543a1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SiliconValidium (0x419dcD0f72ebAFd3524b65a97ac96699C7fBebdB)
    +++ description: None
```

