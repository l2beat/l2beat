Generated with discovered.json: 0x0ef5c51e50fffbde0576ae9abd65666cd6be86bf

# Diff at Wed, 16 Dec 2026 11:45:23 GMT:

- id: f76f226f
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1789554702
- current timestamp: 1789554702

## Description

Model Timelock normal delay and emergency instant execution as separate paths

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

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

Generated with discovered.json: 0xe415c9f9b636e0f92184196020411d95402743d6

# Diff at Mon, 14 Dec 2026 17:53:27 GMT:

- id: 52663e29
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1789554702
- current timestamp: 1789554702

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AggchainECDSAMultisig (eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) [polygon-cdk/AggchainECDSAMultisig] {
    +++ description: System contract defining the X Layer Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6","eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"]
    }
```

```diff
    contract MIPS (eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      values.$bytecodeAddresses:
+        ["eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"]
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x62e1Aaeba9A8AA4654980653dB4B21FC82C61c15) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111"]
    }
```

```diff
    contract SuperchainConfig (eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4) [opstack/SuperchainConfigNoGuard] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system. Since the OptimismPortal is not used for state root management in this setup, the guardian role and pausing may be inconsequential.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ERC721Bridge_neutered (eth:0x85d37236f063C687d056b3604CBEe4B60d124858) [opstack/L1ERC721Bridge_neutered] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000014"]
    }
```

```diff
    contract OPSuccinctFaultDisputeGame (eth:0x8841FA06099FEdfE7DB6962926C6A281e9E1e607) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame] {
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
      values.$bytecodeAddresses:
+        ["eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d","eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B","eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B","eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675"]
    }
```

```diff
    contract AccessManager (eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      values.$bytecodeAddresses:
+        ["eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675"]
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1StandardBridge_neutered (eth:0xAecF995ABf9E7eDE7ae0CE65E60622C9eD84823a) [opstack/L1StandardBridge_neutered] {
    +++ description: This OP stack bridge contract has been modified to disallow ETH and ERC-20 bridging.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000010"]
    }
```

```diff
    contract Xlayer Multisig (eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091) [opstack/Transactor] {
    +++ description: A minimal contract that lets its owner send arbitrary calls and delegatecalls.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract AddressManager (eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0xE8b516B3Bf9A6593696462953d98991202f890Ee) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xEeDa796a23bc98726e47934ca9B54fDDa5a608e8) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      values.$bytecodeAddresses:
+        ["eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d","eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6","eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4","eth:0x736E68Af2CbF2aB0E46E4310fE5Ae568b3642FF6","eth:0xE43944421681170648E10007f73816e04F74394F"]
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.$bytecodeAddresses:
+        ["eth:0x4200000000000000000000000000000000000007"]
    }
```

```diff
    contract TimelockController (eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1h.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xbdfeb2449f2088aceae21956ac2cc648b9ba3b92

# Diff at Mon, 07 Dec 2026 10:12:20 GMT:

- id: 65dfb2ca
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1789554702
- current timestamp: 1789554702

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Xlayer Multisig (eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xfa4f6f9145f7a9051402eaa70e71c24cdbb7e620

# Diff at Fri, 16 Oct 2026 09:37:51 GMT:

- id: 4fe8f1c0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1789554702
- current timestamp: 1789554702

## Description

Ossification review: ASR opsuccinct pointers without severity, template severities (role holders MEDIUM).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.RespectedGameString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP).
+++ severity: HIGH
      values.enabledFeatures:
+        ["0x435553544f4d5f4741535f544f4b454e00000000000000000000000000000000"]
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.enabledFeatures:
+        {"severity":"HIGH","description":"Feature flags enabled with setFeature, as bytes32-encoded names (ETH_LOCKBOX, CUSTOM_GAS_TOKEN, INTEROP)."}
      fieldMeta.isCustomGasToken:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract AddressManager (eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ProxyAdmin (eth:0xE8b516B3Bf9A6593696462953d98991202f890Ee) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract TimelockController (eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6) [global/TimelockController] {
    +++ description: A timelock with access control. The current minimum delay is 1h.
      fieldMeta.Executor.severity:
+        "MEDIUM"
      fieldMeta.defaultAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.accessControl:
+        {"severity":"MEDIUM"}
      fieldMeta.Proposer:
+        {"severity":"MEDIUM"}
      fieldMeta.Canceller:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0xbc928c2a124ec060947669e00a7c3f314ba7ccaf

# Diff at Sun, 04 Oct 2026 05:55:37 GMT:

- id: 0a3fd9ed
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1789554702
- current timestamp: 1789554702

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.retirementTimestamp.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract AccessManager (eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.challengers.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.proposers.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x95b5683fb6a110c4f137dc221b7291f57f1b83b7

# Diff at Fri, 02 Oct 2026 08:08:47 GMT:

- id: 741e8e51
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@f6e34290bf6b81eca442b61515c2bb91f5fe65e8 block: 1789554702
- current timestamp: 1789554702

## Description

Config-only rerun on the same block number. The OP Stack templates now label the Upgrade 20 super dispute game types, 9 and 5, in the respected game type mapping. No onchain state changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      usedTypes.0.arg.9:
+        "SuperFaultDisputeGame"
      usedTypes.0.arg.5:
+        "SuperPermissionedDisputeGame"
    }
```

Generated with discovered.json: 0x879f683cfe4e97b3476385e13066ef9cc8c25b2d

# Diff at Thu, 01 Oct 2026 12:51:55 GMT:

- id: 9b0ec090
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1789554702
- current timestamp: 1789554702

## Description

Discovery rerun on the same block number with only config-related changes: the aggchainManager permission was added to the AggchainECDSAMultisig template and its CONSENSUS_TYPE field description was clarified.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789554702 (main branch discovery), not current.

```diff
    EOA (eth:0xa90B4C8B8807569980F6cC958c8905383136B5eA) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507","description":"replace the aggchainSigners and the signature threshold (which sign the state transitions of this aggchain), switch to the default signers of the AgglayerGateway, upgrade the aggchain to a newer rollup type of the same aggchain type registered in the AgglayerManager, set the aggchain metadata manager and transfer the aggchainManager role.","role":".aggchainManager"}
    }
```

```diff
    contract AggchainECDSAMultisig (eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) [polygon-cdk/AggchainECDSAMultisig] {
    +++ description: System contract defining the X Layer Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      fieldMeta.CONSENSUS_TYPE.description:
-        "0 - ECDSA sig verification, 1 - aggchainVkey verification (read by the pessimistic program)"
+        "Read by the pessimistic program. 0 - legacy single ECDSA signature, 1 - aggchain hash consisting of the multisig hash (aggchainSigners and threshold), plus an optional aggchain proof vkey and params. This contract sets the vkey and params to zero, so the pessimistic program only verifies the aggchainSigners' ECDSA signatures (multisig-only)."
    }
```

Generated with discovered.json: 0x99969f6c26a9f1d41754c4428bb0dd52ad77a875

# Diff at Wed, 30 Sep 2026 07:45:43 GMT:

- id: 51a48b89
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@97882e49075dda3a0b6c2f78b8e10cde49a7b97a block: 1782911432
- current timestamp: 1789554702

## Description

New `TimelockController` (OpenZeppelin v5.7.0, 1h delay): Xlayer Multisig is proposer and canceller, anyone can execute.

`DisputeGameFactory` owner changed from `OwnerContract` to the `TimelockController`, and its proxy admin moved to a new `ProxyAdmin` owned by the `TimelockController`. All other proxies stay under the old `ProxyAdmin`.

## Watched changes

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.7:
-        {"permission":"upgrade","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","role":"admin"}
    }
```

```diff
    EOA (eth:0x6eE7BDa7AF04F61ccf93aB4b8DB2289aBe76C6aA) {
    +++ description: None
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","description":"set the dispute game implementation and initial bond for any game type.","role":".owner","via":[{"address":"eth:0xe58C365Da30c746204022e61482bBE828cAA9091"}]}
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.$admin:
-        "eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"
+        "eth:0xE8b516B3Bf9A6593696462953d98991202f890Ee"
+++ severity: HIGH
      values.owner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6"
      values.proxyAdmin:
-        "eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"
+        "eth:0xE8b516B3Bf9A6593696462953d98991202f890Ee"
      values.proxyAdminOwner:
-        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
+        "eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6"
    }
```

```diff
    contract Xlayer Multisig (eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","description":"set the dispute game implementation and initial bond for any game type.","role":".owner","via":[{"address":"eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6","delay":3600}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6","description":"cancel queued transactions.","role":".Canceller"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6","description":"manage all access control roles.","role":".defaultAdminAC","via":[{"address":"eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6","delay":3600}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6","description":"propose transactions.","role":".Proposer"}
      receivedPermissions.7.via.0.address:
-        "eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"
+        "eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6"
      receivedPermissions.7.via.0.delay:
+        3600
      receivedPermissions.7.via.0:
+        {"address":"eth:0xE8b516B3Bf9A6593696462953d98991202f890Ee"}
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6","delay":3600,"role":".Proposer"}
    }
```

```diff
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091) [opstack/Transactor] {
    +++ description: A minimal contract that lets its owner send arbitrary calls and delegatecalls.
      directlyReceivedPermissions.1:
-        {"permission":"interact","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xE8b516B3Bf9A6593696462953d98991202f890Ee) [global/ProxyAdmin]
    +++ description: None
```

```diff
+   Status: CREATED
    contract TimelockController (eth:0xFa3A5834D9990B94045C7b3229547FF101D552d6) [global/TimelockController]
    +++ description: A timelock with access control. The current minimum delay is 1h.
```

## Source code changes

```diff
...:0xE8b516B3Bf9A6593696462953d98991202f890Ee.sol |  427 +++++++
 .../projects/xlayer/.flat/TimelockController.sol   | 1264 ++++++++++++++++++++
 2 files changed, 1691 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    EOA (eth:0x6eE7BDa7AF04F61ccf93aB4b8DB2289aBe76C6aA) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","description":"set the dispute game implementation and initial bond for any game type.","role":".owner","via":[{"address":"eth:0xe58C365Da30c746204022e61482bBE828cAA9091"}]}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4","role":"admin","via":[{"address":"eth:0xC6901aBf8D39079d6b028dA550BB643f10840552"},{"address":"eth:0xe58C365Da30c746204022e61482bBE828cAA9091"}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xe58C365Da30c746204022e61482bBE828cAA9091","role":".owner"}]
    }
```

```diff
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091) [opstack/Transactor] {
    +++ description: A minimal contract that lets its owner send arbitrary calls and delegatecalls.
      receivedPermissions:
-        [{"permission":"upgrade","from":"eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4","role":"admin","via":[{"address":"eth:0xC6901aBf8D39079d6b028dA550BB643f10840552"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","description":"set the dispute game implementation and initial bond for any game type.","role":".owner"}
      template:
+        "opstack/Transactor"
      description:
+        "A minimal contract that lets its owner send arbitrary calls and delegatecalls."
    }
```

Generated with discovered.json: 0x57f86e0e20ba4f4b1dbfbb35e9ecdd5dea2fc667

# Diff at Fri, 25 Sep 2026 12:13:37 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c54798b83fbfc4919dbd395e330e0bc4be5f7f26 block: 1782911432
- current timestamp: 1782911432

## Description

Replace naive config merge with explicit assignment

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      usedTypes.0.arg.8:
-        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0xc3ec7dd59991d30e15f978a7b80813e7d93f6232

# Diff at Wed, 23 Sep 2026 05:50:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1782911432
- current timestamp: 1782911432

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds_fmt.severity:
-        "HIGH"
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta:
-        {"$admin":{"severity":"HIGH"},"delay":{"severity":"HIGH"},"config":{"severity":"HIGH"},"systemConfig":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) [opstack/SystemConfig] {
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
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
-        {"severity":"HIGH"}
      fieldMeta.systemConfig:
-        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
-        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
-        {"severity":"HIGH"}
      fieldMeta.respectedGameType:
-        {"severity":"HIGH"}
    }
```

```diff
    contract AccessManager (eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.DISPUTE_GAME_FACTORY:
-        {"severity":"HIGH"}
      fieldMeta.isProposalPermissionlessMode:
-        {"severity":"HIGH"}
      fieldMeta.FALLBACK_TIMEOUT:
-        {"severity":"HIGH"}
      fieldMeta.FALLBACK_TIMEOUT_fmt.severity:
-        "HIGH"
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.permissionedGameArgs:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract AddressManager (eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      fieldMeta:
-        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x7aad529f0c6c58267989768c1437ccb74a85facc

# Diff at Sun, 20 Sep 2026 18:22:48 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb454ea5283bcf30e392f86e07ac240d516636b4 block: 1782911432
- current timestamp: 1782911432

## Description

ossification re-review: record field severities on critical contracts in shared templates

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      fieldMeta.disputeGameFinalityDelaySeconds_fmt.severity:
+        "HIGH"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.retirementTimestamp:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      fieldMeta.delay:
+        {"severity":"HIGH"}
      fieldMeta.config:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) [opstack/SystemConfig] {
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
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      fieldMeta.anchorStateRegistry:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFactory:
+        {"severity":"HIGH"}
      fieldMeta.systemConfig:
+        {"severity":"HIGH"}
      fieldMeta.superchainConfig:
+        {"severity":"HIGH"}
      fieldMeta.ethLockbox:
+        {"severity":"HIGH"}
      fieldMeta.proofMaturityDelaySeconds:
+        {"severity":"HIGH"}
      fieldMeta.disputeGameFinalityDelaySeconds:
+        {"severity":"HIGH"}
    }
```

```diff
    contract AccessManager (eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B) [succinct/OPSuccinct/AccessManager] {
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
      fieldMeta.FALLBACK_TIMEOUT_fmt.severity:
+        "HIGH"
      fieldMeta.DISPUTE_GAME_FACTORY:
+        {"severity":"HIGH"}
      fieldMeta.isProposalPermissionlessMode:
+        {"severity":"HIGH"}
      fieldMeta.FALLBACK_TIMEOUT:
+        {"severity":"HIGH"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      fieldMeta.permissionedGameArgs:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) [opstack/L1CrossDomainMessenger] {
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

Generated with discovered.json: 0x19f4578090c1d3bd340ba68a39f6d6a74b5c97dd

# Diff at Fri, 18 Sep 2026 10:22:26 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1782911432
- current timestamp: 1782911432

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      critical:
+        true
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      critical:
+        true
    }
```

```diff
    contract MIPS (eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) [opstack/SystemConfig] {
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
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      fieldMeta.paused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.wethFromDGF:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091) [N/A] {
    +++ description: None
      unverified:
-        true
      values.owner:
+        "eth:0x6eE7BDa7AF04F61ccf93aB4b8DB2289aBe76C6aA"
      implementationNames.eth:0xe58C365Da30c746204022e61482bBE828cAA9091:
-        ""
+        "Transactor"
      sourceHashes:
+        ["0x30cc972c943afe1d0ae168d0ff682153ea14360e08c012a3af63352e541fed04"]
    }
```

```diff
    contract AddressManager (eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9) [opstack/AddressManager] {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xEeDa796a23bc98726e47934ca9B54fDDa5a608e8) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      fieldMeta.absolutePrestateDecoded.description:
-        "Prestate tag for known prestates."
+        "Prestate tag for known prestates. On clones-with-immutable-args implementations this reads 0 from the bare impl; the authoritative prestate lives in the DisputeGameFactory gameArgs (HIGH-watched there)."
      critical:
+        true
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      critical:
+        true
      fieldMeta:
+        {"$admin":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xac53ef861ad2799306a527c382b10ff422947a62

# Diff at Mon, 07 Sep 2026 08:38:04 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1782911432
- current timestamp: 1782911432

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    external contract AgglayerManager (eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"upgrade","from":"eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507","role":"admin"}]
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
    external contract (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"},{"permission":"interact","from":"eth:0x3B6041173B80E77f038f3F2C0f9744f04837185e","description":"affect the liveness and safety of the gateway - can transfer ownership, add and freeze verifier routes.","role":".owner"}]
    }
```

```diff
    external contract (eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A","role":".owner"},{"permission":"act","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"role":".timelockAdminAC","condition":"(no delay if in emergency state)"},{"permission":"interact","from":"eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3","description":"add new routes from proof selector to verifier / pessimisticVkey for pessimistic proofs.","role":".addPpRouteAC"},{"permission":"interact","from":"eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe","description":"upgrade the implementation of wrapped tokens deployed by the bridge.","role":".proxiedTokensManager"},{"permission":"interact","from":"eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2","description":"manage all access control roles, add new rollup types (which are implementation contracts that can then be upgraded to by connected projects), update any connected projects to new rollup types, migrate to pessimistic proofs and rollback batches, connect existing rollups to the PolygonRollupManager.","role":".defaultAdminAC"},{"permission":"interact","from":"eth:0xEf1462451C30Ea7aD8555386226059Fe837CA4EF","delay":259200,"description":"propose, cancel and execute transactions in the timelock, manage all access control roles and change the minimum delay.","role":".timelockAdminAC","condition":"(no delay if in emergency state)"}]
    }
```

Generated with discovered.json: 0x5b741724570a6d34871ea3aa7daf0b6db2a4abd1

# Diff at Thu, 30 Jul 2026 11:25:55 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@582e1a34fd1cba95db9957343b373cd84374dd99 block: 1782911432
- current timestamp: 1782911432

## Description

Make shared-sp1 use entrypoints and rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782911432 (main branch discovery), not current.

```diff
    reference SP1VerifierGatewayOlder (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) {
    +++ description: None
      name:
-        "SP1VerifierGateway"
+        "SP1VerifierGatewayOlder"
      type:
-        "Contract"
+        "Reference"
      template:
-        "succinct/SP1VerifierGateway"
      sourceHashes:
-        ["0xf67f0dc1760fe9589909a16bfef47f76d6dfa71427e034d759a3d8da88a42645"]
      proxyType:
-        "immutable"
      description:
-        "This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract."
      deployerAddress:
-        "eth:0xDEd0000E32f8F40414d3ab3a830f735a3553E18e"
      sinceTimestamp:
-        1730486951
      sinceBlock:
-        21094694
      values:
-        {"$immutable":true,"activeVerifiers":[{"selector":"0xa4594c59","verifier":"eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5"},{"selector":"0x0e78f4db","verifier":"eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508"},{"selector":"0x4388a21c","verifier":"eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2"}],"allVerifiers":[{"selector":"0x09069090","verifier":"eth:0xE780809121774D06aD9B0EEeC620fF4B3913Ced1"},{"selector":"0x11b6a09d","verifier":"eth:0xa27A057CAb1a4798c6242F6eE5b2416B7Cd45E5D"},{"selector":"0xa4594c59","verifier":"eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5"},{"selector":"0x0e78f4db","verifier":"eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508"},{"selector":"0x4388a21c","verifier":"eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2"}],"owner":"eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878"}
      fieldMeta:
-        {"activeVerifiers":{"description":"Verifiers that are routed to by their selector and not frozen."},"allVerifiers":{"description":"All verifiers that were ever routed to by this gateway."}}
      targetType:
+        "Contract"
      targetProject:
+        "shared-sp1"
    }
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
-   Status: DELETED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

```diff
-   Status: DELETED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe]
    +++ description: None
```

Generated with discovered.json: 0x5c55a5dccc132dd80bb8b8559b402964dbed9192

# Diff at Wed, 01 Jul 2026 13:11:49 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@87787fbfe5dbbfa8f87f19557e7045da182d3d21 block: 1775561621
- current timestamp: 1782911432

## Description

X Layer switched the respected OP Stack dispute game from the PermissionedDisputeGame to OP Succinct Lite (game type 42). The new setup uses an OPSuccinctFaultDisputeGame deployed on 2026-06-30, an AccessManager for proposer/challenger allowlists, and SP1 verifier gateways for zk proof verification during challenged games.

## Watched changes

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game)."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the OPSuccinctFaultDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game)."
      values.RespectedGameString:
-        "PermissionedDisputeGame"
+        "OPSuccinctFaultDisputeGame"
+++ severity: HIGH
      values.respectedGameType:
-        1
+        42
    }
```

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      values.RespectedGameString:
-        "PermissionedDisputeGame"
+        "OPSuccinctFaultDisputeGame"
+++ severity: HIGH
      values.respectedGameType:
-        1
+        42
    }
```

```diff
    EOA  (eth:0x6eE7BDa7AF04F61ccf93aB4b8DB2289aBe76C6aA) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B","description":"Allowed to add or remove proposers and challengers, and transfer ownership of the AccessManager.","role":".owner"}
    }
```

```diff
    EOA  (eth:0x736E68Af2CbF2aB0E46E4310fE5Ae568b3642FF6) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B","description":"Allowed to challenge or delete state roots proposed by a Proposer.","role":".challengers"}
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game42:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8841FA06099FEdfE7DB6962926C6A281e9E1e607"
      values.initBondGame42:
-        0
+        10000000000
    }
```

```diff
    EOA  (eth:0xE43944421681170648E10007f73816e04F74394F) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B","description":"Allowed to post new state roots of the current layer to the host chain.","role":".proposers"}
    }
```

```diff
+   Status: CREATED
    contract SP1VerifierGateway (eth:0x397A5f7f3dBd538f23DE225B51f532c34448dA9B) [succinct/SP1VerifierGateway]
    +++ description: This contract is the router for zk proof verification. It stores the mapping between identifiers and the address of onchain verifier contracts, routing each identifier to the corresponding verifier contract.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v5.0.0).
```

```diff
+   Status: CREATED
    contract OPSuccinctFaultDisputeGame (eth:0x8841FA06099FEdfE7DB6962926C6A281e9E1e607) [succinct/OPSuccinct/OPSuccinctFaultDisputeGame]
    +++ description: Logic of the dispute game. When a state root is proposed, a dispute game contract is deployed. Challengers can use such contracts to challenge the proposed state root.
```

```diff
+   Status: CREATED
    contract AccessManager (eth:0x98BA64d8c8Dd33bD75F2154214BFd849d0D5c17B) [succinct/OPSuccinct/AccessManager]
    +++ description: Contract managing access control for proposers and challengers in OPSuccinct.
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.0.0).
```

```diff
+   Status: CREATED
    contract SP1Verifier (eth:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2) [succinct/SP1Verifier]
    +++ description: Verifier contract for SP1 proofs (v6.1.0).
```

```diff
+   Status: CREATED
    contract SP1VerifierGatewayMultisig (eth:0xCafEf00d348Adbd57c37d1B77e0619C6244C6878) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../src/projects/xlayer/.flat/AccessManager.sol    |  768 +++++
 .../xlayer/.flat/OPSuccinctFaultDisputeGame.sol    | 3128 ++++++++++++++++++++
 ...:0x50ACFBEdecf4cbe350E1a86fC6f03a821772f1e5.sol |  614 ++++
 ...:0x99A74A05a0FaBEB217C1A329b0dac59a1FA52508.sol |  661 +++++
 ...:0xb69f2584CBcFf99a58C4e7002E8b89Af54a6f4e2.sol |  664 +++++
 .../projects/xlayer/.flat/SP1VerifierGateway.sol   |  271 ++
 .../SP1VerifierGatewayMultisig/GnosisSafe.sol      | 1026 +++++++
 .../GnosisSafeProxy.p.sol                          |   38 +
 8 files changed, 7170 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561621 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13_opsuccinct] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game).
      template:
-        "opstack/AnchorStateRegistry_post13"
+        "opstack/AnchorStateRegistry_post13_opsuccinct"
      description:
-        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame."
+        "Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame. Variant for chains using OPSuccinct (SP1) games instead of Cannon, which omits Cannon-specific cross-contract fields (vm, oracle, weth, challengePeriod, absolutePrestate from game)."
      values.absolutePrestateFromGame:
-        "0x038512e02c4c3f7bdaec27d00edf55b7155e0905301e1a88083e4e0a6764d54c"
      values.challengePeriodFromOracle:
-        86400
      values.oracleFromVm:
-        "eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3"
      values.vmFromGame:
-        "eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4"
      values.wethFromGame:
-        "eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6"
+++ description: Formatted delay after which an unchallenged resolved dispute game can be used for withdrawals.
      values.disputeGameFinalityDelaySeconds_fmt:
+        "3d 12h"
      fieldMeta.disputeGameFinalityDelaySeconds_fmt:
+        {"description":"Formatted delay after which an unchallenged resolved dispute game can be used for withdrawals."}
      usedTypes.0.arg.42:
+        "OPSuccinctFaultDisputeGame"
    }
```

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions.
      description:
-        "Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions."
+        "Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It finalizes withdrawals against the currently respected OP Succinct Lite dispute game and allows forced transactions."
      usedTypes.0.arg.42:
+        "OPSuccinctFaultDisputeGame"
    }
```

Generated with discovered.json: 0x48826798d8592f61e062efc7270a5ebb430c4bf2

# Diff at Tue, 30 Jun 2026 20:24:49 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d6a4cf0104ece715f88d9597c7e158a2841e88fd block: 1775561621
- current timestamp: 1775561621

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561621 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions.
      usedTypes.0.arg.8:
+        "FaultDisputeGame"
    }
```

Generated with discovered.json: 0xec232a029b8ff8e33b7df3434c3bafd32286919d

# Diff at Tue, 09 Jun 2026 12:43:41 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1775561621
- current timestamp: 1775561621

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561621 (main branch discovery), not current.

```diff
    EOA  (eth:0x736E68Af2CbF2aB0E46E4310fE5Ae568b3642FF6) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to challenge or delete state roots proposed by a Proposer."
      receivedPermissions.0.permission:
-        "challenge"
+        "interact"
    }
```

```diff
    EOA  (eth:0x98245d0ADF4595C66F0a9Db8E13c44CBFF6be459) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to commit transactions from the current layer to the host chain."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (eth:0xE43944421681170648E10007f73816e04F74394F) {
    +++ description: None
      receivedPermissions.0.description:
+        "Allowed to post new state roots of the current layer to the host chain."
      receivedPermissions.0.permission:
-        "propose"
+        "interact"
    }
```

Generated with discovered.json: 0xaeef6d08340285e861db71f749e50cdf65171897

# Diff at Thu, 04 Jun 2026 17:46:41 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@8ad83b88dd9180e282e419267cebe10e93daf01d block: 1775561621
- current timestamp: 1775561621

## Description

New game name (aggregateVerifier) added to portal.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561621 (main branch discovery), not current.

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions.
      usedTypes.0.arg.621:
+        "AggregateVerifier"
    }
```

Generated with discovered.json: 0x3eafee4c44346d75b0304268b715f7a22e7daeed

# Diff at Fri, 08 May 2026 07:52:42 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1775561621
- current timestamp: 1775561621

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561621 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) [opstack/AnchorStateRegistry_post13] {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      sourceHashes.1:
-        "0x1601463fd2e47d8994c28a90b556c6933f38e8685214f702dc41a5ae08d9787c"
+        "0xf808a203af41f7932eb8e39985e56a7c75c940a260fb17d76d1003a3793281b5"
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) [opstack/DelayedWETH] {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      sourceHashes.1:
-        "0x6ad951c662b7a889a64dd91252b0b8bc9694fd4df15a08bdec6693673a44dda1"
+        "0xee6bf3279fe5b849ed7e945391e2f05982b56336bdd0c0764e365d9efe3a70b9"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) [opstack/PreimageOracle] {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      sourceHashes.0:
-        "0xd9838f1f137bd5397f583f33c414ec9c0fc3dc69401213fae0f09c36d4ac8e47"
+        "0x16701fcaa0e04e5481701a81736e7c8ee2c8aa32da272bf74e0589e6a90c3615"
    }
```

```diff
    contract MIPS (eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4) [opstack/MIPS] {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      sourceHashes.0:
-        "0xff203abbbb6edba7fff3caefb2752c4e7b786992b19c4f0f8ab568bc0a5fbf04"
+        "0x4a578c18a0b50fb7778c6a6b805dcb18427478d4002c8f7f28c2146dcfbf3a33"
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) [opstack/SystemConfig] {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      sourceHashes.1:
-        "0x5515a1ec2bf3f610967c597e7288c4d493e9638e2c19d24e4fe368f0bf047a7c"
+        "0x915624ab2bdd003c54b08e041d26b582688094bf402f98960cc5575496006469"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x62e1Aaeba9A8AA4654980653dB4B21FC82C61c15) [opstack/OptimismMintableERC20Factory] {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      sourceHashes.1:
-        "0x25bad2bdb7df4347412a48e271dea1489299460192b43b8ca52ed191b4940992"
+        "0x307d4cb83e682629880fe9bb874a188805e3b93cb11a2cbf80095975f1e5b04e"
    }
```

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) [opstack/OptimismPortal2] {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions.
      sourceHashes.1:
-        "0x544d5b534ddffee0c1943b4e8063acf620c70531480b92fe381656a8f8a9079b"
+        "0x7a3a71a263141fd4ab04a1a330dad2499759fa4b7ecdb90da0612d46e94121f6"
    }
```

```diff
    contract SuperchainConfig (eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4) [opstack/SuperchainConfigNoGuard] {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system. Since the OptimismPortal is not used for state root management in this setup, the guardian role and pausing may be inconsequential.
      sourceHashes.1:
-        "0x6cfb201001cb96cee7b477019cd49965bdecb41a5187426e75ec032f7ebc5091"
+        "0xf95cf47f99e53e5d7fc6ce33b6086d50847efd7e2ea7109e883136bbd64ea376"
    }
```

```diff
    contract L1ERC721Bridge_neutered (eth:0x85d37236f063C687d056b3604CBEe4B60d124858) [opstack/L1ERC721Bridge_neutered] {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      sourceHashes.1:
-        "0x6bfaf9d8134aa51106797bb68381028e80db6984b7e4cafb3b20817036697606"
+        "0xf5b62ce6f5fe61bd2d9ce9968543cee817ccc1891c1b26c7613340d7578580c8"
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) [opstack/DisputeGameFactory] {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      sourceHashes.1:
-        "0x19f3f7c7ee3977705261bfb86f826d5f97b885796f2246be7cc3e815c3e95dca"
+        "0x7daf6049672fd2ab7dc8dd3b6287e1d0a40958346c5e2857c4616a73dcac4da6"
    }
```

```diff
    contract L1StandardBridge_neutered (eth:0xAecF995ABf9E7eDE7ae0CE65E60622C9eD84823a) [opstack/L1StandardBridge_neutered] {
    +++ description: This OP stack bridge contract has been modified to disallow ETH and ERC-20 bridging.
      sourceHashes.1:
-        "0x0460471c76edec23e825a4f7b4dd7441a6b794790d2a04cf03209d56b6eae190"
+        "0x3c227758cbabb16443198846c941fb95c3f79593c4e62bdd3a78d046e95096fc"
    }
```

```diff
    contract Xlayer Multisig (eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xEeDa796a23bc98726e47934ca9B54fDDa5a608e8) [opstack/PermissionedDisputeGame] {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      sourceHashes.0:
-        "0x284eddae8c2726c3558d3ce1656fcd222947612b13d4d440519d6a82fc68acec"
+        "0x23375b62bc80656613e6e37217856dbef4aa805d14edc5827ca5e26e87cf4af4"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) [opstack/L1CrossDomainMessenger] {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      sourceHashes.1:
-        "0xfa9c986019a03bd66efb7584a7064e708f6fb71956643a9d4daa2c0972a29c03"
+        "0x1f2c13ad1144ce6548e578b834c33b0d65b1564aeb0d5c708ed4e7fb50535cc6"
    }
```

Generated with discovered.json: 0xb401166bc437e33e3f01f41dd582428f96bd1a07

# Diff at Tue, 05 May 2026 10:23:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1775561621
- current timestamp: 1775561621

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775561621 (main branch discovery), not current.

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3) {
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
      deployerAddress:
+        "eth:0x1D0519EeD308BcD49e4ebc149284F83ebC275284"
    }
```

```diff
    contract AggchainECDSAMultisig (eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: System contract defining the X Layer Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      deployerAddress:
+        "eth:0xA0B02B28920812324f1cC3255bd8840867d3f227"
    }
```

```diff
    contract MIPS (eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4) {
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) {
    +++ description: None
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract OptimismMintableERC20Factory (eth:0x62e1Aaeba9A8AA4654980653dB4B21FC82C61c15) {
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract SuperchainConfig (eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system. Since the OptimismPortal is not used for state root management in this setup, the guardian role and pausing may be inconsequential.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract L1ERC721Bridge_neutered (eth:0x85d37236f063C687d056b3604CBEe4B60d124858) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract L1StandardBridge_neutered (eth:0xAecF995ABf9E7eDE7ae0CE65E60622C9eD84823a) {
    +++ description: This OP stack bridge contract has been modified to disallow ETH and ERC-20 bridging.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract Xlayer Multisig (eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A) {
    +++ description: None
      deployerAddress:
+        "eth:0xEf2Dd344AE3d5032b779C5B8914c10689707883F"
    }
```

```diff
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552) {
    +++ description: None
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091) {
    +++ description: None
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract AddressManager (eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9) {
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract PermissionedDisputeGame (eth:0xEeDa796a23bc98726e47934ca9B54fDDa5a608e8) {
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      deployerAddress:
+        "eth:0xAd9bCE315bF77C0Ade22097199953381C6Cc72eE"
    }
```

Generated with discovered.json: 0xb14a7e7049e69bbbd6fe71c385054ec8c1bb27b2

# Diff at Tue, 07 Apr 2026 11:34:53 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6939c1061ac26e2572f4c6c6aafc9329a8ef2113 block: 1773665851
- current timestamp: 1775561621

## Description

Raised gas limit.

## Watched changes

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: Gas limit for blocks on L2.
+++ severity: LOW
      values.gasLimit:
-        50000000
+        210000000
    }
```

Generated with discovered.json: 0x5c953fbccfeea0d64905b49fab60115b630d4b00

# Diff at Mon, 16 Mar 2026 12:59:16 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@edb0fff695048631d1d966c5e28186da0c4751ee block: 1768998877
- current timestamp: 1773665851

## Description

fee config changes.

## Watched changes

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
+++ description: volatility param: lower denominator -> quicker fee changes on L2
      values.eip1559Denominator:
-        100000000
+        50
      values.minBaseFee:
-        0
+        20000000
    }
```

Generated with discovered.json: 0xa0d62645da0a7f803f2a660bd7f58d8cad227a3e

# Diff at Wed, 04 Mar 2026 08:44:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6a30ad0d296eab5cfae7df5ce6dbeea89f168dc4 block: 1768998877
- current timestamp: 1768998877

## Description

config: updated guardian comment.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768998877 (main branch discovery), not current.

```diff
    contract SuperchainConfig (eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4) {
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system. Since the OptimismPortal is not used for state root management in this setup, the guardian role and pausing may be inconsequential.
      description:
-        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system."
+        "This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system. Since the OptimismPortal is not used for state root management in this setup, the guardian role and pausing may be inconsequential."
    }
```

Generated with discovered.json: 0xc77cac59635d8095d210069fa229e71d9a9a329a

# Diff at Fri, 13 Feb 2026 11:33:26 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@55ab80636f1e0c000e757a7a146f11035a19e9c0 block: 1768998877
- current timestamp: 1768998877

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1768998877 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.challengerFromDGF:
+        "UNRESOLVED"
      values.permissionedGameArgs:
+        "0x"
      values.proposerFromDGF:
+        "UNRESOLVED"
      values.wethFromDGF:
+        "UNRESOLVED"
      usedTypes:
+        [{"typeCaster":"SliceAddress","arg":{"offset":124}},{"typeCaster":"SliceAddress","arg":{"offset":144}},{"typeCaster":"SliceAddress","arg":{"offset":72}}]
    }
```

Generated with discovered.json: 0x2b08ca5e024af2e6e49a8a082b771cce22b5344e

# Diff at Wed, 21 Jan 2026 12:37:52 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@244fb212545a72797e49afed711b24371c1ca962 block: 1767003202
- current timestamp: 1768998877

## Description

move to new multisig owner.

## Watched changes

```diff
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d) {
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6) {
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6) {
    +++ description: None
      values.owner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993) {
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract L1ERC721Bridge_neutered (eth:0x85d37236f063C687d056b3604CBEe4B60d124858) {
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract L1StandardBridge_neutered (eth:0xAecF995ABf9E7eDE7ae0CE65E60622C9eD84823a) {
    +++ description: This OP stack bridge contract has been modified to disallow ETH and ERC-20 bridging.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9","description":"set and change address mappings.","role":".owner","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.1:
-        {"permission":"upgrade","from":"eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.2:
-        {"permission":"upgrade","from":"eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.3:
-        {"permission":"upgrade","from":"eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.4:
-        {"permission":"upgrade","from":"eth:0x62e1Aaeba9A8AA4654980653dB4B21FC82C61c15","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.5:
-        {"permission":"upgrade","from":"eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.7:
-        {"permission":"upgrade","from":"eth:0x85d37236f063C687d056b3604CBEe4B60d124858","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.8:
-        {"permission":"upgrade","from":"eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.9:
-        {"permission":"upgrade","from":"eth:0xAecF995ABf9E7eDE7ae0CE65E60622C9eD84823a","description":"upgrading the bridge implementation can give access to all funds escrowed therein.","role":".$admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      receivedPermissions.10:
-        {"permission":"upgrade","from":"eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3","role":"admin","via":[{"address":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6"}]}
      directlyReceivedPermissions.0:
-        {"permission":"act","from":"eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6","role":".owner"}
    }
```

```diff
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3) {
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
      values.proxyAdminOwner:
-        "eth:0xe58C365Da30c746204022e61482bBE828cAA9091"
+        "eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A"
    }
```

```diff
+   Status: CREATED
    contract Xlayer Multisig (eth:0xC290bE56089BCC83c6993583ce2cF51a7951D45A)
    +++ description: None
```

## Source code changes

```diff
.../xlayer/.flat/Xlayer Multisig/GnosisSafe.sol    | 953 +++++++++++++++++++++
 .../.flat/Xlayer Multisig/GnosisSafeProxy.p.sol    |  35 +
 2 files changed, 988 insertions(+)
```

Generated with discovered.json: 0x0b907d154e8769bd7ae9bc6fc0d883cd5ddfcadc

# Diff at Mon, 29 Dec 2025 10:14:26 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@515d3131558dba4f5723e3914cca96f65c2d38d1 block: 1765461274
- current timestamp: 1767003202

## Description

Rotated batcher address.

## Watched changes

```diff
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433) {
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
      values.batcherHash:
-        "eth:0xdfd6C636Dcb5a013c2431316c4A0762B84e70a5d"
+        "eth:0x98245d0ADF4595C66F0a9Db8E13c44CBFF6be459"
    }
```

Generated with discovered.json: 0x35aec606f1bf653110095fa92d32c417480edf34

# Diff at Fri, 12 Dec 2025 16:20:25 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@d2235ef7f5c90cb4a3a617fea7d52a655dc22fa1 block: 1765461274
- current timestamp: 1765461274

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765461274 (main branch discovery), not current.

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
+++ severity: HIGH
      values.game2000:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.game42:
+        "eth:0x0000000000000000000000000000000000000000"
      values.initBondGame42:
+        0
      fieldMeta.game2000:
+        {"severity":"HIGH"}
      fieldMeta.game42:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x26009ef7cf751c84029aec48e4558c937bc6afe8

# Diff at Wed, 10 Dec 2025 09:17:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fbe10a69a76cdcab5529ac68e11f14f4d3a22396 block: 1765279563
- current timestamp: 1765281854

## Description

add opstack contracts:

[SystemConfig](https://disco.l2beat.com/diff/eth:0x2fA28989fc559836E9d66dFf3010C7F7f41c65ED/eth:0xfCA51bf5bDc5aC16B86F859d6BEe90cfdF6fEb72), [OptimismPortal2](https://disco.l2beat.com/diff/eth:0x7Cf803296662e8C72A6C1d6450572209aCF7f202/eth:0xa0fEfC3A457F6A1aE2d81FC172D6dE090a9F4033):
- standard op stack, includes custom gas token logic

[L1StandardBridge](https://disco.l2beat.com/diff/eth:0x61525EaaCDdB97D9184aFc205827E6A4fd0Bf62A/eth:0x2978527d5D1372C32fEdC182FDE7559c0471d051), [L1ERC721Bridge](https://disco.l2beat.com/diff/eth:0x74f1aC50EB0BE98853805D381C884f5f9abDEcf9/eth:0xFbd06fCb2a023d89a7ae9BeE89d157C5264cf42b):
- all bridging disabled (revert)

[SuperchainConfig](https://disco.l2beat.com/diff/eth:0xb08Cc720F511062537ca78BdB0AE691F04F5a957/eth:0xe78543A6bE59F5561717B69a2AD7c83DA9249572):
- standard OP stack, but not local fork of the contract (not connected to superchain)

other contracts have no diff with knows op stack contracts.

the proof system is closed/permissioned and bridge is disabled. meaning that there is a questionable difference in risk to not deploying these contracts and just simulating them offchain. project remains in 'others', but following pizza slices change to the closed-proofs op stack variant:
- DA is now onchain
- Sequencer failure is now green: users can force transactions

## Watched changes

```diff
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675) {
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
      values.permissionedGamesTotal:
-        1024
+        1025
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765279563 (main branch discovery), not current.

```diff
+   Status: CREATED
    contract AnchorStateRegistry (eth:0x000590BB65ab1864a7AD46d6B957cC9a4F2C149d)
    +++ description: Contains the latest confirmed state root that can be used as a starting point in a dispute game. It specifies which game type can be used for withdrawals, which currently is the PermissionedDisputeGame.
```

```diff
+   Status: CREATED
    contract DelayedWETH (eth:0x1B8A252A71bC8997d3871aF420895B5845212fC6)
    +++ description: Contract designed to hold the bonded ETH for each game. It is designed as a wrapper around WETH to allow an owner to function as a backstop if a game would incorrectly distribute funds.
```

```diff
+   Status: CREATED
    contract PreimageOracle (eth:0x1fb8cdFc6831fc866Ed9C51aF8817Da5c287aDD3)
    +++ description: The PreimageOracle contract is used to load the required data from L1 for a dispute game.
```

```diff
+   Status: CREATED
    contract MIPS (eth:0x305D1C0EED9a0291686f3BfDf1F5E54aaeeF80e4)
    +++ description: The MIPS contract is used to execute the final step of the dispute game which objectively determines the winner of the dispute.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x313ce9Cec2070B519f13BDaFe07eabb4f215FEE6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SystemConfig (eth:0x5065809Af286321a05fBF85713B5D5De7C8f0433)
    +++ description: Contains configuration parameters such as the Sequencer address, gas limit on this chain and the unsafe block signer address.
```

```diff
+   Status: CREATED
    contract OptimismMintableERC20Factory (eth:0x62e1Aaeba9A8AA4654980653dB4B21FC82C61c15)
    +++ description: A helper contract that generates OptimismMintableERC20 contracts on the network it's deployed to. OptimismMintableERC20 is a standard extension of the base ERC20 token contract designed to allow the L1StandardBridge contracts to mint and burn tokens. This makes it possible to use an OptimismMintableERC20 as this chain's representation of a token on the host chain, or vice-versa.
```

```diff
+   Status: CREATED
    contract OptimismPortal2 (eth:0x64057ad1DdAc804d0D26A7275b193D9DACa19993)
    +++ description: Central message and gas token (dOKB) bridge of the OP stack part of this deployment. It allows for permissioned state proposals without public challenges, and forced transactions.
```

```diff
+   Status: CREATED
    contract SuperchainConfig (eth:0x6a95D7aaC3d41761426761Af031C5034B7b347d4)
    +++ description: This is NOT the shared SuperchainConfig contract of the OP stack Superchain but rather a local fork. It manages the `PAUSED_SLOT`, a boolean value indicating whether the local chain is paused, and `GUARDIAN_SLOT`, the address of the guardian which can pause and unpause the system.
```

```diff
+   Status: CREATED
    contract L1ERC721Bridge_neutered (eth:0x85d37236f063C687d056b3604CBEe4B60d124858)
    +++ description: Used to bridge ERC-721 tokens from host chain to this chain.
```

```diff
+   Status: CREATED
    contract DisputeGameFactory (eth:0x9D4c8FAEadDdDeeE1Ed0c92dAbAD815c2484f675)
    +++ description: The dispute game factory allows the creation of dispute games, used to propose state roots and eventually challenge them.
```

```diff
+   Status: CREATED
    contract L1StandardBridge_neutered (eth:0xAecF995ABf9E7eDE7ae0CE65E60622C9eD84823a)
    +++ description: This OP stack bridge contract has been modified to disallow ETH and ERC-20 bridging.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0xC6901aBf8D39079d6b028dA550BB643f10840552)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OwnerContract (eth:0xe58C365Da30c746204022e61482bBE828cAA9091)
    +++ description: None
```

```diff
+   Status: CREATED
    contract AddressManager (eth:0xE88CfA9D4a4fae1413914baD9796A72D13d035b9)
    +++ description: Legacy contract used to manage a mapping of string names to addresses. Modern OP stack uses a different standard proxy system instead, but this contract is still necessary for backwards compatibility with several older contracts.
```

```diff
+   Status: CREATED
    contract PermissionedDisputeGame (eth:0xEeDa796a23bc98726e47934ca9B54fDDa5a608e8)
    +++ description: Same as FaultDisputeGame, but only two permissioned addresses are designated as proposer and challenger.
```

```diff
+   Status: CREATED
    contract L1CrossDomainMessenger (eth:0xF94B553F3602a03931e5D10CaB343C0968D793e3)
    +++ description: Sends messages from host chain to this chain, and relays messages back onto host chain. In the event that a message sent from host chain to this chain is rejected for exceeding this chain's epoch gas limit, it can be resubmitted via this contract's replay function.
```

Generated with discovered.json: 0x16767557349619cf242e9ea39a871af19557de34

# Diff at Tue, 09 Dec 2025 11:33:10 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed25b2aa28d6ab9faa5f06bc943948919be9627d block: 1761903013
- current timestamp: 1765279563

## Description

config: add aggchain_type description and severity.

put chain under review because of a parallel deployment: https://etherscan.io/address/0x5065809Af286321a05fBF85713B5D5De7C8f0433 

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1761903013 (main branch discovery), not current.

```diff
    contract AggchainECDSAMultisig (eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: System contract defining the X Layer Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      fieldMeta.AGGCHAIN_TYPE:
+        {"severity":"HIGH","description":"0: ECDSA sig verification, 1: limited to vkeys in AggchainGateway with 1 as second byte"}
    }
```

Generated with discovered.json: 0x5c770dc0fc1c566eead414c7ef5b88420096261f

# Diff at Fri, 31 Oct 2025 13:56:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@68eb98b0468d176aa44713dcaed98f67b2a200a0 block: 1754482928
- current timestamp: 1761903013

## Description

Upgrade of the main XLayer contract: https://disco.l2beat.com/diff/eth:0x18C45DD422f6587357a6d3b23307E75D42b2bc5B/eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21
- rename
- move to CONSENSUS_TYPE (no change in permissions nor state validation) ref: https://app.excalidraw.com/s/1Pobo8fNXle/oDCa0vpJ3X?element=x9PfT775QIukDuV3P-sUz

## Watched changes

```diff
    contract AggchainECDSAMultisig (eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: System contract defining the X Layer Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s).
      name:
-        "PolygonPessimisticConsensus"
+        "AggchainECDSAMultisig"
      template:
-        "polygon-cdk/PolygonPessimisticConsensus"
+        "polygon-cdk/AggchainECDSAMultisig"
      sourceHashes.1:
-        "0x555aef5e938f2211fc99363d15a2fcb7a9dc24ee5154f0d6be32a136d7dfbdf7"
+        "0xa58b59f574674919f2c3fb755a6e3e369c0d5f734d8fcca6fe2664629ad8b25e"
      description:
-        "System contract defining the X Layer logic. It only enforces bridge accounting (pessimistic) proofs and is otherwise kept minimal as the layer 2 state transitions are not proven."
+        "System contract defining the X Layer Aggchain logic. It only enforces bridge accounting (pessimistic) proofs to protect the shared bridge while the Aggchain state transitions are not proven. They must instead be signed by 1 aggchainSigner(s)."
      values.$implementation:
-        "eth:0x18C45DD422f6587357a6d3b23307E75D42b2bc5B"
+        "eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21"
      values.$pastUpgrades.3:
+        ["2025-10-29T14:11:11.000Z","0x7be3301b763f904f5076e22914b0ea13e101ed3cff6480b23a7757e7b9875939",["eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21"]]
      values.$upgradeCount:
-        3
+        4
+++ description: 0 - ECDSA sig verification, 1 - aggchainVkey verification (read by the pessimistic program)
+++ severity: HIGH
      values.CONSENSUS_TYPE:
-        0
+        1
      values.getConsensusHash:
-        "0x98293538c941dc104cfe32cbcbb62446815cbaf38feebc35af553113b8499aee"
      values._legacypendingVKeyManager:
+        "eth:0x0000000000000000000000000000000000000000"
      values._legacyvKeyManager:
+        "eth:0x0000000000000000000000000000000000000000"
      values.AGGCHAIN_ECDSA_MULTISIG_VERSION:
+        "v1.0.0"
      values.AGGCHAIN_TYPE:
+        "0x0000"
      values.aggchainManager:
+        "eth:0xa90B4C8B8807569980F6cC958c8905383136B5eA"
      values.aggchainMetadataManager:
+        "eth:0x0000000000000000000000000000000000000000"
+++ severity: HIGH
      values.aggchainMultisigHash:
+        "0x5c2eda769fd0841c5db40db6857126dbe0460d5b16c7ed396f4d1d0a66acdee0"
      values.aggchainSigners:
+        ["eth:0x610DE9141a2c51A9A9624278AA97fbE54b27c102"]
      values.aggLayerGateway:
+        "eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3"
      values.getAggchainMultisigHash:
+        "0x5c2eda769fd0841c5db40db6857126dbe0460d5b16c7ed396f4d1d0a66acdee0"
      values.getAggchainSignerInfos:
+        [{"addr":"eth:0x610DE9141a2c51A9A9624278AA97fbE54b27c102","url":"https://rpc.xlayer.tech"}]
      values.getAggchainSigners:
+        ["eth:0x610DE9141a2c51A9A9624278AA97fbE54b27c102"]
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
      fieldMeta.CONSENSUS_TYPE.severity:
+        "HIGH"
      fieldMeta.aggchainMultisigHash:
+        {"severity":"HIGH"}
      fieldMeta.useDefaultSigners:
+        {"severity":"HIGH"}
      fieldMeta.useDefaultVkeys:
+        {"severity":"HIGH"}
      implementationNames.eth:0x18C45DD422f6587357a6d3b23307E75D42b2bc5B:
-        "PolygonPessimisticConsensus"
      implementationNames.eth:0x0D49fD0d79723e4D24AaC83f604ED2D3d5fC0f21:
+        "AggchainECDSAMultisig"
    }
```

```diff
    EOA  (eth:0x610DE9141a2c51A9A9624278AA97fbE54b27c102) {
    +++ description: None
      receivedPermissions.0.role:
-        ".trustedSequencer"
+        ".aggchainSigners"
      receivedPermissions.0.description:
-        "must provide a signature for each pessimistic proof, attesting to a valid state transition."
+        "sign state transitions (replaces state validation for this aggchain)."
    }
```

```diff
+   Status: CREATED
    reference AgglayerGateway (eth:0x046Bb8bb98Db4ceCbB2929542686B74b516274b3)
    +++ description: None
```

## Source code changes

```diff
.../AggchainECDSAMultisig.sol                      | 2242 ++++++++++++++++++++
 .../PolygonTransparentProxy.p.sol                  |    0
 .../PolygonPessimisticConsensus.sol => /dev/null   |  845 --------
 3 files changed, 2242 insertions(+), 845 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1754482928 (main branch discovery), not current.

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

Generated with discovered.json: 0x72aa7160cb47e725a00e4cc934ea71c5a4182268

# Diff at Wed, 03 Sep 2025 15:52:06 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1754482928
- current timestamp: 1754482928

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1754482928 (main branch discovery), not current.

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

Generated with discovered.json: 0xf3b9278a388225e2235d8bd1dbfd67ceaf4b3764

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xc24be270565ce49b9030db47f38abfedd10cfd57

# Diff at Wed, 06 Aug 2025 15:10:22 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1702d91eebfba5d614c3470bbe1babe10fbe4c2b block: 1743421199
- current timestamp: 1754482928

## Description

XLayer migrates from Validium to pessimistic proofs (no state transition proofs).

## Watched changes

```diff
-   Status: DELETED
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a)
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
```

```diff
-   Status: DELETED
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204)
    +++ description: None
```

```diff
    contract PolygonPessimisticConsensus (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: System contract defining the X Layer logic. It only enforces bridge accounting (pessimistic) proofs and is otherwise kept minimal as the layer 2 state transitions are not proven.
      name:
-        "PolygonZkEVM"
+        "PolygonPessimisticConsensus"
      template:
-        "polygon-cdk/PolygonZkEVM"
+        "polygon-cdk/PolygonPessimisticConsensus"
      sourceHashes.1:
-        "0x78d1eb2b96633fb1f594ef672a3791fa85a077fe0cf415ef79d93bc9a2aebd9c"
+        "0x555aef5e938f2211fc99363d15a2fcb7a9dc24ee5154f0d6be32a136d7dfbdf7"
      description:
-        "The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches."
+        "System contract defining the X Layer logic. It only enforces bridge accounting (pessimistic) proofs and is otherwise kept minimal as the layer 2 state transitions are not proven."
      values.$implementation:
-        "eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
+        "eth:0x18C45DD422f6587357a6d3b23307E75D42b2bc5B"
      values.$pastUpgrades.2:
+        ["2025-08-05T12:41:47.000Z","0xab579dbf426db0badfaef925504105088f3300b51f1362a4084c57d7e13c0fb1",["eth:0x18C45DD422f6587357a6d3b23307E75D42b2bc5B"]]
      values.$upgradeCount:
-        2
+        3
      values.calculatePolPerForceBatch:
-        0
      values.dataAvailabilityProtocol:
-        "eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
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
+++ description: 0 - ECDSA sig verification, 1 - aggchainVkey verification (read by the pessimistic program)
      values.CONSENSUS_TYPE:
+        0
      values.getConsensusHash:
+        "0x98293538c941dc104cfe32cbcbb62446815cbaf38feebc35af553113b8499aee"
      fieldMeta.CONSENSUS_TYPE:
+        {"description":"0 - ECDSA sig verification, 1 - aggchainVkey verification (read by the pessimistic program)"}
      implementationNames.eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
-        "PolygonValidiumEtrog"
      implementationNames.eth:0x18C45DD422f6587357a6d3b23307E75D42b2bc5B:
+        "PolygonPessimisticConsensus"
    }
```

```diff
    EOA  (0x491619874b866c3cDB7C8553877da223525ead01) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a","description":"manage the members of the data availability committee and the threshold for valid commitments.","role":".owner"}
    }
```

```diff
    EOA  (0x610DE9141a2c51A9A9624278AA97fbE54b27c102) {
    +++ description: None
      receivedPermissions.0.description:
+        "must provide a signature for each pessimistic proof, attesting to a valid state transition."
      receivedPermissions.0.permission:
-        "sequence"
+        "interact"
    }
```

```diff
    EOA  (0xa90B4C8B8807569980F6cC958c8905383136B5eA) {
    +++ description: None
      receivedPermissions.0.description:
-        "set core system parameters like the trusted sequencer and manage forced transactions/batches."
+        "set the trusted sequencer address."
    }
```

## Source code changes

```diff
.../PolygonDataCommittee.sol => /dev/null          | 1254 ------------
 .../TransparentUpgradeableProxy.p.sol => /dev/null |  695 -------
 .../PolygonPessimisticConsensus.sol                |  845 +++++++++
 .../PolygonTransparentProxy.p.sol                  |    0
 .../PolygonValidiumEtrog.sol => /dev/null          | 1996 --------------------
 .../.flat@1743421199/ProxyAdmin.sol => /dev/null   |  147 --
 6 files changed, 845 insertions(+), 4092 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1743421199 (main branch discovery), not current.

```diff
    contract PolygonZkEVM (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      name:
-        "Validium"
+        "PolygonZkEVM"
    }
```

```diff
-   Status: DELETED
    contract Verifier (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

Generated with discovered.json: 0xab3dc926ae98ab2ee73f748ce9993f4b527eee3f

# Diff at Mon, 14 Jul 2025 12:46:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22166659
- current block number: 22166659

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      address:
-        "0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
+        "eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
      values.$admin:
-        "0x1e37EA18e9515db29b3E94A00eD31484A3130204"
+        "eth:0x1e37EA18e9515db29b3E94A00eD31484A3130204"
      values.$implementation:
-        "0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"
+        "eth:0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"
      values.$pastUpgrades.0.2.0:
-        "0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"
+        "eth:0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"
      values.members.0.addr:
-        "0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08"
+        "eth:0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08"
      values.members.1.addr:
-        "0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5"
+        "eth:0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5"
      values.owner:
-        "0x491619874b866c3cDB7C8553877da223525ead01"
+        "eth:0x491619874b866c3cDB7C8553877da223525ead01"
      implementationNames.0x05652Ec92366F3C2255991a265c499E01Ba58e6a:
-        "TransparentUpgradeableProxy"
      implementationNames.0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8:
-        "PolygonDataCommittee"
      implementationNames.eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8:
+        "PolygonDataCommittee"
    }
```

```diff
    EOA  (0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08) {
    +++ description: None
      address:
-        "0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08"
+        "eth:0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08"
    }
```

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      address:
-        "0x1e37EA18e9515db29b3E94A00eD31484A3130204"
+        "eth:0x1e37EA18e9515db29b3E94A00eD31484A3130204"
      values.owner:
-        "0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
+        "eth:0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
      implementationNames.0x1e37EA18e9515db29b3E94A00eD31484A3130204:
-        "ProxyAdmin"
      implementationNames.eth:0x1e37EA18e9515db29b3E94A00eD31484A3130204:
+        "ProxyAdmin"
    }
```

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      address:
-        "0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
+        "eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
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
-        "0xa90B4C8B8807569980F6cC958c8905383136B5eA"
+        "eth:0xa90B4C8B8807569980F6cC958c8905383136B5eA"
      values.bridgeAddress:
-        "0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
+        "eth:0x2a3DD3EB832aF982ec71669E178424b10Dca2EDe"
      values.dataAvailabilityProtocol:
-        "0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
+        "eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
+++ description: If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone.
+++ severity: HIGH
      values.forceBatchAddress:
-        "0x491619874b866c3cDB7C8553877da223525ead01"
+        "eth:0x491619874b866c3cDB7C8553877da223525ead01"
      values.gasTokenAddress:
-        "0x75231F58b43240C9718Dd58B4967c5114342a86c"
+        "eth:0x75231F58b43240C9718Dd58B4967c5114342a86c"
      values.GLOBAL_EXIT_ROOT_MANAGER_L2:
-        "0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
+        "eth:0xa40D5f56745a118D0906a34E69aeC8C0Db1cB8fA"
      values.globalExitRootManager:
-        "0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
+        "eth:0x580bda1e7A0CFAe92Fa7F6c20A3794F169CE3CFb"
      values.pendingAdmin:
-        "0xa90B4C8B8807569980F6cC958c8905383136B5eA"
+        "eth:0xa90B4C8B8807569980F6cC958c8905383136B5eA"
      values.pol:
-        "0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
+        "eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
      values.rollupManager:
-        "0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
+        "eth:0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2"
      values.trustedSequencer:
-        "0x610DE9141a2c51A9A9624278AA97fbE54b27c102"
+        "eth:0x610DE9141a2c51A9A9624278AA97fbE54b27c102"
      implementationNames.0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507:
-        "PolygonTransparentProxy"
      implementationNames.0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
-        "PolygonValidiumEtrog"
      implementationNames.eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507:
+        "PolygonTransparentProxy"
      implementationNames.eth:0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F:
+        "PolygonValidiumEtrog"
    }
```

```diff
    contract Verifier (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      address:
-        "0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB"
+        "eth:0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB"
      implementationNames.0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB:
-        "FflonkVerifier_13"
      implementationNames.eth:0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB:
+        "FflonkVerifier_13"
    }
```

```diff
    EOA  (0x491619874b866c3cDB7C8553877da223525ead01) {
    +++ description: None
      address:
-        "0x491619874b866c3cDB7C8553877da223525ead01"
+        "eth:0x491619874b866c3cDB7C8553877da223525ead01"
    }
```

```diff
    EOA  (0x610DE9141a2c51A9A9624278AA97fbE54b27c102) {
    +++ description: None
      address:
-        "0x610DE9141a2c51A9A9624278AA97fbE54b27c102"
+        "eth:0x610DE9141a2c51A9A9624278AA97fbE54b27c102"
    }
```

```diff
    EOA  (0xa90B4C8B8807569980F6cC958c8905383136B5eA) {
    +++ description: None
      address:
-        "0xa90B4C8B8807569980F6cC958c8905383136B5eA"
+        "eth:0xa90B4C8B8807569980F6cC958c8905383136B5eA"
    }
```

```diff
    EOA  (0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE) {
    +++ description: None
      address:
-        "0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
+        "eth:0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
    }
```

```diff
    EOA  (0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5) {
    +++ description: None
      address:
-        "0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5"
+        "eth:0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5"
    }
```

```diff
+   Status: CREATED
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a)
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507)
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
```

```diff
+   Status: CREATED
    contract Verifier (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB)
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
```

Generated with discovered.json: 0x80e49c35b28a936967441fd9e303315aedabf8e4

# Diff at Fri, 04 Jul 2025 12:19:28 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22166659
- current block number: 22166659

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
+        "eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
    }
```

```diff
    EOA  (0x491619874b866c3cDB7C8553877da223525ead01) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
+        "eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
      receivedPermissions.1.from:
-        "ethereum:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
+        "eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
    }
```

```diff
    EOA  (0x610DE9141a2c51A9A9624278AA97fbE54b27c102) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
+        "eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
    }
```

```diff
    EOA  (0xa90B4C8B8807569980F6cC958c8905383136B5eA) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
+        "eth:0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507"
    }
```

```diff
    EOA  (0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0x1e37EA18e9515db29b3E94A00eD31484A3130204"
+        "eth:0x1e37EA18e9515db29b3E94A00eD31484A3130204"
      receivedPermissions.0.from:
-        "ethereum:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
+        "eth:0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x1e37EA18e9515db29b3E94A00eD31484A3130204"
+        "eth:0x1e37EA18e9515db29b3E94A00eD31484A3130204"
    }
```

Generated with discovered.json: 0x16fc9a83eb3ebe1b19a8c54b65db46a0e8dd9e77

# Diff at Fri, 23 May 2025 09:41:08 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22166659
- current block number: 22166659

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA  (0x491619874b866c3cDB7C8553877da223525ead01) {
    +++ description: None
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".forceBatchAddress"
    }
```

```diff
    EOA  (0x610DE9141a2c51A9A9624278AA97fbE54b27c102) {
    +++ description: None
      receivedPermissions.0.role:
+        ".trustedSequencer"
    }
```

```diff
    EOA  (0xa90B4C8B8807569980F6cC958c8905383136B5eA) {
    +++ description: None
      receivedPermissions.0.role:
+        ".admin"
    }
```

```diff
    EOA  (0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x1e268a1adba01623b4d053a91e05e63219974f03

# Diff at Tue, 06 May 2025 10:56:59 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 22166659
- current block number: 22166659

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    EOA  (0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xa5c91cb558b6c97ec2d1a248119852912edd6a53

# Diff at Tue, 29 Apr 2025 08:19:15 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22166659
- current block number: 22166659

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      issuedPermissions:
-        [{"permission":"interact","to":"0x491619874b866c3cDB7C8553877da223525ead01","description":"manage the members of the data availability committee and the threshold for valid commitments.","via":[]},{"permission":"upgrade","to":"0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE","via":[{"address":"0x1e37EA18e9515db29b3E94A00eD31484A3130204"}]}]
    }
```

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions:
-        [{"permission":"interact","to":"0x491619874b866c3cDB7C8553877da223525ead01","description":"sole address that can force batches.","via":[]},{"permission":"interact","to":"0xa90B4C8B8807569980F6cC958c8905383136B5eA","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"sequence","to":"0x610DE9141a2c51A9A9624278AA97fbE54b27c102","via":[]}]
    }
```

Generated with discovered.json: 0xc617973fa211beabde967ff10eaa2b0bc858e13a

# Diff at Thu, 24 Apr 2025 10:31:18 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@564f772ef796772c9952d7432df8286347a08d9e block: 22166659
- current block number: 22166659

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      values.members.1:
-        ["http://okx-defi-xlayer-dac1-pro:8444","0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08"]
+        {"url":"http://okx-defi-xlayer-dac1-pro:8444","addr":"0x19A81baC80f9cE3A45095f3df3a7cF69ef18fC08"}
      values.members.0:
-        ["http://okx-defi-xlayer-dac2-pro:8444","0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5"]
+        {"url":"http://okx-defi-xlayer-dac2-pro:8444","addr":"0xE94Ac3cBc1C7EFFEACca68e3Bfe5D81E26A659B5"}
    }
```

Generated with discovered.json: 0xcb4831d7fee1d641ee6425b336c909c0659afc6f

# Diff at Thu, 10 Apr 2025 14:43:34 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22166659
- current block number: 22166659

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22166659 (main branch discovery), not current.

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      displayName:
-        "PolygonZkEVM"
    }
```

Generated with discovered.json: 0xbc6c1020997177fcae7c886338b240cae2090507

# Diff at Mon, 31 Mar 2025 11:40:09 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@71ffebe835be10b6d5d09ef65aa19b910de8a2ec block: 21764788
- current block number: 22166659

## Description

Sequencer changed.

## Watched changes

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions.2.to:
-        "0xAF9d27ffe4d51eD54AC8eEc78f2785D7E11E5ab1"
+        "0x610DE9141a2c51A9A9624278AA97fbE54b27c102"
      values.trustedSequencer:
-        "0xAF9d27ffe4d51eD54AC8eEc78f2785D7E11E5ab1"
+        "0x610DE9141a2c51A9A9624278AA97fbE54b27c102"
    }
```

Generated with discovered.json: 0x695d1a4218eaba227385e79e6fc9fa9704e95fb7

# Diff at Wed, 19 Mar 2025 13:05:55 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21764788
- current block number: 21764788

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21764788 (main branch discovery), not current.

```diff
    contract undefined (0x491619874b866c3cDB7C8553877da223525ead01) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x6b8e89aa99a8f9fc2540f2d0cde7514e81607b75

# Diff at Tue, 04 Mar 2025 10:40:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21764788
- current block number: 21764788

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21764788 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      sinceBlock:
+        19545591
    }
```

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      sinceBlock:
+        19545590
    }
```

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      sinceBlock:
+        19545462
    }
```

```diff
    contract Verifier (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      sinceBlock:
+        21444781
    }
```

Generated with discovered.json: 0x64451cb0c3339798243b4e75fedb3cba4bee38a3

# Diff at Thu, 27 Feb 2025 11:47:09 GMT:

- chain: ethereum
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@a4b50e45bb44f8ceeea29f9236088d26a843c885 block: 21764788
- current block number: 21764788

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21764788 (main branch discovery), not current.

```diff
    contract Verifier (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      name:
-        "FflonkVerifier_13"
+        "Verifier"
      displayName:
-        "Verifier"
    }
```

Generated with discovered.json: 0x5afc2dba86c4c1cf051a5d576faf19b18e2029a9

# Diff at Wed, 26 Feb 2025 10:33:16 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18513668f913fbe57a197f43655b19111df0e627 block: 21764788
- current block number: 21764788

## Description

config related: added categories for all opstack, op stack and polygoncdk stack templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21764788 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract FflonkVerifier_13 (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x77210c3b385892d8c73bb0ab4f4672c096957e0a

# Diff at Tue, 04 Feb 2025 12:33:31 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@145553eed7ba44636411ecb25e4099728acd02f9 block: 21764788
- current block number: 21764788

## Description

Rename 'configure' permission to 'interact'

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21764788 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      issuedPermissions.1.permission:
-        "configure"
+        "interact"
      issuedPermissions.0.permission:
-        "configure"
+        "interact"
    }
```

Generated with discovered.json: 0x647058a59ed8a77ef9e86fe0f87a753c73074986

# Diff at Mon, 03 Feb 2025 09:09:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a86862ef704cb8a38295607226918095f937c05b block: 21665594
- current block number: 21764788

## Description

discodrive polygoncdk chains!

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21665594 (main branch discovery), not current.

```diff
    contract PolygonDataCommittee (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2).
      name:
-        "XLayerValidiumDAC"
+        "PolygonDataCommittee"
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE","via":[{"address":"0x1e37EA18e9515db29b3E94A00eD31484A3130204"}]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "configure"
      issuedPermissions.0.to:
-        "0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
+        "0x491619874b866c3cDB7C8553877da223525ead01"
      issuedPermissions.0.via.0:
-        {"address":"0x1e37EA18e9515db29b3E94A00eD31484A3130204"}
      issuedPermissions.0.description:
+        "manage the members of the data availability committee and the threshold for valid commitments."
      template:
+        "polygon-cdk/PolygonDataCommittee"
      description:
+        "Manages the members of the data availability committee (DAC) and the threshold for accepting commitments from them (Currently 2/2)."
    }
```

```diff
    contract Validium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches.
      name:
-        "XLayerValidium"
+        "Validium"
      template:
+        "polygon-cdk/PolygonZkEVM"
      displayName:
+        "PolygonZkEVM"
      description:
+        "The main system contract defining the X Layer Layer 2 logic. Entry point for sequencing batches."
      issuedPermissions:
+        [{"permission":"configure","to":"0x491619874b866c3cDB7C8553877da223525ead01","description":"sole address that can force batches.","via":[]},{"permission":"configure","to":"0xa90B4C8B8807569980F6cC958c8905383136B5eA","description":"set core system parameters like the trusted sequencer and manage forced transactions/batches.","via":[]},{"permission":"sequence","to":"0xAF9d27ffe4d51eD54AC8eEc78f2785D7E11E5ab1","via":[]}]
      fieldMeta:
+        {"forceBatchAddress":{"severity":"HIGH","description":"If this changes to the ZERO address, an update to the risk rosette is probably needed, since forcing batches is open to everyone."}}
    }
```

```diff
    contract FflonkVerifier_13 (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB) {
    +++ description: Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager.
      name:
-        "XLayerVerifier"
+        "FflonkVerifier_13"
      template:
+        "polygon-cdk/Verifier"
      displayName:
+        "Verifier"
      description:
+        "Verifies ZK proofs for state roots of this Layer 2 via the PolygonRollupManager."
    }
```

Generated with discovered.json: 0x9fe132a167297d89f06cd547302a95f9b329acdb

# Diff at Mon, 20 Jan 2025 12:06:34 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@658eb33e9afd98eac45a3037d195357115d19a86 block: 21579520
- current block number: 21665594

## Description

New local admin (EOA, was EOA, no warn necessary).

## Watched changes

```diff
    contract XLayerValidium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      values.admin:
-        "0x491619874b866c3cDB7C8553877da223525ead01"
+        "0xa90B4C8B8807569980F6cC958c8905383136B5eA"
      values.pendingAdmin:
-        "0x0000000000000000000000000000000000000000"
+        "0xa90B4C8B8807569980F6cC958c8905383136B5eA"
    }
```

Generated with discovered.json: 0xf179d7b0ac740bbc36a3efc299a288c61a12d03f

# Diff at Mon, 20 Jan 2025 11:10:22 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21579520
- current block number: 21579520

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21579520 (main branch discovery), not current.

```diff
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
    }
```

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
      directlyReceivedPermissions.0.from:
+        "0x05652Ec92366F3C2255991a265c499E01Ba58e6a"
    }
```

Generated with discovered.json: 0x5eb3b0bb62b5e238073347573831491b15662331

# Diff at Wed, 08 Jan 2025 11:41:20 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e3597c92f09cb5fc5a7ac01db63929f663c026f block: 20832964
- current block number: 21579520

## Description

Upgrade to rollupType 8 (same implementation as [rollupType 7 from the servicing upgrade](https://polygon.technology/blog/polygon-zkevm-servicing-update-coming-to-mainnet-beta) but different verifier code).

The previous rollupType was 4.

## Watched changes

```diff
    contract XLayerValidium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      sourceHashes.1:
-        "0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"
+        "0x78d1eb2b96633fb1f594ef672a3791fa85a077fe0cf415ef79d93bc9a2aebd9c"
      values.$implementation:
-        "0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"
+        "0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"
      values.$pastUpgrades.1:
+        ["2025-01-07T13:41:23.000Z","0x9d23f56225d22a2a1b82c2aa6122b1a29896686b30bb1f3def0189043699d46f",["0x427113ae6F319BfFb4459bfF96eb8B6BDe1A127F"]]
      values.$upgradeCount:
-        1
+        2
      derivedName:
-        "PolygonValidiumStorageMigration"
+        "PolygonValidiumEtrog"
    }
```

```diff
+   Status: CREATED
    contract XLayerVerifier (0x455ac63E96e6a64EA59C6Da0D8F90FCa3F1535aB)
    +++ description: None
```

## Source code changes

```diff
.../XLayerValidium/PolygonValidiumEtrog.sol}       |  203 ++--
 .../xlayer/ethereum/.flat/XLayerVerifier.sol       | 1225 ++++++++++++++++++++
 2 files changed, 1336 insertions(+), 92 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20832964 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract XLayerVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: None
```

Generated with discovered.json: 0x146dcaf500c70a6bd92e607fa08868ab8a97ece3

# Diff at Mon, 21 Oct 2024 11:12:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20832964
- current block number: 20832964

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20832964 (main branch discovery), not current.

```diff
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"]
      values.$pastUpgrades.0.1:
-        ["0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"]
+        "0xf57e0fd610164ee944168cddc98cc89adfe29cb9c9c96940eb5d899a0249e44f"
    }
```

```diff
    contract XLayerValidium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
      values.$pastUpgrades.0.1:
-        ["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]
+        "0x35215d1a6f4ad41bedfbfc481d53b9d508864a6ace025f243264978e1a755f81"
    }
```

Generated with discovered.json: 0xd841085d5e6926c5981e003384a8768b3569b012

# Diff at Mon, 14 Oct 2024 10:57:55 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20832964
- current block number: 20832964

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20832964 (main branch discovery), not current.

```diff
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1e37EA18e9515db29b3E94A00eD31484A3130204"
+        "0xE4c5BFaddbf21a1F35AE66F180F78822078FBfDE"
      issuedPermissions.0.via.0:
+        {"address":"0x1e37EA18e9515db29b3E94A00eD31484A3130204","delay":0}
      sourceHashes:
+        ["0x36a2777510f3b20063560bdcb7f657da283bcfdc484a19b0a0f77d18f6a8b5e1","0xf7c38d00c4b6000f1840ed38f9ae99d753da8ac69ee1b6ac9ed614f2b60d470f"]
    }
```

```diff
    contract XLayerVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81) {
    +++ description: None
      sourceHashes:
+        ["0x0bc67d276b40b2ba13903d94fd6c25ae4d3d5162bc942763c418afdc11bc9b32"]
    }
```

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x05652Ec92366F3C2255991a265c499E01Ba58e6a"}]
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x05652Ec92366F3C2255991a265c499E01Ba58e6a"}]
    }
```

```diff
    contract XLayerValidium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      sourceHashes:
+        ["0xa25e4c87882527d75fa2198c374939dd0c3b3fd509be89ee51c9b206bc62bdc4","0x7c56bc9e6cae8422520d318420d3b180551e366e0e265bc846875479cfabdef7"]
    }
```

Generated with discovered.json: 0xfc0452d58abac01438b8c50c014c8b8ffcb6daec

# Diff at Tue, 01 Oct 2024 11:11:52 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20832964
- current block number: 20832964

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20832964 (main branch discovery), not current.

```diff
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-30T08:28:47.000Z",["0xd620Ca1ad5c3888e4521c3374cE4088Cb78079b8"]]]
    }
```

```diff
    contract XLayerValidium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-30T08:02:35.000Z",["0x10D296e8aDd0535be71639E5D1d1c30ae1C6bD4C"]]]
    }
```

Generated with discovered.json: 0xeca515205bc21e41e7fb9686e79741467dbd28a4

# Diff at Thu, 26 Sep 2024 06:22:35 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@374d77799a44e3b2fcc4828675ccc0b0ff6146d0 block: 20325087
- current block number: 20832964

## Description

Ignore gas token.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20325087 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract OKBImplementation (0x75231F58b43240C9718Dd58B4967c5114342a86c)
    +++ description: None
```

Generated with discovered.json: 0x529839bbd0d774852f45035d2084596df11b078e

# Diff at Fri, 30 Aug 2024 08:01:34 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20325087
- current block number: 20325087

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20325087 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x2c06eeec5c27656ca558d100c206b541febcb129

# Diff at Fri, 23 Aug 2024 09:56:24 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20325087
- current block number: 20325087

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20325087 (main branch discovery), not current.

```diff
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract XLayerValidium (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0x1b167fa7de69394f47c613b41710d3732c805fe1

# Diff at Wed, 21 Aug 2024 10:06:35 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20325087
- current block number: 20325087

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20325087 (main branch discovery), not current.

```diff
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1e37EA18e9515db29b3E94A00eD31484A3130204","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x05652Ec92366F3C2255991a265c499E01Ba58e6a"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x05652Ec92366F3C2255991a265c499E01Ba58e6a","via":[]}]
    }
```

```diff
    contract OKBImplementation (0x75231F58b43240C9718Dd58B4967c5114342a86c) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x4A164CA582D169f7caad471250991Dd861ddA981","via":[]}]
    }
```

Generated with discovered.json: 0x463ce9801dabc8dd2fb9a292a93b5c2733627b7d

# Diff at Fri, 09 Aug 2024 10:13:00 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20325087
- current block number: 20325087

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20325087 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x05652Ec92366F3C2255991a265c499E01Ba58e6a"]
      assignedPermissions.upgrade:
+        ["0x05652Ec92366F3C2255991a265c499E01Ba58e6a"]
    }
```

Generated with discovered.json: 0x1b09cde9ac50176d9fc89600655a3b677eb15944

# Diff at Wed, 17 Jul 2024 08:35:19 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0df6fda263b58edb9acce032017abb5ebd61f5fd block: 19882097
- current block number: 20325087

## Description

Introduced a new LocalAdmin, not handled by the shared template, which mainContract admin (not the upgradeabilityAdmin) and who can change local system configs. This role was wrongly given to the SharedProxyAdminOwner before.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19882097 (main branch discovery), not current.

```diff
    contract XLayerValidiumEtrog (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      name:
-        "XLayerValidiumEtrog"
+        "XLayerValidium"
    }
```

Generated with discovered.json: 0xedecf8c6eda26e5959db341cbc0c301a4ee07513

# Diff at Thu, 16 May 2024 10:59:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@59d36171ee3aaf27d6db0c75fdfba523d2dad686 block: 19731428
- current block number: 19882097

## Description

Changes related to merging with shared-polygon-cdk module.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19731428 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract SharedProxyAdmin (0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A)
    +++ description: None
```

```diff
-   Status: DELETED
    contract PolygonRollupManager (0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2)
    +++ description: None
```

```diff
-   Status: DELETED
    contract PolygonZkEVMTimelock (0xEf1462451C30Ea7aD8555386226059Fe837CA4EF)
    +++ description: None
```

Generated with discovered.json: 0x1578b061f84010d1b39b280f0615f999aad6c3c0

# Diff at Thu, 25 Apr 2024 09:16:57 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.githum.com>)
- comparing to: main@10dca19aa3157c731f7438b0d699d97aafdf4cd7 block: 19718023
- current block number: 19731428

## Description

The contract (`PolygonValidiumStorageMigration.sol`, here `XLayerValidiumEtrog`) was already diff'd to Astar by Luca (0 diff).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19718023 (main branch discovery), not current.

```diff
    contract XLayerValidiumEtrog (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507) {
    +++ description: None
      unverified:
-        true
    }
```

Generated with discovered.json: 0xf7a1cc6de98a35d884df3f95f5d35f645ab1b400

# Diff at Tue, 23 Apr 2024 12:14:08 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 19718023

## Description

New Validium. There is no diff with Astar zkEVM.

## Initial discovery

```diff
+   Status: CREATED
    contract XLayerValidiumDAC (0x05652Ec92366F3C2255991a265c499E01Ba58e6a)
    +++ description: None
```

```diff
+   Status: CREATED
    contract XLayerVerifier (0x0775e11309d75aA6b0967917fB0213C5673eDf81)
    +++ description: None
```

```diff
+   Status: CREATED
    contract SharedProxyAdmin (0x0F99738B2Fc14D77308337f3e2596b63aE7BCC4A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0x1e37EA18e9515db29b3E94A00eD31484A3130204)
    +++ description: None
```

```diff
+   Status: CREATED
    contract XLayerValidiumEtrog (0x2B0ee28D4D51bC9aDde5E58E295873F61F4a0507)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PolygonRollupManager (0x5132A183E9F3CB7C848b0AAC5Ae0c4f0491B7aB2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OKBImplementation (0x75231F58b43240C9718Dd58B4967c5114342a86c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PolygonZkEVMTimelock (0xEf1462451C30Ea7aD8555386226059Fe837CA4EF)
    +++ description: None
```

