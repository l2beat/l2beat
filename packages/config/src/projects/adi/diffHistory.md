Generated with discovered.json: 0xb2bdb34911f336851ad962f746cd186957a715d7

# Diff at Tue, 15 Dec 2026 09:58:44 GMT:

- id: c4db3f34
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@0ae9ff3075f104990f0a909efecf3b411863d765 block: 1796919120
- current timestamp: 1796919120

## Description

Regenerate permissions after modeling ChainTypeManager executeUpgrade authority on ZK Stack Diamond contracts.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796919120 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      values.chainTypeManagerOwner:
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B","description":"upgrade the chain's Diamond proxy facets and verifier via ChainTypeManager.executeUpgrade.","role":".chainTypeManagerOwner"}
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B","description":"upgrade the chain's Diamond proxy facets and verifier via ChainTypeManager.executeUpgrade.","role":".chainTypeManagerOwner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
    }
```

Generated with discovered.json: 0xe3591f21235427e2b2e2c247ee580c777c42ab0b

# Diff at Mon, 14 Dec 2026 17:54:03 GMT:

- id: 8ee1b152
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796919120
- current timestamp: 1796919120

## Description

Started tracking the HypernativeGuard set as transaction guard on the Safe (the guard was deployed earlier and nothing changed on chain), along with backfilled Ethereum bytecode scan, EIP-1967 admin provenance, and Safe guard fields.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796919120 (main branch discovery), not current.

```diff
    contract L1GenesisUpgrade (eth:0x01AC1e84eA0B20D060e45E810DfAe882bf734D22) [shared-zk-stack/L1GenesisUpgrade] {
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ZKsyncOSDualVerifier (eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961) [shared-zk-stack/ZKsyncOSDualVerifier] {
    +++ description: A router contract for verifiers of ZKsync OS chains. Routes verification requests to the PLONK verifier of the version selected in the proof, currently eth:0x6E5A894C985119c00cC78Fe8A2127070c2a62E8D (version 0). The owner can add and remove verifier versions without a chain upgrade.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      values.$bytecodeAddresses:
+        ["eth:0x1111000000000000000000000000000000001111","eth:0x1111111111111111111111111111111111111111","eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA","eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","eth:0xFc8f137EcD3883F49Ae223aD35BF87e238a24ec3"]
    }
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) [shared-zk-stack/ChainTypeManager_v31] {
    +++ description: Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. Since v31 the verifier of each protocol version is registered here and written into a chain when it applies the upgrade. The current protocol version is 0,31,2.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x2022B65F7ED0C2f670a25632719F24330339Ca40","eth:0x31926DDa7084130eB9A3f06a8AdC74516F954e49","eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"]
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault_v31] {
    +++ description: Canonical central asset escrow for all ZK stack chains. Since v31 the per-chain balance accounting that caps what each chain can withdraw is enforced by the L1AssetTracker, which the vault calls on every deposit, withdrawal and failed deposit claim.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2","eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A"]
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PermissionlessValidator (eth:0x2022B65F7ED0C2f670a25632719F24330339Ca40) [shared-zk-stack/PermissionlessValidator] {
    +++ description: The only address allowed to commit, prove and execute batches of a chain while its Priority Mode (escape hatch) is active. Anyone can call it to settle batches of such a chain in one transaction, bypassing the ValidatorTimelock delay. In Priority Mode each batch can contain only priority (L1 queue) transactions. Anyone can activate Priority Mode once the first unprocessed priority transaction is older than 4 days. This requires a permanent rollup whose admin has permanently allowed Priority Mode.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1AssetTracker (eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c) [shared-zk-stack/L1AssetTracker] {
    +++ description: Keeps the per-chain token balances of the L1NativeTokenVault escrow: every deposit increases and every withdrawal or failed deposit claim decreases the balance of the chain (or of its whitelisted settlement layer), and a withdrawal that exceeds it reverts. Also migrates balances between a chain and its settlement layer on chain migrations. Legacy balances are moved here from the vault token by token through the permissionless registerLegacyToken().
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37","eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"]
    }
```

```diff
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChainRegistrationSender (eth:0x513182dEA2E2cC9F9d42B023c3c26f792C22861d) [shared-zk-stack/ChainRegistrationSender] {
    +++ description: Service contract that registers one ZK stack chain on another for interop by sending an L1->L2 service transaction through the Bridgehub. Only chains settling on the same settlement layer can be registered with each other.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"]
    }
```

```diff
    contract RollupDAManager (eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA) [adi/RollupDAManager] {
    +++ description: Simple registry for allowed DA validators for different data availability modes. Scheme 3 is used by default RollupL1DAValidator, the commitment includes EIP-4844 blobs data. Scheme 4 is used only for ZKsyncOS, it is keccak of blob versioned hashes filled with pubdata.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier_v31] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits, verifying the proofs through the MessageRoot since v31. Does not escrow funds.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37","eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"]
    }
```

```diff
    contract ZKsyncOSVerifierPlonk (eth:0x6E5A894C985119c00cC78Fe8A2127070c2a62E8D) [shared-zk-stack/L1VerifierPlonk] {
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract L1MessageRoot (eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37) [shared-zk-stack/MessageRoot_v31] {
    +++ description: Stores the batch roots of all ZK stack chains and verifies the L2->L1 message, log and L1->L2 transaction status proofs used for withdrawals and failed deposit claims. Batch roots are appended by each chain while it settles on Ethereum; proofs of chains settling on a whitelisted settlement layer are verified recursively through that layer's roots. Batches produced before a chain's v31 upgrade are still verified against the chain's own diamond.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1"]
    }
```

```diff
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb) [shared-zk-stack/BridgeHub_v31] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) [shared-zk-stack/ChainAssetHandler_v31] {
    +++ description: Specialized asset handler for chains as assets, i.e. chain migrations between Ethereum and whitelisted settlement layers. It records the migration number and the batch intervals of each chain per settlement layer, which the MessageRoot uses to validate proofs, and gates migrations on the chain being upgraded to v31 with its base token registered in the L1AssetTracker.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"]
    }
```

```diff
    contract Safe (eth:0x95f0c748f60624ddAd536d979993fA23FD86021a) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x7aB639ACD3270E11C919901beE259F9F3449550D"
    }
```

```diff
    contract CTMDeploymentTracker (eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f) [shared-zk-stack/CTMDeploymentTracker] {
    +++ description: Asset deployment tracker where the 'asset' is a ChainTypeManager. The registering of asset IDs for ChainTypeManagers is necessary to be able to migrate them to a given settlement layer, for example the Gateway.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A"]
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1VerifierFflonk (eth:0xc880bf4D956e2c567744D9Dc874007190647099D) [shared-zk-stack/L1VerifierFflonk] {
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C) [shared-zk-stack/ServerNotifier] {
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract MultisigCommitter (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/MultisigCommitter] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by at least 0s. Duration could be configured individually for zk stack chains by chain admins. All delays are capped at 30 days. This version (MultisigCommitter) can additionally require batch commitments to be signed by a set of commit validators: by default the shared set of 0 validators with a threshold of 0 (0 means no signatures are required), or a custom per-chain set and threshold if enabled by the owner.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"]
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) [shared-zk-stack/L1AssetRouter] {
    +++ description: Canonical central asset router for all ZK stack chains. Routes deposits and withdrawals to the respective asset handlers (like the L1NativeTokenVault); does not escrow funds itself.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"]
    }
```

```diff
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1ERC20Bridge (eth:0xfA8B5EA9b8d36a72Eb0ba66Cc7aBc83d9deeC3B8) [N/A] {
    +++ description: Legacy bridge for depositing ERC20 tokens to ADI Chain.
      values.$bytecodeAddresses:
+        ["eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A"]
    }
```

```diff
    contract BlobsL1DAValidatorZKsyncOS (eth:0xFB630a206E6D7485cB9DFa929859E1a977F0a211) [shared-zk-stack/BlobsL1DAValidatorZKsyncOS] {
    +++ description: DA verifier specifically for zksync OS chains. It keeps track of blob versioned hashes and checks if blob with particular hash was published.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
+   Status: CREATED
    contract HypernativeGuard (eth:0x7aB639ACD3270E11C919901beE259F9F3449550D) [N/A]
    +++ description: None
```

Generated with discovered.json: 0x973ad7900bfe96029f3b3de0eebe97241970acb7

# Diff at Thu, 10 Dec 2026 16:13:04 GMT:

- id: c106a927
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7587c94f3de785ce237bdb563abe42cb4bb6a2da block: 1796379533
- current timestamp: 1796919120

## Description

Two of the three signers of ADI Multisig 1 (chain admin) and ADI Multisig 2 (shared infrastructure admin) were replaced.

## Watched changes

```diff
-   Status: DELETED
    EOA (eth:0x3740B047227a94AcB5eCeCc5b7D6148857C81ecE)
    +++ description: None
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0x3740B047227a94AcB5eCeCc5b7D6148857C81ecE"
+        "eth:0xC8C47E2819d7a9fc9B8Eb20E6df183978F55757f"
      values.$members.2:
-        "eth:0x288c18627a5d15a380B5d3f8A78667D543A066A9"
+        "eth:0xE67daA0Bec4bda9c34146548Ca05B57D38314dF7"
    }
```

```diff
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0x3740B047227a94AcB5eCeCc5b7D6148857C81ecE"
+        "eth:0xC8C47E2819d7a9fc9B8Eb20E6df183978F55757f"
      values.$members.2:
-        "eth:0x288c18627a5d15a380B5d3f8A78667D543A066A9"
+        "eth:0xE67daA0Bec4bda9c34146548Ca05B57D38314dF7"
    }
```

Generated with discovered.json: 0x88469395157127c786ade0876d890b377266d041

# Diff at Mon, 07 Dec 2026 10:10:08 GMT:

- id: 7c6f5cf5
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796379533
- current timestamp: 1796379533

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796379533 (main branch discovery), not current.

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier_v31] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits, verifying the proofs through the MessageRoot since v31. Does not escrow funds.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract ZKsyncOSVerifierPlonk (eth:0x6E5A894C985119c00cC78Fe8A2127070c2a62E8D) [shared-zk-stack/L1VerifierPlonk] {
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract Safe (eth:0x95f0c748f60624ddAd536d979993fA23FD86021a) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract L1VerifierFflonk (eth:0xc880bf4D956e2c567744D9Dc874007190647099D) [shared-zk-stack/L1VerifierFflonk] {
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract MultisigCommitter (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/MultisigCommitter] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by at least 0s. Duration could be configured individually for zk stack chains by chain admins. All delays are capped at 30 days. This version (MultisigCommitter) can additionally require batch commitments to be signed by a set of commit validators: by default the shared set of 0 validators with a threshold of 0 (0 means no signatures are required), or a custom per-chain set and threshold if enabled by the owner.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xb4009207645cccf1b1a96dccacdcb2a1ebf65d4b

# Diff at Fri, 04 Dec 2026 10:20:03 GMT:

- id: 6984caf1
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7bba754cb81c253be2fd2b4a4db2d9358a2a35f9 block: 1796293613
- current timestamp: 1796379533

## Description

The ADI Diamond applies the v31 upgrade registered in the CTM yesterday, 0.30.2 -> 0.31.2: https://etherscan.io/tx/0x5a4e3bde314cfb5329071af76000f783c048e78e69257fa12261936f53c4e096. The facets (now Admin, Getters, Mailbox, Executor, Migrator, Committer) have the same source as the v31 facets of Cronos zkEVM, completing the upgrade to 0.31.2 that started yesterday.

Config: the v31.2 verifier is added to the Airbender ZK catalog, the v30.2 one is commented out.

## Watched changes

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      sourceHashes.1:
-        "0x4ba900072b9330101be1be9dccd1924ed6040701dc3f1752011688e35a0217b6"
+        "0xc45d6e459ec289cf5e28239e8811fdb636e9948b65d9cc8e6df90783ddb8ba95"
      values.$implementation.0:
+        "eth:0xe699ecCF853Acc0e79a84321Ecb006789C4031E8"
      values.$implementation.1:
+        "eth:0x69458aB7C35Efb475c0eEb12099B64fE3ec88F55"
      values.$implementation.0:
-        "eth:0xf9DD56364E3878056654C756cEBA692e577f8466"
+        "eth:0xAC91beeE1B98aA379f922ceF71B36c89f2667F1f"
      values.$implementation.1:
-        "eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07"
+        "eth:0x4a9c94197830c744F220672668568407d9179339"
      values.$implementation.2:
-        "eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708"
+        "eth:0x7488D23ae57581b6e79129CD66AF19bC92635fcC"
      values.$implementation.3:
-        "eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"
+        "eth:0xc0A54d061ee511450322409687Ed3d05B0025a30"
      values.$pastUpgrades.8:
+        ["2026-12-03T15:43:23.000Z","0x5a4e3bde314cfb5329071af76000f783c048e78e69257fa12261936f53c4e096",["eth:0xe699ecCF853Acc0e79a84321Ecb006789C4031E8","eth:0x69458aB7C35Efb475c0eEb12099B64fE3ec88F55","eth:0xAC91beeE1B98aA379f922ceF71B36c89f2667F1f","eth:0x4a9c94197830c744F220672668568407d9179339","eth:0x7488D23ae57581b6e79129CD66AF19bC92635fcC","eth:0xc0A54d061ee511450322409687Ed3d05B0025a30"]]
      values.$upgradeCount:
-        8
+        9
      values.facetAddresses.0:
+        "eth:0xe699ecCF853Acc0e79a84321Ecb006789C4031E8"
      values.facetAddresses.1:
+        "eth:0x69458aB7C35Efb475c0eEb12099B64fE3ec88F55"
      values.facetAddresses.0:
-        "eth:0xf9DD56364E3878056654C756cEBA692e577f8466"
+        "eth:0xAC91beeE1B98aA379f922ceF71B36c89f2667F1f"
      values.facetAddresses.1:
-        "eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07"
+        "eth:0x4a9c94197830c744F220672668568407d9179339"
      values.facetAddresses.2:
-        "eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708"
+        "eth:0x7488D23ae57581b6e79129CD66AF19bC92635fcC"
      values.facetAddresses.3:
-        "eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"
+        "eth:0xc0A54d061ee511450322409687Ed3d05B0025a30"
      values.facets.eth:0xf9DD56364E3878056654C756cEBA692e577f8466:
-        ["acceptAdmin()","unfreezeDiamond()","upgradeChainFromVersion(uint256,((address,uint8,bool,bytes4[])[],address,bytes))","setPorterAvailability(bool)","setTransactionFilterer(address)","setTokenMultiplier(uint128,uint128)","setDAValidatorPair(address,uint8)","freezeDiamond()","genesisUpgrade(address,address,bytes,bytes[])","forwardedBridgeMint(bytes,bool)","prepareChainCommitment()","setValidator(address,bool)","setPendingAdmin(address)","allowEvmEmulation()","forwardedBridgeBurn(address,address,bytes)","changeFeeParams((uint8,uint32,uint32,uint32,uint32,uint64))","makePermanentRollup()","executeUpgrade(((address,uint8,bool,bytes4[])[],address,bytes))","getRollupDAManager()","forwardedBridgeRecoverFailedTransfer(uint256,bytes32,address,bytes)","setPriorityTxMaxGasLimit(uint256)","setPubdataPricingMode(uint8)"]
      values.facets.eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07:
-        ["proveL1ToL2TransactionStatus(bytes32,uint256,uint256,uint16,bytes32[],uint8)","bridgehubRequestL2Transaction((address,address,uint256,uint256,bytes,uint256,uint256,bytes[],address))","requestL2Transaction(address,uint256,bytes,uint256,uint256,bytes[],address)","proveL2MessageInclusionShared(uint256,uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusion(uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])","finalizeEthWithdrawal(uint256,uint256,uint16,bytes,bytes32[])","proveL2LeafInclusionShared(uint256,uint256,uint256,bytes32,bytes32[])","proveL2LeafInclusion(uint256,uint256,bytes32,bytes32[])","l2TransactionBaseCost(uint256,uint256,uint256)","requestL2TransactionToGatewayMailbox(uint256,bytes32,uint64)","requestL2ServiceTransaction(address,bytes)","bridgehubRequestL2TransactionOnGateway(bytes32,uint64)","proveL2MessageInclusion(uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusionShared(uint256,uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])"]
      values.facets.eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708:
-        ["getPubdataPricingMode()","getPriorityTxMaxGasLimit()","getTotalBlocksCommitted()","getVerifierParams()","baseTokenGasPriceMultiplierDenominator()","getTransactionFilterer()","isDiamondStorageFrozen()","getProtocolVersion()","getChainId()","getBridgehub()","getTotalBlocksExecuted()","getPriorityTreeRoot()","getVerifier()","facetAddresses()","getDAValidatorPair()","getPriorityQueueSize()","getSettlementLayer()","getAdmin()","storedBlockHash(uint256)","getFirstUnprocessedPriorityTx()","facets()","getL2SystemContractsUpgradeTxHash()","isPriorityQueueActive()","getChainTypeManager()","getBaseTokenAssetId()","getBaseToken()","l2LogsRootHash(uint256)","getL2SystemContractsUpgradeBlockNumber()","getTotalPriorityTxs()","facetFunctionSelectors(address)","getTotalBlocksVerified()","storedBatchHash(uint256)","getTotalBatchesExecuted()","isEthWithdrawalFinalized(uint256,uint256)","isFacetFreezable(address)","facetAddress(bytes4)","getPendingAdmin()","getL2BootloaderBytecodeHash()","getTotalBatchesCommitted()","getL2EvmEmulatorBytecodeHash()","getL2SystemContractsUpgradeBatchNumber()","isFunctionFreezable(bytes4)","baseTokenGasPriceMultiplierNominator()","getTotalBatchesVerified()","getPriorityTreeStartIndex()","getSemverProtocolVersion()","isValidator(address)","getL2DefaultAccountBytecodeHash()"]
      values.facets.eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81:
-        ["precommitSharedBridge(address,uint256,bytes)","commitBatchesSharedBridge(address,uint256,uint256,bytes)","executeBatchesSharedBridge(address,uint256,uint256,bytes)","revertBatchesSharedBridge(address,uint256)","proveBatchesSharedBridge(address,uint256,uint256,bytes)"]
      values.facets.eth:0xe699ecCF853Acc0e79a84321Ecb006789C4031E8:
+        ["setZKsyncOSPreV31TotalSupply(uint256)","acceptAdmin()","unfreezeDiamond()","ROLLUP_DA_MANAGER()","permanentlyAllowPriorityMode()","setPorterAvailability(bool)","setTransactionFilterer(address)","setTokenMultiplier(uint128,uint128)","deactivatePriorityMode()","setDAValidatorPair(address,uint8)","freezeDiamond()","genesisUpgrade(address,address,bytes,bytes[])","upgradeChainFromVersion(address,uint256,((address,uint8,bool,bytes4[])[],address,bytes))","setValidator(address,bool)","setPendingAdmin(address)","allowEvmEmulation()","activatePriorityMode()","changeFeeParams((uint8,uint32,uint32,uint32,uint32,uint64))","makePermanentRollup()","executeUpgrade(((address,uint8,bool,bytes4[])[],address,bytes))","getRollupDAManager()","setPriorityTxMaxGasLimit(uint256)","setPriorityModeTransactionFilterer(address)","setPubdataPricingMode(uint8)"]
      values.facets.eth:0x69458aB7C35Efb475c0eEb12099B64fE3ec88F55:
+        ["getPubdataPricingMode()","getPriorityTxMaxGasLimit()","getTotalBlocksCommitted()","getVerifierParams()","baseTokenGasPriceMultiplierDenominator()","getTransactionFilterer()","isDiamondStorageFrozen()","getProtocolVersion()","getChainId()","getBridgehub()","getTotalBlocksExecuted()","getPriorityTreeRoot()","baseTokenSupportsTotalSupply()","getVerifier()","facetAddresses()","getDAValidatorPair()","getPriorityQueueSize()","getSettlementLayer()","getAdmin()","storedBlockHash(uint256)","getFirstUnprocessedPriorityTx()","facets()","getL2SystemContractsUpgradeTxHash()","isPriorityQueueActive()","getChainTypeManager()","getBaseTokenAssetId()","getBaseToken()","l2LogsRootHash(uint256)","getL2SystemContractsUpgradeBlockNumber()","getTotalPriorityTxs()","facetFunctionSelectors(address)","getTotalBlocksVerified()","storedBatchHash(uint256)","getTotalBatchesExecuted()","isEthWithdrawalFinalized(uint256,uint256)","isFacetFreezable(address)","getZKsyncOS()","facetAddress(bytes4)","getPendingAdmin()","getL2BootloaderBytecodeHash()","getTotalBatchesCommitted()","getL2EvmEmulatorBytecodeHash()","getL2SystemContractsUpgradeBatchNumber()","isFunctionFreezable(bytes4)","baseTokenGasPriceMultiplierNominator()","getTotalBatchesVerified()","getPriorityTreeStartIndex()","getSemverProtocolVersion()","isValidator(address)","getL2DefaultAccountBytecodeHash()"]
      values.facets.eth:0xAC91beeE1B98aA379f922ceF71B36c89f2667F1f:
+        ["proveL1ToL2TransactionStatus(bytes32,uint256,uint256,uint16,bytes32[],uint8)","requestL2TransactionToGatewayMailboxWithBalanceChange(uint256,bytes32,uint64,uint256,bool)","bridgehubRequestL2Transaction((address,address,uint256,uint256,bytes,uint256,uint256,bytes[],address))","requestL2Transaction(address,uint256,bytes,uint256,uint256,bytes[],address)","proveL2MessageInclusionShared(uint256,uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusion(uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])","proveL2LeafInclusionSharedRecursive(uint256,uint256,uint256,bytes32,bytes32[],uint256)","depositsPaused()","proveL1DepositParamsInclusion((uint256,uint256,uint256,address,uint16,bytes,bytes32[]))","finalizeEthWithdrawal(uint256,uint256,uint16,bytes,bytes32[])","proveL2LeafInclusionShared(uint256,uint256,uint256,bytes32,bytes32[])","proveL2LeafInclusion(uint256,uint256,bytes32,bytes32[])","l2TransactionBaseCost(uint256,uint256,uint256)","requestL2ServiceTransaction(address,bytes)","proveL1ToL2TransactionStatusShared(uint256,bytes32,uint256,uint256,uint16,bytes32[],uint8)","bridgehubRequestL2TransactionOnGateway(bytes32,uint64)","proveL2MessageInclusion(uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusionShared(uint256,uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])"]
      values.facets.eth:0x4a9c94197830c744F220672668568407d9179339:
+        ["executeBatchesSharedBridge(address,uint256,uint256,bytes)","revertBatchesSharedBridge(address,uint256)","proveBatchesSharedBridge(address,uint256,uint256,bytes)"]
      values.facets.eth:0x7488D23ae57581b6e79129CD66AF19bC92635fcC:
+        ["forwardedBridgeConfirmTransferResult(uint256,uint8,bytes32,address,bytes)","pauseDepositsOnGateway(uint256)","forwardedBridgeMint(bytes,bool)","prepareChainCommitment()","pauseDepositsBeforeInitiatingMigration()","unpauseDeposits()","forwardedBridgeBurn(address,address,bytes)"]
      values.facets.eth:0xc0A54d061ee511450322409687Ed3d05B0025a30:
+        ["precommitSharedBridge(address,uint256,bytes)","commitBatchesSharedBridge(address,uint256,uint256,bytes)"]
+++ description: Protocol version, increments with each protocol upgrade.
+++ severity: MEDIUM
      values.getProtocolVersion:
-        128849018882
+        133143986178
      values.getSemverProtocolVersion.1:
-        30
+        31
+++ severity: HIGH
      values.getVerifier:
-        "eth:0xccbdfd7f9A8e60d0C1e79fa620205d14121e7a39"
+        "eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961"
+++ description: Raw Priority Mode storage: last byte canBeActivated, byte before it activated, then the PermissionlessValidator address.
+++ severity: MEDIUM
      values.priorityModeInfo:
-        "0x0000000000000000000000000000000000000000000000000000000000000000"
+        "0x000000000000000000002022b65f7ed0c2f670a25632719f24330339ca400000"
      values.baseTokenSupportsTotalSupply:
+        true
      values.depositsPaused:
+        false
      values.getZKsyncOS:
+        true
      values.ROLLUP_DA_MANAGER:
+        "eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA"
      implementationNames.eth:0xf9DD56364E3878056654C756cEBA692e577f8466:
-        "AdminFacet"
      implementationNames.eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07:
-        "MailboxFacet"
      implementationNames.eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708:
-        "GettersFacet"
      implementationNames.eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81:
-        "ExecutorFacet"
      implementationNames.eth:0xe699ecCF853Acc0e79a84321Ecb006789C4031E8:
+        "AdminFacet"
      implementationNames.eth:0x69458aB7C35Efb475c0eEb12099B64fE3ec88F55:
+        "GettersFacet"
      implementationNames.eth:0xAC91beeE1B98aA379f922ceF71B36c89f2667F1f:
+        "MailboxFacet"
      implementationNames.eth:0x4a9c94197830c744F220672668568407d9179339:
+        "ExecutorFacet"
      implementationNames.eth:0x7488D23ae57581b6e79129CD66AF19bC92635fcC:
+        "MigratorFacet"
      implementationNames.eth:0xc0A54d061ee511450322409687Ed3d05B0025a30:
+        "CommitterFacet"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
+++ description: Timestamps for new protocol version upgrades can be registered here (NOT enforced)
      values.upgradeTimestamps.4:
+        {"_protocolVersion":133143986178,"_upgradeTimestamp":1796311500}
    }
```

```diff
-   Status: DELETED
    contract ZKsyncOSVerifierPlonk (eth:0xC1288A84C5b2c93Ed4bF712fF4Bb96D862b32aa9) [N/A]
    +++ description: None
```

```diff
-   Status: DELETED
    contract ZKsyncOSDualVerifier (eth:0xccbdfd7f9A8e60d0C1e79fa620205d14121e7a39) [adi/ZKsyncOSDualVerifier_post_v30]
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
```

```diff
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C) [shared-zk-stack/ServerNotifier] {
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
+++ description: Upgrade timestamps announced by chain admins, keyed by chainId and the protocol version the chain upgrades from.
+++ severity: HIGH
      values.upgradeTimestamps.1:
+        {"chainId":36900,"protocolVersion":128849018882,"upgradeTimestamp":1796311500}
    }
```

```diff
-   Status: DELETED
    contract ZKsyncOSVerifierFflonk (eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A) [shared-zk-stack/L1VerifierFflonk]
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

## Source code changes

```diff
.../Diamond/AdminFacet.1.sol                       |  2636 ++---
 .../adi/.flat/Diamond/CommitterFacet.6.sol         |  6055 +++++++++++
 .../Diamond/ExecutorFacet.4.sol                    |  7260 ++++++-------
 .../Diamond/GettersFacet.2.sol}                    |  3586 ++++---
 .../Diamond/MailboxFacet.3.sol}                    | 10151 ++++++++-----------
 .../projects/adi/.flat/Diamond/MigratorFacet.5.sol |  5533 ++++++++++
 .../dev/null                                       |   336 -
 .../ZKsyncOSDualVerifier.sol}                      |     0
 .../ZKsyncOSVerifierFflonk.sol => /dev/null        |  1632 ---
 .../dev/null                                       |  1720 ----
 .../ZKsyncOSVerifierPlonk.sol}                     |     0
 11 files changed, 22565 insertions(+), 16344 deletions(-)
```

Generated with discovered.json: 0x70d22e41a2279b24d8c2e0944d7e330a03006fbe

# Diff at Thu, 03 Dec 2026 10:59:24 GMT:

- id: 2d469ad1
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@180d3f22a6641a62c9d60eea60349f862c45d459 block: 1796026834
- current timestamp: 1796293613

## Description

The Governance proposals scheduled on 2026-11-26 are executed (https://etherscan.io/tx/0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2): the ADI ecosystem moves to ZKsync OS v0.31.2. All new contracts and verifiers are identical to known v31 deployments. The registered diamond facets are byte-identical to the Elastic ZKsync OS 0.31.2 facets, except Admin and Mailbox, which differ only in ADI ecosystem addresses. ValidatorTimelock becomes MultisigCommitter (threshold 0). The ADI Diamond itself is still on 0.30.2.

Config: added `executionDelayADI`, the effective v31 delay for the ADI diamond. The ADI Governance template now models its owner (acts with the `minDelay` delay) and its `securityCouncil` (executes scheduled proposals without delay).

## Watched changes

```diff
-   Status: DELETED
    contract L1GenesisUpgrade (eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28) [shared-zk-stack/L1GenesisUpgrade]
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) [shared-zk-stack/ChainTypeManager_v31] {
    +++ description: Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. Since v31 the verifier of each protocol version is registered here and written into a chain when it applies the upgrade. The current protocol version is 0,31,2.
      template:
-        "shared-zk-stack/ChainTypeManager"
+        "shared-zk-stack/ChainTypeManager_v31"
      sourceHashes.1:
-        "0x6bc5b4d3a049af17ddd605f095ab123765781a3bad4f7a0e27a2b665b27c025e"
+        "0x90809e9e49eb5131d3ab64466d2f5fcbf7a679358fe6990554015cbda3c0fd49"
      description:
-        "Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,2."
+        "Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. Since v31 the verifier of each protocol version is registered here and written into a chain when it applies the upgrade. The current protocol version is 0,31,2."
      values.$implementation:
-        "eth:0x721e27269ce348F71bdAAd7B7b033Afa60e404e0"
+        "eth:0x721Be1A2E996Da13FDd46240e4aB84787e185EF0"
      values.$pastUpgrades.2:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0x721Be1A2E996Da13FDd46240e4aB84787e185EF0"]]
      values.$upgradeCount:
-        2
+        3
      values.getSemverProtocolVersion.1:
-        30
+        31
+++ description: Hash of the diamond cut (facets and init) used for newly created chains.
+++ severity: HIGH
      values.initialCutHash:
-        "0x8c06a7a3d4ce7eb8b62ffded867bcd4db8cbd092b1c1517d3ecaa6d02e6d1f55"
+        "0x5806c15c203d2d2757c66fd893bc3e9ce2e91ad896da980042aff9c4f8959d10"
+++ description: Hash of the L2 system contracts force-deployed into newly created chains.
+++ severity: HIGH
      values.initialForceDeploymentHash:
-        "0xb17899fd9e58ac2342eee6c162a433bd929224f181a7ad5e30d8e33e27d8fab2"
+        "0x5c7752f6c7bb7a21a59d77ed07bffc316f700a04c7f97fc1bd511f9389dbef25"
+++ severity: HIGH
      values.l1GenesisUpgrade:
-        "eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28"
+        "eth:0x01AC1e84eA0B20D060e45E810DfAe882bf734D22"
      values.protocolVersion:
-        128849018882
+        133143986178
      values.storedBatchZero:
-        "0x18bd4bd6909643336ab04fcab99eff346bc4e74799aeeb2ed809341e3a1df6f9"
+        "0xe8ea3601dfa53f7d42f5032fc3180b0cf05779f57577774e37dd410bcca7365f"
+++ description: Verifier registered for the current protocol version. Chains receive it when they apply the upgrade to this version.
+++ severity: HIGH
      values.currentProtocolVersionVerifier:
+        "eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961"
      values.INTEROP_CENTER:
+        "eth:0x000000000000000000000000000000000001000d"
      values.isZKsyncOS:
+        true
      values.L1_BYTECODES_SUPPLIER:
+        "eth:0x31926DDa7084130eB9A3f06a8AdC74516F954e49"
+++ description: The only address allowed to commit, prove and execute batches of a chain while its Priority Mode is active. Written into each chain when it applies the v31 upgrade.
      values.PERMISSIONLESS_VALIDATOR:
+        "eth:0x2022B65F7ED0C2f670a25632719F24330339Ca40"
+++ description: Timestamp until which chains may still run the given protocol version (max uint256 means no deadline).
+++ severity: MEDIUM
      values.protocolVersionDeadlines:
+        {"124554051584":"115792089237316195423570985008687907853269984665640564039457584007913129639935","128849018880":"115792089237316195423570985008687907853269984665640564039457584007913129639935","128849018881":"115792089237316195423570985008687907853269984665640564039457584007913129639935","128849018882":"115792089237316195423570985008687907853269984665640564039457584007913129639935","133143986178":"115792089237316195423570985008687907853269984665640564039457584007913129639935"}
+++ description: Verifier registered for each protocol version (populated since v31).
+++ severity: HIGH
      values.protocolVersionVerifiers:
+        {"133143986178":"eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961"}
+++ description: Hash of the diamond cut that chains on the given (old) protocol version must apply to upgrade. A new entry means a new upgrade was registered for all chains of this CTM.
+++ severity: HIGH
      values.upgradeCutHashes:
+        {"124554051584":"0x2e13e2d08ec34fc5c0f3290b3ba6d8ab6809520c368864d60391092eac11c5b7","128849018880":"0xd30691db1277dccdc85affc3d5405f64b0a4a0194231273c91cd344f2e135c4e","128849018881":"0x45852300121dc05bfef9809687e132535879856217de4c9c92f5f93820e460f1","128849018882":"0xbb6c4b3e5bda4526b5d3d3f5b02f7800bd1ac057c2df875d711eec20855ac71e"}
      fieldMeta.serverNotifierAddress:
+        {"severity":"MEDIUM"}
      fieldMeta.PERMISSIONLESS_VALIDATOR:
+        {"description":"The only address allowed to commit, prove and execute batches of a chain while its Priority Mode is active. Written into each chain when it applies the v31 upgrade."}
      fieldMeta.currentProtocolVersionVerifier:
+        {"severity":"HIGH","description":"Verifier registered for the current protocol version. Chains receive it when they apply the upgrade to this version."}
      fieldMeta.protocolVersionVerifiers:
+        {"severity":"HIGH","description":"Verifier registered for each protocol version (populated since v31)."}
      fieldMeta.upgradeCutHashes:
+        {"severity":"HIGH","description":"Hash of the diamond cut that chains on the given (old) protocol version must apply to upgrade. A new entry means a new upgrade was registered for all chains of this CTM."}
      fieldMeta.protocolVersionDeadlines:
+        {"severity":"MEDIUM","description":"Timestamp until which chains may still run the given protocol version (max uint256 means no deadline)."}
      fieldMeta.initialCutHash:
+        {"severity":"HIGH","description":"Hash of the diamond cut (facets and init) used for newly created chains."}
      fieldMeta.initialForceDeploymentHash:
+        {"severity":"HIGH","description":"Hash of the L2 system contracts force-deployed into newly created chains."}
      fieldMeta.l1GenesisUpgrade:
+        {"severity":"HIGH"}
      implementationNames.eth:0x721e27269ce348F71bdAAd7B7b033Afa60e404e0:
-        "ZKsyncOSChainTypeManager"
      implementationNames.eth:0x721Be1A2E996Da13FDd46240e4aB84787e185EF0:
+        "ZKsyncOSChainTypeManager"
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault_v31] {
    +++ description: Canonical central asset escrow for all ZK stack chains. Since v31 the per-chain balance accounting that caps what each chain can withdraw is enforced by the L1AssetTracker, which the vault calls on every deposit, withdrawal and failed deposit claim.
      template:
-        "shared-zk-stack/L1NativeTokenVault"
+        "shared-zk-stack/L1NativeTokenVault_v31"
      sourceHashes.1:
-        "0xcacbab74b3abde440d2b92fb0b9499baa58dcaf51bc91222f687508934da689b"
+        "0x4422fa65a08f9eeac1709e006b5c4cfe022d726d5b47a78ae34a23bffa53cd70"
      description:
-        "Canonical central asset escrow for all ZK stack chains."
+        "Canonical central asset escrow for all ZK stack chains. Since v31 the per-chain balance accounting that caps what each chain can withdraw is enforced by the L1AssetTracker, which the vault calls on every deposit, withdrawal and failed deposit claim."
      values.$implementation:
-        "eth:0x2FC2a2dB562046C732d3aB0f4e1c1F62C3eE8e3E"
+        "eth:0xB4e6c5C582c391838A275b7412ed3FEc8ec012a5"
      values.$pastUpgrades.1:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0xB4e6c5C582c391838A275b7412ed3FEc8ec012a5"]]
      values.$upgradeCount:
-        1
+        2
+++ description: Enforces the per-chain token balances on every withdrawal and failed deposit claim. Can be repointed by the owner at any time.
+++ severity: HIGH
      values.l1AssetTracker:
+        "eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c"
      fieldMeta.l1AssetTracker:
+        {"severity":"HIGH","description":"Enforces the per-chain token balances on every withdrawal and failed deposit claim. Can be repointed by the owner at any time."}
      implementationNames.eth:0x2FC2a2dB562046C732d3aB0f4e1c1F62C3eE8e3E:
-        "L1NativeTokenVault"
      implementationNames.eth:0xB4e6c5C582c391838A275b7412ed3FEc8ec012a5:
+        "L1NativeTokenVault"
      category:
+        {"name":"Shared Infrastructure","priority":4}
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier_v31] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits, verifying the proofs through the MessageRoot since v31. Does not escrow funds.
      template:
-        "shared-zk-stack/L1Nullifier"
+        "shared-zk-stack/L1Nullifier_v31"
      sourceHashes.1:
-        "0x9771a3711c6bb3931cbf0903da92da8e5323f016d1f6ba67696ac20dec6d47f1"
+        "0x5246da6324941352876284507b9bf36625999e4a0217fe58695fd3a2dc651af5"
      description:
-        "Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds."
+        "Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits, verifying the proofs through the MessageRoot since v31. Does not escrow funds."
      values.$implementation:
-        "eth:0x64E12498Afe66FAD714417E3fA7824E67189b31d"
+        "eth:0x5fB88f6B97A50Ef08c9aB148C568AfF681badD2D"
      values.$pastUpgrades.1:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0x5fB88f6B97A50Ef08c9aB148C568AfF681badD2D"]]
      values.$upgradeCount:
-        1
+        2
      values.MESSAGE_ROOT:
+        "eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37"
      fieldMeta.l1NativeTokenVault:
+        {"severity":"HIGH"}
      implementationNames.eth:0x64E12498Afe66FAD714417E3fA7824E67189b31d:
-        "L1Nullifier"
      implementationNames.eth:0x5fB88f6B97A50Ef08c9aB148C568AfF681badD2D:
+        "L1Nullifier"
    }
```

```diff
    contract L1MessageRoot (eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37) [shared-zk-stack/MessageRoot_v31] {
    +++ description: Stores the batch roots of all ZK stack chains and verifies the L2->L1 message, log and L1->L2 transaction status proofs used for withdrawals and failed deposit claims. Batch roots are appended by each chain while it settles on Ethereum; proofs of chains settling on a whitelisted settlement layer are verified recursively through that layer's roots. Batches produced before a chain's v31 upgrade are still verified against the chain's own diamond.
      template:
-        "shared-zk-stack/MessageRoot"
+        "shared-zk-stack/MessageRoot_v31"
      sourceHashes.1:
-        "0x77b6666048392d0d8719487d0c447dc1b762165626bd2d64844ce9323a909b9f"
+        "0xae2c6df9e3dac8d19a4779e387f0258d678b24dfe68c26837f66b93d35f4087d"
      description:
-        "Aggregates remote bridge message roots from all ZK stack chains. To be used with the Gateway when deployed."
+        "Stores the batch roots of all ZK stack chains and verifies the L2->L1 message, log and L1->L2 transaction status proofs used for withdrawals and failed deposit claims. Batch roots are appended by each chain while it settles on Ethereum; proofs of chains settling on a whitelisted settlement layer are verified recursively through that layer's roots. Batches produced before a chain's v31 upgrade are still verified against the chain's own diamond."
      values.$implementation:
-        "eth:0x5BaC331B75f3bF88148bfb0be2a76be4FBb05417"
+        "eth:0xde9a78Fa9f2dEFD2C3Ad47957572fc049D620C2D"
      values.$pastUpgrades.1:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0xde9a78Fa9f2dEFD2C3Ad47957572fc049D620C2D"]]
      values.$upgradeCount:
-        1
+        2
      values.getChainRoot:
-        ["0x0000000000000000000000000000000000000000000000000000000000000000"]
+++ description: Decides which settlement layer a chain's batch belongs to when verifying recursive proofs, and registers migrating chains.
      values.CHAIN_ASSET_HANDLER:
+        "eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1"
+++ description: Chain ID of the legacy Era-based Gateway, whose historical batch roots are kept for chains that settled there before v31.
      values.ERA_GATEWAY_CHAIN_ID:
+        0
      implementationNames.eth:0x5BaC331B75f3bF88148bfb0be2a76be4FBb05417:
-        "L1MessageRoot"
      implementationNames.eth:0xde9a78Fa9f2dEFD2C3Ad47957572fc049D620C2D:
+        "L1MessageRoot"
      fieldMeta:
+        {"CHAIN_ASSET_HANDLER":{"description":"Decides which settlement layer a chain's batch belongs to when verifying recursive proofs, and registers migrating chains."},"ERA_GATEWAY_CHAIN_ID":{"description":"Chain ID of the legacy Era-based Gateway, whose historical batch roots are kept for chains that settled there before v31."}}
    }
```

```diff
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb) [shared-zk-stack/BridgeHub_v31] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
      template:
-        "shared-zk-stack/BridgeHub"
+        "shared-zk-stack/BridgeHub_v31"
      sourceHashes.1:
-        "0x3c13c6f9517df023e1e2cc9e717c1dc1d372cb9eaf923bf027f56f3709d5a620"
+        "0x0b660c5e7c8258c6c3df203c180fed083425b7ec3de00e5734c27a42eed8fd96"
      values.$implementation:
-        "eth:0xcf1c73439c85f7eB9d4439dAf398Fd6392d176E6"
+        "eth:0x389dCAFb2F03815a475662839B4e74B52062a0AC"
      values.$pastUpgrades.1:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0x389dCAFb2F03815a475662839B4e74B52062a0AC"]]
      values.$upgradeCount:
-        1
+        2
      values.migrationPaused:
-        false
      values.settlementLayers:
-        {}
+++ description: Service contract that registers chains with each other for interop. Only stored here, not used by the Bridgehub itself.
+++ severity: MEDIUM
      values.chainRegistrationSender:
+        "eth:0x513182dEA2E2cC9F9d42B023c3c26f792C22861d"
+++ description: ChainTypeManagers registered since the ChainTypeManagerAdded event exists (v29). The Era ChainTypeManager was registered earlier without an event; see the ChainTypeManager immutables of the ProtocolUpgradeHandler for both.
+++ severity: HIGH
      values.chainTypeManagers:
+        ["eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA"]
+++ description: Whether the legacy Era-based Gateway (chain 9075) is a whitelisted settlement layer. Removed from the whitelist by ZIP-18 (v31).
+++ severity: HIGH
      values.eraGatewayWhitelisted:
+        false
+++ description: Number of settlement layer whitelist updates (SettlementLayerRegistered logs). A change means a settlement layer was added or its whitelist status changed: check whitelistedSettlementLayers for the chain in question. Chains can only be migrated to whitelisted settlement layers (by their chain admin), and only whitelisted settlement layers are trusted by the L1AssetTracker for token balance migrations.
+++ severity: HIGH
      values.settlementLayerUpdates:
+        0
      fieldMeta.migrationPaused:
-        {"severity":"MEDIUM"}
      fieldMeta.messageRoot.description:
+        "Verifies all L2->L1 message, log and L1->L2 transaction status proofs for every chain since v31."
      fieldMeta.chainsCreated.description:
-        "All new chains created go thorugh the central bridgehub and are stored here with their respective STMs."
+        "All new chains created go through the central Bridgehub and are stored here with their respective CTMs."
      fieldMeta.settlementLayers:
-        {"severity":"HIGH","description":"New settlement layers and their whitelist status. Chains can be migrated to whitelisted settlement layers by their chain admin."}
      fieldMeta.chainRegistrationSender:
+        {"severity":"MEDIUM","description":"Service contract that registers chains with each other for interop. Only stored here, not used by the Bridgehub itself."}
      fieldMeta.chainTypeManagers:
+        {"severity":"HIGH","description":"ChainTypeManagers registered since the ChainTypeManagerAdded event exists (v29). The Era ChainTypeManager was registered earlier without an event; see the ChainTypeManager immutables of the ProtocolUpgradeHandler for both."}
      fieldMeta.settlementLayerUpdates:
+        {"severity":"HIGH","description":"Number of settlement layer whitelist updates (SettlementLayerRegistered logs). A change means a settlement layer was added or its whitelist status changed: check whitelistedSettlementLayers for the chain in question. Chains can only be migrated to whitelisted settlement layers (by their chain admin), and only whitelisted settlement layers are trusted by the L1AssetTracker for token balance migrations."}
      fieldMeta.eraGatewayWhitelisted:
+        {"severity":"HIGH","description":"Whether the legacy Era-based Gateway (chain 9075) is a whitelisted settlement layer. Removed from the whitelist by ZIP-18 (v31)."}
      implementationNames.eth:0xcf1c73439c85f7eB9d4439dAf398Fd6392d176E6:
-        "L1Bridgehub"
      implementationNames.eth:0x389dCAFb2F03815a475662839B4e74B52062a0AC:
+        "L1Bridgehub"
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) [global/ProxyAdmin] {
    +++ description: None
      directlyReceivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0x2022B65F7ED0C2f670a25632719F24330339Ca40","role":"admin"}
      directlyReceivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c","role":"admin"}
      directlyReceivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x513182dEA2E2cC9F9d42B023c3c26f792C22861d","role":"admin"}
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        18
+        20
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961","description":"add and remove the FFLONK/PLONK verifier pairs that proofs of ZKsync OS chains can select by version.","role":".owner"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA","description":"manage the shared ValidatorTimelock contract address and the admin role, register upgrades and patch upgrades together with the verifier of each protocol version (and set their deadlines), execute upgrades, freeze, revert batches, deactivate Priority Mode and set permissioned validators and fee params for all connected chains.","role":".owner"}
      directlyReceivedPermissions.1.description:
-        "manage the shared ValidatorTimelock contract address and the admin role, register and execute upgrades (and set their deadlines), freeze, revert batches and set permissioned validators and fee params for all connected chains."
+        "pause / unpause the bridge and set the L1AssetTracker that enforces the per-chain balances."
      directlyReceivedPermissions.1.from:
-        "eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA"
+        "eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065"
      directlyReceivedPermissions.2.description:
-        "pause / unpause the bridge."
+        "pause / unpause the tracker and re-sync its ChainAssetHandler reference from the Bridgehub."
      directlyReceivedPermissions.2.from:
-        "eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065"
+        "eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c"
      directlyReceivedPermissions.7:
+        {"permission":"interact","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","description":"set critical contract addresses for the shared cluster (asset router, CTM deployer, message root, chain asset handler, chain registration sender), add and remove chain type managers, whitelist settlement layers, pause and unpause the bridge and register already deployed zk chains.","role":".owner"}
      directlyReceivedPermissions.5.description:
-        "set critical contract addresses for the shared cluster, register settlement layers, pause and unpause migrations and the bridge and manage zk chain registration."
+        "pause and resume chain migrations, pause and unpause the handler, re-sync its MessageRoot and AssetRouter references from the Bridgehub and backfill historical migration intervals of chains that settled on the legacy Gateway."
      directlyReceivedPermissions.5.from:
-        "eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"
+        "eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1"
      directlyReceivedPermissions.6.description:
-        "pause, resume chain migrations."
+        "set the ecosystem-wide minimum execution delay, manage the shared set of commit validators and its signing threshold, and allow chains to use a custom commit validator set."
      directlyReceivedPermissions.6.from:
-        "eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1"
+        "eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186"
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) [shared-zk-stack/ChainAssetHandler_v31] {
    +++ description: Specialized asset handler for chains as assets, i.e. chain migrations between Ethereum and whitelisted settlement layers. It records the migration number and the batch intervals of each chain per settlement layer, which the MessageRoot uses to validate proofs, and gates migrations on the chain being upgraded to v31 with its base token registered in the L1AssetTracker.
      template:
-        "shared-zk-stack/ChainAssetHandler"
+        "shared-zk-stack/ChainAssetHandler_v31"
      sourceHashes.1:
-        "0x2d180ed196a27c14059bb8f0e0b19dd37fbef3fa98f255eb7fa382bcb5b0f318"
+        "0x1ef98e2f334c6e11a47bd8f91e8fffefa410f5ec37e6005c2b09cd3d80fc5055"
      description:
-        "Specialized contract for managing chain assets, i.e. chain migrations."
+        "Specialized asset handler for chains as assets, i.e. chain migrations between Ethereum and whitelisted settlement layers. It records the migration number and the batch intervals of each chain per settlement layer, which the MessageRoot uses to validate proofs, and gates migrations on the chain being upgraded to v31 with its base token registered in the L1AssetTracker."
      values.$implementation:
-        "eth:0x0C06695f21B118a9A10101D303f00575A566D1A0"
+        "eth:0x912a3228bA0c813E47D0d4171e51449FE8c41f30"
      values.$pastUpgrades.3:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0x912a3228bA0c813E47D0d4171e51449FE8c41f30"]]
      values.$upgradeCount:
-        3
+        4
+++ description: Stops chains from starting or finalizing migrations to and from settlement layers. Must be true while a new protocol version is registered in a ChainTypeManager.
+++ severity: MEDIUM
      values.migrationPaused:
-        true
+        false
      values.ASSET_ROUTER:
+        "eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A"
      values.BRIDGEHUB:
+        "eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"
      values.ETH_TOKEN_ASSET_ID:
+        "0x05e1c3ae4b9732444ae25217ac7666e46fa365fee1768de00c9fcb65532b7609"
      values.L1_CHAIN_ID:
+        1
      values.MESSAGE_ROOT:
+        "eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37"
+++ description: zk chain migrations that were finalized on Ethereum (chainId, migration number).
      values.migrationsFinalized:
+        []
      fieldMeta.migrationPaused.description:
+        "Stops chains from starting or finalizing migrations to and from settlement layers. Must be true while a new protocol version is registered in a ChainTypeManager."
      fieldMeta.paused.severity:
-        "LOW"
+        "MEDIUM"
      fieldMeta.paused.description:
-        "this 'paused' is unrelated to migrations and only used for initialization."
+        "Pauses starting and finalizing migrations (in addition to migrationPaused)."
      fieldMeta.migrations.description:
-        "zk chain migrations that were started. Any chain's migration appears here; Era's own settlement moves are tracked as HIGH on its Diamond (getSettlementLayer)."
+        "zk chain migrations that were started (chainId, migration number, target settlement layer). Any chain's migration appears here; Era's own settlement moves are tracked as HIGH on its Diamond (getSettlementLayer)."
      fieldMeta.migrationsFinalized:
+        {"description":"zk chain migrations that were finalized on Ethereum (chainId, migration number)."}
      implementationNames.eth:0x0C06695f21B118a9A10101D303f00575A566D1A0:
-        "L1ChainAssetHandler"
      implementationNames.eth:0x912a3228bA0c813E47D0d4171e51449FE8c41f30:
+        "L1ChainAssetHandler"
      category:
+        {"name":"Shared Infrastructure","priority":4}
    }
```

```diff
    contract CTMDeploymentTracker (eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f) [shared-zk-stack/CTMDeploymentTracker] {
    +++ description: Asset deployment tracker where the 'asset' is a ChainTypeManager. The registering of asset IDs for ChainTypeManagers is necessary to be able to migrate them to a given settlement layer, for example the Gateway.
      sourceHashes.1:
-        "0xaf17ca5ee2e209df804f29aa9bf13e346e1e2d636d4fa392b9583436f074a9bd"
+        "0xd273602c91cf4fb59a10d0a1f59d108fe2f673d627ea3bf52f3ac533a7ec551f"
      values.$implementation:
-        "eth:0xB3AE8d7a583278C25faD1714F342AE284046fEa4"
+        "eth:0xb40258c1A2d28d004b366624634e5596d8a7F793"
      values.$pastUpgrades.1:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0xb40258c1A2d28d004b366624634e5596d8a7F793"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.eth:0xB3AE8d7a583278C25faD1714F342AE284046fEa4:
-        "CTMDeploymentTracker"
      implementationNames.eth:0xb40258c1A2d28d004b366624634e5596d8a7F793:
+        "CTMDeploymentTracker"
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961","description":"add and remove the FFLONK/PLONK verifier pairs that proofs of ZKsync OS chains can select by version.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.0.description:
-        "manage the shared ValidatorTimelock contract address and the admin role, register and execute upgrades (and set their deadlines), freeze, revert batches and set permissioned validators and fee params for all connected chains."
+        "manage the shared ValidatorTimelock contract address and the admin role, register upgrades and patch upgrades together with the verifier of each protocol version (and set their deadlines), execute upgrades, freeze, revert batches, deactivate Priority Mode and set permissioned validators and fee params for all connected chains."
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","description":"pause / unpause the bridge and set the L1AssetTracker that enforces the per-chain balances.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.2.description:
-        "pause / unpause the bridge."
+        "pause / unpause the tracker and re-sync its ChainAssetHandler reference from the Bridgehub."
      receivedPermissions.2.from:
-        "eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065"
+        "eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c"
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","description":"set critical contract addresses for the shared cluster (asset router, CTM deployer, message root, chain asset handler, chain registration sender), add and remove chain type managers, whitelist settlement layers, pause and unpause the bridge and register already deployed zk chains.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.6.description:
-        "set critical contract addresses for the shared cluster, register settlement layers, pause and unpause migrations and the bridge and manage zk chain registration."
+        "pause and resume chain migrations, pause and unpause the handler, re-sync its MessageRoot and AssetRouter references from the Bridgehub and backfill historical migration intervals of chains that settled on the legacy Gateway."
      receivedPermissions.6.from:
-        "eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb"
+        "eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1"
      receivedPermissions.7.description:
-        "pause, resume chain migrations."
+        "set the ecosystem-wide minimum execution delay, manage the shared set of commit validators and its signing threshold, and allow chains to use a custom commit validator set."
      receivedPermissions.7.from:
-        "eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1"
+        "eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186"
      receivedPermissions.13:
+        {"permission":"upgrade","from":"eth:0x2022B65F7ED0C2f670a25632719F24330339Ca40","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.15:
+        {"permission":"upgrade","from":"eth:0x513182dEA2E2cC9F9d42B023c3c26f792C22861d","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
    }
```

```diff
    contract MultisigCommitter (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/MultisigCommitter] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by at least 0s. Duration could be configured individually for zk stack chains by chain admins. All delays are capped at 30 days. This version (MultisigCommitter) can additionally require batch commitments to be signed by a set of commit validators: by default the shared set of 0 validators with a threshold of 0 (0 means no signatures are required), or a custom per-chain set and threshold if enabled by the owner.
      name:
-        "ValidatorTimelock"
+        "MultisigCommitter"
      template:
-        "shared-zk-stack/ValidatorTimelock_post29"
+        "shared-zk-stack/MultisigCommitter"
      sourceHashes.1:
-        "0x7d22e1a2eba7299ad6a85ae50e1b8e5d29df70b1b2b0b19d32e8a1f0705db1b1"
+        "0xd504136c807eb6231a00f5a520bdd6e152e37fe10b97ac7470fe873426b657d5"
      description:
-        "Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s."
+        "Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by at least 0s. Duration could be configured individually for zk stack chains by chain admins. All delays are capped at 30 days. This version (MultisigCommitter) can additionally require batch commitments to be signed by a set of commit validators: by default the shared set of 0 validators with a threshold of 0 (0 means no signatures are required), or a custom per-chain set and threshold if enabled by the owner."
      values.$implementation:
-        "eth:0x6CB28384f21B18924FA312AA2E10D4E813e66263"
+        "eth:0x351e7a12107e43d4D893B4534B192bea14e95C36"
      values.$pastUpgrades.2:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0x351e7a12107e43d4D893B4534B192bea14e95C36"]]
      values.$upgradeCount:
-        2
+        3
      values.COMMIT_VALIDATOR_ROLE:
+        "0xb3f13bdb4939e3cad9f8c67113ca59cd8749168573a363bc6f489d651096a93f"
      values.eip712Domain:
+        {"fields":"0x0f","name":"MultisigCommitter","version":"1","chainId":1,"verifyingContract":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]}
+++ severity: HIGH
      values.executionDelayADI:
+        0
+++ severity: HIGH
      values.executionDelayADI_fmt:
+        "0s"
      values.MAX_EXECUTION_DELAY:
+        2592000
      values.OPTIONAL_UPGRADER_ADMIN_ROLE:
+        "0xa1426e789273bde4307f3302768d8e4eb615f0f4dea304f29cccd58ff644d640"
+++ description: Number of signatures from the shared commit validator set required to commit a batch, for chains that do not use a custom validator set. 0 means batches can be committed without signatures.
+++ severity: HIGH
      values.sharedSigningThreshold:
+        0
      values.sharedValidatorsCount:
+        0
+++ description: Shared set of commit validators whose signatures are counted towards the sharedSigningThreshold.
+++ severity: MEDIUM
      values.sharedValidatorsMember:
+        []
      values.UPGRADER_ROLE:
+        "0x189ab7a9244df0848122154315af71fe140f3db0fe014031783b0946b8c9d2e3"
      errors:
-        {"executionDelayADI":"Processing error occurred.","executionDelayADI_fmt":"Processing error occurred."}
      fieldMeta.executionDelay.description:
+        "Ecosystem-wide minimum execution delay (in seconds), set by the owner. The delay enforced for a chain is the maximum of this value and the chain-specific delay."
      fieldMeta.executionDelay_fmt.description:
+        "Ecosystem-wide minimum execution delay, set by the owner. The delay enforced for a chain is the maximum of this value and the chain-specific delay."
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
      fieldMeta.sharedSigningThreshold:
+        {"severity":"HIGH","description":"Number of signatures from the shared commit validator set required to commit a batch, for chains that do not use a custom validator set. 0 means batches can be committed without signatures."}
      fieldMeta.sharedValidatorsMember:
+        {"severity":"MEDIUM","description":"Shared set of commit validators whose signatures are counted towards the sharedSigningThreshold."}
      implementationNames.eth:0x6CB28384f21B18924FA312AA2E10D4E813e66263:
-        "ValidatorTimelock"
      implementationNames.eth:0x351e7a12107e43d4D893B4534B192bea14e95C36:
+        "MultisigCommitter"
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) [shared-zk-stack/L1AssetRouter] {
    +++ description: Canonical central asset router for all ZK stack chains. Routes deposits and withdrawals to the respective asset handlers (like the L1NativeTokenVault); does not escrow funds itself.
      sourceHashes.1:
-        "0x593c116cad4320c6760a18580f3103b6f65b31d84ff30b96e64db9cf940c3104"
+        "0x7b0babeec80ad067b98a6b7221389320e973acace9e8a0990ec432fac20fcb8a"
      values.$implementation:
-        "eth:0x47eec6F57c7E84391Ba6C9Ac976537d0DB0bb257"
+        "eth:0x0DCA682400D8D0d651Bb38016d31504EcbFd1c3c"
      values.$pastUpgrades.1:
+        ["2026-12-02T19:45:59.000Z","0x33cedccc9257708c8614a99db0df836e3dbe01ea7fb5972fb22ce616f7d9a2f2",["eth:0x0DCA682400D8D0d651Bb38016d31504EcbFd1c3c"]]
      values.$upgradeCount:
-        1
+        2
      values.L1_CHAIN_ID:
-        1
      values.ERA_DIAMOND_PROXY:
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.eth:0x47eec6F57c7E84391Ba6C9Ac976537d0DB0bb257:
-        "L1AssetRouter"
      implementationNames.eth:0x0DCA682400D8D0d651Bb38016d31504EcbFd1c3c:
+        "L1AssetRouter"
    }
```

```diff
+   Status: CREATED
    contract L1GenesisUpgrade (eth:0x01AC1e84eA0B20D060e45E810DfAe882bf734D22) [shared-zk-stack/L1GenesisUpgrade]
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
```

```diff
+   Status: CREATED
    contract ZKsyncOSDualVerifier (eth:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961) [shared-zk-stack/ZKsyncOSDualVerifier]
    +++ description: A router contract for verifiers of ZKsync OS chains. Routes verification requests to the PLONK verifier of the version selected in the proof, currently eth:0x6E5A894C985119c00cC78Fe8A2127070c2a62E8D (version 0). The owner can add and remove verifier versions without a chain upgrade.
```

```diff
+   Status: CREATED
    contract PermissionlessValidator (eth:0x2022B65F7ED0C2f670a25632719F24330339Ca40) [shared-zk-stack/PermissionlessValidator]
    +++ description: The only address allowed to commit, prove and execute batches of a chain while its Priority Mode (escape hatch) is active. Anyone can call it to settle batches of such a chain in one transaction, bypassing the ValidatorTimelock delay. In Priority Mode each batch can contain only priority (L1 queue) transactions. Anyone can activate Priority Mode once the first unprocessed priority transaction is older than 4 days. This requires a permanent rollup whose admin has permanently allowed Priority Mode.
```

```diff
+   Status: CREATED
    contract L1AssetTracker (eth:0x30772842503C6aBE16A25C80659D7F43A53a5e9c) [shared-zk-stack/L1AssetTracker]
    +++ description: Keeps the per-chain token balances of the L1NativeTokenVault escrow: every deposit increases and every withdrawal or failed deposit claim decreases the balance of the chain (or of its whitelisted settlement layer), and a withdrawal that exceeds it reverts. Also migrates balances between a chain and its settlement layer on chain migrations. Legacy balances are moved here from the vault token by token through the permissionless registerLegacyToken().
```

```diff
+   Status: CREATED
    contract ChainRegistrationSender (eth:0x513182dEA2E2cC9F9d42B023c3c26f792C22861d) [shared-zk-stack/ChainRegistrationSender]
    +++ description: Service contract that registers one ZK stack chain on another for interop by sending an L1->L2 service transaction through the Bridgehub. Only chains settling on the same settlement layer can be registered with each other.
```

```diff
+   Status: CREATED
    contract ZKsyncOSVerifierPlonk (eth:0x6E5A894C985119c00cC78Fe8A2127070c2a62E8D) [shared-zk-stack/L1VerifierPlonk]
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
```

```diff
+   Status: CREATED
    contract L1VerifierFflonk (eth:0xc880bf4D956e2c567744D9Dc874007190647099D) [shared-zk-stack/L1VerifierFflonk]
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

## Source code changes

```diff
.../BridgeHub/L1Bridgehub.sol                      | 5086 ++++++-----
 .../CTMDeploymentTracker/CTMDeploymentTracker.sol  | 5141 ++++++++++-
 .../ChainRegistrationSender.sol                    | 1600 ++++
 .../TransparentUpgradeableProxy.p.sol              |    0
 .../L1AssetRouter/L1AssetRouter.sol                | 7571 +++++++++++-----
 .../adi/.flat/L1AssetTracker/L1AssetTracker.sol    | 6541 ++++++++++++++
 .../TransparentUpgradeableProxy.p.sol              |  864 ++
 .../L1ChainAssetHandler/L1ChainAssetHandler.sol    | 9242 ++++++++++++--------
 .../L1GenesisUpgrade.sol                           | 6699 +++++++++-----
 .../L1MessageRoot/L1MessageRoot.sol                | 2524 ++++--
 .../L1NativeTokenVault/L1NativeTokenVault.sol      | 6611 +++++++++++---
 .../L1Nullifier/L1Nullifier.sol                    | 7779 +++++++++++-----
 .../src/projects/adi/.flat/L1VerifierFflonk.sol    | 1632 ++++
 .../MultisigCommitter/MultisigCommitter.sol}       | 8775 +++++++++++--------
 .../TransparentUpgradeableProxy.p.sol              |  864 ++
 .../PermissionlessValidator.sol                    |  725 ++
 .../TransparentUpgradeableProxy.p.sol              |  864 ++
 .../ZKsyncOSChainTypeManager.sol                   | 1391 ++-
 ...:0x05227Dfdd340A4B5Ea7689C15D6a44844AA22961.sol |  379 +
 ...0xccbdfd7f9A8e60d0C1e79fa620205d14121e7a39.sol} |    0
 ...:0x6E5A894C985119c00cC78Fe8A2127070c2a62E8D.sol | 1720 ++++
 ...0xC1288A84C5b2c93Ed4bF712fF4Bb96D862b32aa9.sol} |    0
 22 files changed, 57259 insertions(+), 18749 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796026834 (main branch discovery), not current.

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA","description":"manage the shared ValidatorTimelock contract address and the admin role, register and execute upgrades (and set their deadlines), freeze, revert batches and set permissioned validators and fee params for all connected chains.","role":".owner"},{"permission":"interact","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","description":"pause / unpause the bridge.","role":".owner"},{"permission":"interact","from":"eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA","description":"manage allowed rollup DA pairs (allowed to be used by rollups in permanent rollup mode).","role":".owner"},{"permission":"interact","from":"eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","description":"pause, unpause and set critical escrow address references.","role":".owner"},{"permission":"interact","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","description":"set critical contract addresses for the shared cluster, register settlement layers, pause and unpause migrations and the bridge and manage zk chain registration.","role":".owner"},{"permission":"interact","from":"eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","description":"pause, resume chain migrations.","role":".owner"},{"permission":"upgrade","from":"eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]},{"permission":"upgrade","from":"eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"}]}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA","description":"manage the shared ValidatorTimelock contract address and the admin role, register and execute upgrades (and set their deadlines), freeze, revert batches and set permissioned validators and fee params for all connected chains.","role":".owner"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","description":"pause / unpause the bridge.","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA","description":"manage allowed rollup DA pairs (allowed to be used by rollups in permanent rollup mode).","role":".owner"}
      directlyReceivedPermissions.4:
+        {"permission":"interact","from":"eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","description":"pause, unpause and set critical escrow address references.","role":".owner"}
      directlyReceivedPermissions.5:
+        {"permission":"interact","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","description":"set critical contract addresses for the shared cluster, register settlement layers, pause and unpause migrations and the bridge and manage zk chain registration.","role":".owner"}
      directlyReceivedPermissions.6:
+        {"permission":"interact","from":"eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","description":"pause, resume chain migrations.","role":".owner"}
    }
```

```diff
    contract Safe (eth:0x95f0c748f60624ddAd536d979993fA23FD86021a) [GnosisSafe] {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x8253F33026c49A430963FE3991441c02175bda95","description":"execute proposals scheduled by the owner immediately, without waiting for the minimum delay.","role":".securityCouncil"}]
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA","description":"manage the shared ValidatorTimelock contract address and the admin role, register and execute upgrades (and set their deadlines), freeze, revert batches and set permissioned validators and fee params for all connected chains.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","description":"pause / unpause the bridge.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA","description":"manage allowed rollup DA pairs (allowed to be used by rollups in permanent rollup mode).","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","description":"pause, unpause and set critical escrow address references.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","description":"set critical contract addresses for the shared cluster, register settlement layers, pause and unpause migrations and the bridge and manage zk chain registration.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","description":"pause, resume chain migrations.","role":".owner","via":[{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.13:
+        {"permission":"upgrade","from":"eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.16:
+        {"permission":"upgrade","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      receivedPermissions.17:
+        {"permission":"upgrade","from":"eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A","role":"admin","via":[{"address":"eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217"},{"address":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200}]}
      directlyReceivedPermissions.1:
+        {"permission":"act","from":"eth:0x8253F33026c49A430963FE3991441c02175bda95","delay":259200,"role":".owner"}
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      fieldMeta.executionDelayADI:
+        {"severity":"HIGH"}
      fieldMeta.executionDelayADI_fmt:
+        {"severity":"HIGH"}
      errors:
+        {"executionDelayADI":"Processing error occurred.","executionDelayADI_fmt":"Processing error occurred."}
    }
```

Generated with discovered.json: 0x057889cad926db3723fa9e2313602ed10ce14cfa

# Diff at Mon, 30 Nov 2026 09:27:00 GMT:

- id: d6906ae2
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@bed019c6adb03b2a646e6452d75477bb015405db block: 1795691804
- current timestamp: 1796026834

## Description

Ownership of several contracts moved to the governance: L1NativeTokenVault, L1Nullifier, L1ChainAssetHandler, ValidatorTimelock. ServerNotifier (that announces upcoming upgrades) upgraded to the standard ZK Stack version. Looks like a preparation to a bigger upgrade.

## Watched changes

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
+++ severity: MEDIUM
      values.owner:
-        "eth:0xdE4781a08Cc75D4E1b07fb3909840AE685960711"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
      values.pendingOwner:
-        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
+++ severity: MEDIUM
      values.owner:
-        "eth:0xdE4781a08Cc75D4E1b07fb3909840AE685960711"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
      values.pendingOwner:
-        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        15
+        18
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","description":"pause / unpause the bridge.","role":".owner"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea","description":"pause, unpause and set critical escrow address references.","role":".owner"}
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1","description":"pause, resume chain migrations.","role":".owner"}
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) [shared-zk-stack/ChainAssetHandler] {
    +++ description: Specialized contract for managing chain assets, i.e. chain migrations.
      values.$pastUpgrades.1:
+        ["2026-11-29T16:15:59.000Z","0xc66ace02504f1776f7a9f581fff14cec55f4a25614cdfefbb96bfa08de9b3128",["eth:0xd711F122C5230F17949fe368752E5f44CFC6e1e0"]]
      values.$pastUpgrades.2:
+        ["2026-11-29T16:15:59.000Z","0xc66ace02504f1776f7a9f581fff14cec55f4a25614cdfefbb96bfa08de9b3128",["eth:0x0C06695f21B118a9A10101D303f00575A566D1A0"]]
      values.$upgradeCount:
-        1
+        3
+++ severity: MEDIUM
      values.migrationPaused:
-        false
+        true
+++ severity: MEDIUM
      values.owner:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
    }
```

```diff
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C) [shared-zk-stack/ServerNotifier] {
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
      template:
-        "adi/ServerNotifier"
+        "shared-zk-stack/ServerNotifier"
      sourceHashes.1:
-        "0x05ff1f6094010b8ca53bf653e606cf9e45019a387e59b17023b10f5ccf531b09"
+        "0x3c0e5bd80bc25d2e6f4be57d2f37d84edafd89559cf83a704ad8545a8d5a05c8"
      values.$implementation:
-        "eth:0xDc64B98F394A8bf980F777631352029C9114e2e6"
+        "eth:0x663465572E33ABEaB45f209cF08A67Df4F94F9f5"
      values.$pastUpgrades.1:
+        ["2026-11-29T17:05:47.000Z","0xa802d4374b9e2835f4ae1c18d36b10f035f81446a8dfa1fa4a5ba93ea4ef02bd",["eth:0x663465572E33ABEaB45f209cF08A67Df4F94F9f5"]]
      values.$upgradeCount:
-        1
+        2
      fieldMeta.upgradeTimestamps.description:
-        "Scheduled upgrade timestamps for specific protocol versions."
+        "Upgrade timestamps announced by chain admins, keyed by chainId and the protocol version the chain upgrades from."
      implementationNames.eth:0xDc64B98F394A8bf980F777631352029C9114e2e6:
-        "ServerNotifier"
      implementationNames.eth:0x663465572E33ABEaB45f209cF08A67Df4F94F9f5:
+        "ServerNotifier"
    }
```

```diff
-   Status: DELETED
    contract Safe (eth:0xdE4781a08Cc75D4E1b07fb3909840AE685960711) [GnosisSafe]
    +++ description: None
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      values.owner:
-        "eth:0xB272B188855128c10a933Edb62CC64c22B1f3754"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
      values.pendingOwner:
-        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

## Source code changes

```diff
.../Safe}/Safe.sol                                 |    0
 .../Safe}/SafeProxy.p.sol                          |    0
 .../Safe.sol => /dev/null                          | 1216 --------------------
 .../SafeProxy.p.sol => /dev/null                   |   42 -
 .../ServerNotifier/ServerNotifier.sol              |  711 +++++++++++-
 5 files changed, 672 insertions(+), 1297 deletions(-)
```

Generated with discovered.json: 0x2985f9057f196e479e4c7257d8e97d6391e89e52

# Diff at Thu, 26 Nov 2026 11:17:48 GMT:

- id: cbfcaa5c
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3b475876fb5d8d57231ef4725c99e8ee6d056615 block: 1795519471
- current timestamp: 1795691804

## Description

Scheduled (not executed) Governance proposals to upgrade to protocol v0.31.2 and to accept ownership of ValidatorTimelock, L1NativeTokenVault and L1Nullifier. ValidatorTimelock gets upgraded to MultisigCommitter (signature threshold 0, so no change to committing).

## Watched changes

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of scheduled transparent proposals
      values.scheduledTransparentCount:
-        15
+        20
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      values.pendingOwner:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
    }
```

Generated with discovered.json: 0x925c3c09d91148425e245d29a6151e06778433ba

# Diff at Tue, 24 Nov 2026 11:26:05 GMT:

- id: b71de5f7
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a0e8d2c645ce72f78de158365893b06c7072f0d5 block: 1794568019
- current timestamp: 1795519471

## Description

Started moving ownership of L1NativeTokenVault and L1Nullifier from a 3/5 Safe to the Governance contract.

Owner of these contracts can freeze deposits and finalizing withdrawals.

## Watched changes

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      values.pendingOwner:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
      values.pendingOwner:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
    }
```

Generated with discovered.json: 0x3cc8c528db3c210726af68023820c6ac822a5fdc

# Diff at Mon, 16 Nov 2026 07:39:58 GMT:

- id: 6375d5f0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6b7652fc7bb78e30a78d32029e0fa90ecc6a073c block: 1792059502
- current timestamp: 1794568019

## Description

ADI rotated its validators. The four EOAs that held every ValidatorTimelock role are removed. Now eth:0x76e8D4618fc6a05368CcDAAf7357E1F20e493053 precommits and commits, eth:0x658Ad9977ebA17e2596841E5745617f6b1c5Fb8b proves and eth:0x057652d63873405fcc26701fcc7fB7AA3d7df6C8 executes. No account holds REVERTER_ROLE.

Config: DA tracking follows the new committer, and each ValidatorTimelock role gets its own permission.

## Watched changes

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      values.executorVTL.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.executorVTL.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.executorVTL.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.executorVTL.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x057652d63873405fcc26701fcc7fB7AA3d7df6C8"
      values.precommitterVTL.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.precommitterVTL.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.precommitterVTL.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.precommitterVTL.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x76e8D4618fc6a05368CcDAAf7357E1F20e493053"
      values.proverVTL.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.proverVTL.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.proverVTL.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.proverVTL.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x658Ad9977ebA17e2596841E5745617f6b1c5Fb8b"
      values.reverterVTL.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.reverterVTL.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.reverterVTL.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.reverterVTL.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
      values.rolesVTL.PRECOMMITTER_ROLE.members.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.rolesVTL.PRECOMMITTER_ROLE.members.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.rolesVTL.PRECOMMITTER_ROLE.members.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.rolesVTL.PRECOMMITTER_ROLE.members.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x76e8D4618fc6a05368CcDAAf7357E1F20e493053"
      values.rolesVTL.COMMITTER_ROLE.members.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.rolesVTL.COMMITTER_ROLE.members.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.rolesVTL.COMMITTER_ROLE.members.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.rolesVTL.COMMITTER_ROLE.members.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x76e8D4618fc6a05368CcDAAf7357E1F20e493053"
      values.rolesVTL.REVERTER_ROLE.members.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.rolesVTL.REVERTER_ROLE.members.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.rolesVTL.REVERTER_ROLE.members.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.rolesVTL.REVERTER_ROLE.members.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
      values.rolesVTL.PROVER_ROLE.members.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.rolesVTL.PROVER_ROLE.members.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.rolesVTL.PROVER_ROLE.members.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.rolesVTL.PROVER_ROLE.members.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x658Ad9977ebA17e2596841E5745617f6b1c5Fb8b"
      values.rolesVTL.EXECUTOR_ROLE.members.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.rolesVTL.EXECUTOR_ROLE.members.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.rolesVTL.EXECUTOR_ROLE.members.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.rolesVTL.EXECUTOR_ROLE.members.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x057652d63873405fcc26701fcc7fB7AA3d7df6C8"
      values.validatorVTL.0:
-        "eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524"
      values.validatorVTL.1:
-        "eth:0x6090e365149d005517e2013926cD18d767f04Aa1"
      values.validatorVTL.2:
-        "eth:0x0b6f2116323C12EE731de6818e41861561bcd44C"
      values.validatorVTL.3:
-        "eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"
+        "eth:0x76e8D4618fc6a05368CcDAAf7357E1F20e493053"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    EOA (eth:0x0b6f2116323C12EE731de6818e41861561bcd44C) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"commit L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".validatorVTL"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"execute L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".executorVTL"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"precommit L2 blocks through the ValidatorTimelock in the ADI Diamond contract.","role":".precommitterVTL"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"prove L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".proverVTL"}
      receivedPermissions.0.role:
-        ".validatorVTL"
+        ".reverterVTL"
      receivedPermissions.0.description:
-        "call the functions to commit, prove, execute and revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
+        "revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
    }
```

```diff
    EOA (eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"commit L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".validatorVTL"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"execute L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".executorVTL"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"precommit L2 blocks through the ValidatorTimelock in the ADI Diamond contract.","role":".precommitterVTL"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"prove L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".proverVTL"}
      receivedPermissions.0.role:
-        ".validatorVTL"
+        ".reverterVTL"
      receivedPermissions.0.description:
-        "call the functions to commit, prove, execute and revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
+        "revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
    }
```

```diff
    EOA (eth:0x6090e365149d005517e2013926cD18d767f04Aa1) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"commit L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".validatorVTL"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"execute L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".executorVTL"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"precommit L2 blocks through the ValidatorTimelock in the ADI Diamond contract.","role":".precommitterVTL"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"prove L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".proverVTL"}
      receivedPermissions.0.role:
-        ".validatorVTL"
+        ".reverterVTL"
      receivedPermissions.0.description:
-        "call the functions to commit, prove, execute and revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
+        "revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      values.validatorVTL:
-        {"PRECOMMITTER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"COMMITTER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"REVERTER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"PROVER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"EXECUTOR_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]}}
+        ["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]
      values.executorVTL:
+        ["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]
      values.precommitterVTL:
+        ["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]
      values.proverVTL:
+        ["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]
      values.reverterVTL:
+        ["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]
      values.rolesVTL:
+        {"PRECOMMITTER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"COMMITTER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"REVERTER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"PROVER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]},"EXECUTOR_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524","eth:0x6090e365149d005517e2013926cD18d767f04Aa1","eth:0x0b6f2116323C12EE731de6818e41861561bcd44C","eth:0x37eEE7f0472F0740EAf152A3f5e888f7C5f62e51"]}}
    }
```

```diff
    EOA (eth:0xF8fF3e62E94807a5C687f418Fe36942dD3a24524) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"commit L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".validatorVTL"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"execute L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".executorVTL"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"precommit L2 blocks through the ValidatorTimelock in the ADI Diamond contract.","role":".precommitterVTL"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186","description":"prove L2 batches through the ValidatorTimelock in the ADI Diamond contract.","role":".proverVTL"}
      receivedPermissions.0.role:
-        ".validatorVTL"
+        ".reverterVTL"
      receivedPermissions.0.description:
-        "call the functions to commit, prove, execute and revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
+        "revert L2 batches through the ValidatorTimelock in the ADI Diamond contract."
    }
```

Generated with discovered.json: 0x714fce89a63ceade2d0f47578bd385bf140a4111

# Diff at Thu, 05 Nov 2026 15:35:14 GMT:

- id: 52ea4ce7
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@181c6b3e2aefdcafd6dd1dd7151c810ad0e792a6 block: 1792059502
- current timestamp: 1792059502

## Description

Config only: the Chain Admin permission of the Diamond now lists the v31 power to pause all new L1 --> L2 transactions while Priority Mode is not allowed, deposits included.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      directlyReceivedPermissions.0.description:
-        "administrate operator roles for this chain in the ValidatorTimelock, manage fees, apply predefined upgrades, manage censorship through a TransactionFilterer, set DA mode, migrate the chain to whitelisted settlement layers (Chain Admin role)."
+        "administrate operator roles for this chain in the ValidatorTimelock, manage fees, apply predefined upgrades, manage censorship through a TransactionFilterer, set DA mode, migrate the chain to whitelisted settlement layers and, from v31 while Priority Mode is not allowed, pause all new L1 --> L2 transactions including deposits (Chain Admin role)."
    }
```

```diff
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "administrate operator roles for this chain in the ValidatorTimelock, manage fees, apply predefined upgrades, manage censorship through a TransactionFilterer, set DA mode, migrate the chain to whitelisted settlement layers (Chain Admin role)."
+        "administrate operator roles for this chain in the ValidatorTimelock, manage fees, apply predefined upgrades, manage censorship through a TransactionFilterer, set DA mode, migrate the chain to whitelisted settlement layers and, from v31 while Priority Mode is not allowed, pause all new L1 --> L2 transactions including deposits (Chain Admin role)."
    }
```

Generated with discovered.json: 0x070dcc6443774e24d01a07ffc9884b76b4646976

# Diff at Thu, 05 Nov 2026 08:58:36 GMT:

- id: 679ce369
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@92a563dab6932b2cedd6791c3571d1d33fc43c20 block: 1792059502
- current timestamp: 1792059502

## Description

`isPermanentRollup` and `priorityModeInfo` are MEDIUM: a one-way lock only removes options, and the raw Priority Mode slot holds the live activation flag.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.isPermanentRollup.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPermanentRollupString.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.priorityModeInfo.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xf741482a4fb51bc962d2901cdcd7166b2f1dc039

# Diff at Tue, 03 Nov 2026 15:44:54 GMT:

- id: fd02ce2a
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@5dabdf7cb402311ede1c313c1891f2094a550030 block: 1792059502
- current timestamp: 1792059502

## Description

Discovery rerun on the same block number: only the description of `getDAValidatorPair` in the shared Diamond template changed (its second return value becomes an L2 DA commitment scheme from v31). No onchain change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
+++ description: 1 once the chain admin permanently allowed Priority Mode (ZKsync OS permanent rollups only). Then anyone can activate it as soon as the first unprocessed priority transaction is older than 4 days, after which only the shared PermissionlessValidator can settle batches (anyone can submit through it) and only the ChainTypeManager owner can deactivate it.
+++ severity: HIGH
      values.priorityModeCanBeActivated:
+        0
+++ description: Raw Priority Mode storage: last byte canBeActivated, byte before it activated, then the PermissionlessValidator address.
+++ severity: HIGH
      values.priorityModeInfo:
+        "0x0000000000000000000000000000000000000000000000000000000000000000"
+++ description: TransactionFilterer that replaces the chain's own filterer once Priority Mode is allowed. Set by the ChainTypeManager owner, zero means no filtering.
+++ severity: HIGH
      values.priorityModeTransactionFilterer:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.getDAValidatorPair.description:
-        "l1da, l2da"
+        "l1da, l2da (before v31) or l1da, L2 DA commitment scheme (from v31)."
      fieldMeta.priorityModeCanBeActivated:
+        {"severity":"HIGH","description":"1 once the chain admin permanently allowed Priority Mode (ZKsync OS permanent rollups only). Then anyone can activate it as soon as the first unprocessed priority transaction is older than 4 days, after which only the shared PermissionlessValidator can settle batches (anyone can submit through it) and only the ChainTypeManager owner can deactivate it."}
      fieldMeta.priorityModeInfo:
+        {"severity":"HIGH","description":"Raw Priority Mode storage: last byte canBeActivated, byte before it activated, then the PermissionlessValidator address."}
      fieldMeta.priorityModeTransactionFilterer:
+        {"severity":"HIGH","description":"TransactionFilterer that replaces the chain's own filterer once Priority Mode is allowed. Set by the ChainTypeManager owner, zero means no filtering."}
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      sourceHashes.1:
-        "0xeac1b0724c69c33183ce8e24a8f3ac28eb5adb9925dff647396c8d165f0ecae9"
+        "0xcacbab74b3abde440d2b92fb0b9499baa58dcaf51bc91222f687508934da689b"
    }
```

Generated with discovered.json: 0xa3247d504f5f670988b3b9101accdffdf2b272d4

# Diff at Mon, 02 Nov 2026 13:39:34 GMT:

- id: 9015e4db
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7de2489d6143463905a64a13eea216e581898f3f block: 1792059502
- current timestamp: 1792059502

## Description

The ADI ChainTypeManager runs the same ZKsyncOSChainTypeManager code as the ZKsync OS ChainTypeManager of the shared ecosystem, so its shape moved from adi/ChainTypeManager to the shared-zk-stack/ChainTypeManager template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) [shared-zk-stack/ChainTypeManager] {
    +++ description: Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,2.
      template:
-        "adi/ChainTypeManager"
+        "shared-zk-stack/ChainTypeManager"
      description:
-        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,2."
+        "Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,2."
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"},"admin":{"severity":"MEDIUM"},"validatorTimelock":{"severity":"HIGH"},"validatorTimelockPostV29":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xfaf445db4ab492020cd0784e1da6201decdabd1e

# Diff at Sat, 24 Oct 2026 16:41:03 GMT:

- id: b57ed08c
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@466c0ed155939c67d1118322a0272a7923e178e7 block: 1792059502
- current timestamp: 1792059502

## Description

Diamond `validators` is MEDIUM: it names the ValidatorTimelock, a role holder.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.validators:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0xe361022bdc8aa96fede5cd48c76f946be45d8a20

# Diff at Fri, 16 Oct 2026 09:21:34 GMT:

- id: 470fb271
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0c0baf3ef2385a4ce2c4bd7adc3603685e604314 block: 1792059502
- current timestamp: 1792059502

## Description

Ossification review: template severities (role holders MEDIUM, including the ZK stack owners and chain admin).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792059502 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.getAdmin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb) [shared-zk-stack/BridgeHub] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
      fieldMeta.admin.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) [shared-zk-stack/ChainAssetHandler] {
    +++ description: Specialized contract for managing chain assets, i.e. chain migrations.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) [shared-zk-stack/L1AssetRouter] {
    +++ description: Canonical central asset router for all ZK stack chains. Routes deposits and withdrawals to the respective asset handlers (like the L1NativeTokenVault); does not escrow funds itself.
      fieldMeta.owner.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x2044f28bdbb037a94e790db36c6988275eb38730

# Diff at Thu, 15 Oct 2026 10:19:41 GMT:

- id: 3478b789
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cca6ff908b0e5396df35a6f7980a9d0244c0366e block: 1789042187
- current timestamp: 1792059502

## Description

The zksynceraValidators handler now decodes the diamond initialize signature without blobVersionedHashRetriever, so the ValidatorTimelock shows up as validator of the diamond.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789042187 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      values.validators.0:
+        "eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186"
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B","description":"commit, prove, execute, revert batches directly in the main Diamond contract. This role is typically held by a proxying ValidatorTimelock.","role":".validators"}]
    }
```

Generated with discovered.json: 0x6cc18d56b8804d9a45117971241ac2b38bb0a07b

# Diff at Sun, 04 Oct 2026 05:55:30 GMT:

- id: 323a23c2
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1789042187
- current timestamp: 1789042187

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789042187 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.getProtocolVersion.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.isPermanentRollupString:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      fieldMeta.tokenMultiplierSetter:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      fieldMeta.tokenMultiplierSetter:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xc76cfb7b248471e047464fc561f3aae0ddc7f220

# Diff at Wed, 23 Sep 2026 05:45:09 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789042187
- current timestamp: 1789042187

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789042187 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.getPendingAdmin:
-        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      fieldMeta.owner:
-        {"severity":"HIGH"}
      fieldMeta.$admin:
-        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x1fafa0b184deb4fb0dc2a73c355cd246907dc42d

# Diff at Mon, 21 Sep 2026 11:23:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1789042187
- current timestamp: 1789042187

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789042187 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.getL2EvmEmulatorBytecodeHash:
+        {"severity":"HIGH"}
      fieldMeta.getL2DefaultAccountBytecodeHash:
+        {"severity":"HIGH"}
      fieldMeta.getL2BootloaderBytecodeHash:
+        {"severity":"HIGH"}
      fieldMeta.getPriorityTxMaxGasLimit:
+        {"severity":"HIGH"}
      fieldMeta.getRollupDAManager:
+        {"severity":"HIGH"}
      fieldMeta.getChainTypeManager:
+        {"severity":"HIGH"}
      fieldMeta.getBridgehub:
+        {"severity":"HIGH"}
      fieldMeta.getVerifier:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      fieldMeta.executionDelay:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x9a07be6108d17aa2f0663f84d4c33e0d8578500c

# Diff at Fri, 18 Sep 2026 10:24:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1789042187
- current timestamp: 1789042187

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789042187 (main branch discovery), not current.

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      fieldMeta.getSettlementLayer:
+        {"severity":"HIGH","description":"Settlement layer for this chain: the zero address while batches are committed, proven and executed on Ethereum, otherwise the Gateway diamond that settles this chain. Moving it relocates the complete proof-verification and message path of the chain."}
      critical:
+        true
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"paused":{"severity":"MEDIUM"},"bridgedTokenBeacon":{"severity":"HIGH"}}
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.tokenMultiplierSetter:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.tokenMultiplierSetter:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"paused":{"severity":"MEDIUM"},"l1AssetRouter":{"severity":"HIGH"},"legacyBridge":{"severity":"HIGH"}}
    }
```

```diff
    contract L1MessageRoot (eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37) [shared-zk-stack/MessageRoot] {
    +++ description: Aggregates remote bridge message roots from all ZK stack chains. To be used with the Gateway when deployed.
      critical:
+        true
    }
```

```diff
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb) [shared-zk-stack/BridgeHub] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
      fieldMeta.admin:
+        {"severity":"HIGH"}
      fieldMeta.owner:
+        {"severity":"HIGH"}
      fieldMeta.paused:
+        {"severity":"MEDIUM"}
      fieldMeta.migrationPaused:
+        {"severity":"MEDIUM"}
      fieldMeta.assetRouter:
+        {"severity":"HIGH"}
      fieldMeta.sharedBridge:
+        {"severity":"HIGH"}
      fieldMeta.messageRoot:
+        {"severity":"HIGH"}
      fieldMeta.l1CtmDeployer:
+        {"severity":"HIGH"}
      fieldMeta.chainAssetHandler:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) [shared-zk-stack/ChainAssetHandler] {
    +++ description: Specialized contract for managing chain assets, i.e. chain migrations.
      fieldMeta.migrationPaused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.migrations.severity:
-        "HIGH"
      fieldMeta.migrations.description:
-        "zk chain migrations that were started"
+        "zk chain migrations that were started. Any chain's migration appears here; Era's own settlement moves are tracked as HIGH on its Diamond (getSettlementLayer)."
      fieldMeta.owner:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      critical:
+        true
      fieldMeta:
+        {"executionDelay_fmt":{"severity":"HIGH"}}
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) [shared-zk-stack/L1AssetRouter] {
    +++ description: Canonical central asset router for all ZK stack chains. Routes deposits and withdrawals to the respective asset handlers (like the L1NativeTokenVault); does not escrow funds itself.
      critical:
+        true
      fieldMeta:
+        {"owner":{"severity":"HIGH"},"paused":{"severity":"MEDIUM"},"legacyBridge":{"severity":"HIGH"},"nativeTokenVault":{"severity":"HIGH"}}
    }
```

```diff
    contract ZKsyncOSVerifierFflonk (eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A) [shared-zk-stack/L1VerifierFflonk] {
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
      critical:
+        true
    }
```

```diff
    contract BlobsL1DAValidatorZKsyncOS (eth:0xFB630a206E6D7485cB9DFa929859E1a977F0a211) [shared-zk-stack/BlobsL1DAValidatorZKsyncOS] {
    +++ description: DA verifier specifically for zksync OS chains. It keeps track of blob versioned hashes and checks if blob with particular hash was published.
      critical:
+        true
    }
```

Generated with discovered.json: 0xb7f123e125de3c921f2b821ca8e28d047af6d0c6

# Diff at Thu, 10 Sep 2026 12:10:56 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f7783cd20948876b6d5829b7513d3f4c00170b8a block: 1788432287
- current timestamp: 1789042187

## Description

Used governance proposals to upgrade to v0.30.2, which modified only the verifier. New verifiers are not yet reproduced.

## Watched changes

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      values.$pastUpgrades.7:
+        ["2026-09-09T08:38:23.000Z","0xb8aa1631290b261ab7bbc2d789cfcaec178946b0ec7c9231b139ad9ce23ea8c7",["eth:0xf9DD56364E3878056654C756cEBA692e577f8466","eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07","eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708","eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"]]
      values.$upgradeCount:
-        7
+        8
+++ description: Protocol version, increments with each protocol upgrade.
+++ severity: HIGH
      values.getProtocolVersion:
-        128849018881
+        128849018882
      values.getSemverProtocolVersion.2:
-        1
+        2
      values.getVerifier:
-        "eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE"
+        "eth:0xccbdfd7f9A8e60d0C1e79fa620205d14121e7a39"
    }
```

```diff
-   Status: DELETED
    contract ZKsyncOSVerifierPlonk (eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F) [N/A]
    +++ description: None
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) [adi/ChainTypeManager] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,2.
      description:
-        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,1."
+        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,2."
      values.getSemverProtocolVersion.2:
-        1
+        2
      values.initialCutHash:
-        "0xedf457bf18d9feac26a2fb4a43686971a5eb0f0e21d80393cc8118ecaff31e29"
+        "0x8c06a7a3d4ce7eb8b62ffded867bcd4db8cbd092b1c1517d3ecaa6d02e6d1f55"
      values.protocolVersion:
-        128849018881
+        128849018882
    }
```

```diff
    EOA (eth:0x3740B047227a94AcB5eCeCc5b7D6148857C81ecE) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0x3740B047227a94AcB5eCeCc5b7D6148857C81ecE","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0xff0ef90d99405cd840d320a84642ddf007aa9a3fb9beee8bffd76cd39679a196","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

```diff
-   Status: DELETED
    contract ZKsyncOSDualVerifier (eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE) [adi/ZKsyncOSDualVerifier_post_v30]
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        12
+        15
+++ description: Number of scheduled transparent proposals
      values.scheduledTransparentCount:
-        12
+        15
    }
```

```diff
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C) [adi/ServerNotifier] {
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
+++ description: Scheduled upgrade timestamps for specific protocol versions.
+++ severity: HIGH
      values.upgradeTimestamps.0:
+        {"chainId":36900,"protocolVersion":128849018881,"upgradeTimestamp":1}
    }
```

```diff
+   Status: CREATED
    contract ZKsyncOSVerifierPlonk (eth:0xC1288A84C5b2c93Ed4bF712fF4Bb96D862b32aa9) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract ZKsyncOSDualVerifier (eth:0xccbdfd7f9A8e60d0C1e79fa620205d14121e7a39) [adi/ZKsyncOSDualVerifier_post_v30]
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
```

## Source code changes

```diff
.../ZKsyncOSVerifierPlonk.sol                      | 66 +++++++++++-----------
 1 file changed, 33 insertions(+), 33 deletions(-)
```

Generated with discovered.json: 0x4ee7991a5136ba56e8445426838d0db1a3770603

# Diff at Thu, 03 Sep 2026 10:45:52 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@9f7b07492346f74d16743dd75dd367045293d930 block: 1780586199
- current timestamp: 1788432287

## Description

Executed two Governance proposals:
- https://tools.l2beat.com/decoder-new/?hash=0x72cd8876128636f521ee95d874b59f0ce2c6e7f621bca48e342262f4285e40f0&data=AwA changed security council from an EOA to a 2/3 Safe.
- https://tools.l2beat.com/decoder-new/?hash=0xbbec72e508d41c1bae51c7c5a0624bb5d7bd7b72778e1701f96b09bab032c1ed&data=AwA changed governance execution delay from 0 to 3 days.

## Watched changes

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        10
+        12
+++ severity: HIGH
      values.minDelay:
-        0
+        259200
+++ description: Number of scheduled transparent proposals
      values.scheduledTransparentCount:
-        10
+        12
+++ severity: HIGH
      values.securityCouncil:
-        "eth:0x59Be28DE6eFb1f78802E96188d2b7907059Be59f"
+        "eth:0x95f0c748f60624ddAd536d979993fA23FD86021a"
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x95f0c748f60624ddAd536d979993fA23FD86021a) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../Safe.sol                                       |    0
 .../SafeProxy.p.sol                                |    0
 .../Safe.sol                                       | 1216 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   42 +
 4 files changed, 1258 insertions(+)
```

Generated with discovered.json: 0xfbc64b521e846220b75c16cfb5df3e2726c48c37

# Diff at Mon, 10 Aug 2026 13:06:53 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@352ff1eba99519e3c6090fccec5796e0475edcfa block: 1780586199
- current timestamp: 1780586199

## Description

Config-related: fixed incorrect permissions and descriptions.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780586199 (main branch discovery), not current.

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      directlyReceivedPermissions.1.description:
-        "revert batches for any connected chain (ZK cluster Admin role)."
+        "set the pending admin of this contract and the ServerNotifier contract address (ZK cluster Admin role)."
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "revert batches for any connected chain (ZK cluster Admin role)."
+        "set the pending admin of this contract and the ServerNotifier contract address (ZK cluster Admin role)."
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) [shared-zk-stack/L1AssetRouter] {
    +++ description: Canonical central asset router for all ZK stack chains. Routes deposits and withdrawals to the respective asset handlers (like the L1NativeTokenVault); does not escrow funds itself.
      description:
-        "Part of the v26 upgrade: Canonical central asset router for all ZK stack chains (not escrowing funds)."
+        "Canonical central asset router for all ZK stack chains. Routes deposits and withdrawals to the respective asset handlers (like the L1NativeTokenVault); does not escrow funds itself."
      category.name:
-        "Spam"
+        "Shared Infrastructure"
      category.priority:
-        -1
+        4
    }
```

Generated with discovered.json: 0x05801ec653fe387ddca0c81e18608b518d7e3c67

# Diff at Thu, 04 Jun 2026 15:18:00 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b3061d13527867199a7f8470f738f778234b8a4e block: 1775809516
- current timestamp: 1780586199

## Description

Owner of L1NativeTokenVault and L1Nullifier changed from an EOA to a multisig.

## Watched changes

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      values.owner:
-        "eth:0x59Be28DE6eFb1f78802E96188d2b7907059Be59f"
+        "eth:0xdE4781a08Cc75D4E1b07fb3909840AE685960711"
    }
```

```diff
    EOA  (eth:0x59Be28DE6eFb1f78802E96188d2b7907059Be59f) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065","description":"pause / unpause the bridge.","role":".owner"}]
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
      values.owner:
-        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
+        "eth:0xdE4781a08Cc75D4E1b07fb3909840AE685960711"
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0xdE4781a08Cc75D4E1b07fb3909840AE685960711) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../null => ./src/projects/adi/.flat/Safe/Safe.sol | 1216 ++++++++++++++++++++
 .../src/projects/adi/.flat/Safe/SafeProxy.p.sol    |   42 +
 2 files changed, 1258 insertions(+)
```

Generated with discovered.json: 0x69dc8b432eace59302b3aaea362a1bd6e95db2b8

# Diff at Fri, 08 May 2026 07:51:01 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1775809516
- current timestamp: 1775809516

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775809516 (main branch discovery), not current.

```diff
    contract L1GenesisUpgrade (eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28) [shared-zk-stack/L1GenesisUpgrade] {
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
      sourceHashes.0:
-        "0xdabd17d82509137683ca1251589cb2b5daee701c795cbf6c0fc0554d0d97977c"
+        "0x2bf1da6a2e717e38594c5d3afdc1f4167f4ffaba6dfea36e504503d2ee06f6c7"
    }
```

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) [shared-zk-stack/Diamond] {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      sourceHashes.1:
-        "0x33ec87bcda0bcb30b842846b09d0c7c222129732c34db1ae495d82f3daccadb0"
+        "0x4ba900072b9330101be1be9dccd1924ed6040701dc3f1752011688e35a0217b6"
    }
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) [adi/ChainTypeManager] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,1.
      sourceHashes.1:
-        "0xce7505b0d1b5400403ca2c4d2c36a9e7cc633e215f5da2ab4d2256a0389e7dad"
+        "0x6bc5b4d3a049af17ddd605f095ab123765781a3bad4f7a0e27a2b665b27c025e"
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) [shared-zk-stack/L1NativeTokenVault] {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      sourceHashes.1:
-        "0x33a60acada6f0e7dd9d8bfa6dee951983bb48b9797519edccef844be75627251"
+        "0xeac1b0724c69c33183ce8e24a8f3ac28eb5adb9925dff647396c8d165f0ecae9"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      sourceHashes.0:
-        "0x52d297ca518abe8d71a6d8911487860414e682b1d0d1e7169c4151b619d55832"
+        "0x3071b29c9d3c65c02f422ab100df2d586db80b598bf89958951c8dffea457c52"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) [shared-zk-stack/ChainAdmin] {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      sourceHashes.0:
-        "0x52d297ca518abe8d71a6d8911487860414e682b1d0d1e7169c4151b619d55832"
+        "0x3071b29c9d3c65c02f422ab100df2d586db80b598bf89958951c8dffea457c52"
    }
```

```diff
    contract RollupDAManager (eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA) [adi/RollupDAManager] {
    +++ description: Simple registry for allowed DA validators for different data availability modes. Scheme 3 is used by default RollupL1DAValidator, the commitment includes EIP-4844 blobs data. Scheme 4 is used only for ZKsyncOS, it is keccak of blob versioned hashes filled with pubdata.
      sourceHashes.0:
-        "0xfb5805447b06489d1ec5b9fcbbb818578b2b0d52847978482fc0c3bf24306c5c"
+        "0x7f2cc252f13c6d929111cc702def1af8c2f4bb5efbe7908fcfca66bac136ff35"
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) [shared-zk-stack/L1Nullifier] {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
      sourceHashes.1:
-        "0x6ea5a06371f681d6fc53ffcddfc1395a3748a7d57499d48cf32cefb035e24af0"
+        "0x9771a3711c6bb3931cbf0903da92da8e5323f016d1f6ba67696ac20dec6d47f1"
    }
```

```diff
    contract ZKsyncOSDualVerifier (eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE) [adi/ZKsyncOSDualVerifier_post_v30] {
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
      sourceHashes.0:
-        "0x611d6c62506d4eb15d6b10346b737f49651ba4c3ee1231744069ece1b5ce7443"
+        "0x70ab85de02602a95e6073e1fde7e50e328c17e30e93fa91c00ea64cfc03d2a7d"
    }
```

```diff
    contract L1MessageRoot (eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37) [shared-zk-stack/MessageRoot] {
    +++ description: Aggregates remote bridge message roots from all ZK stack chains. To be used with the Gateway when deployed.
      sourceHashes.1:
-        "0x806141ca543ff2d7b93b64ab46742d430ccdcb865f31f8a31f913974d5b27b62"
+        "0x77b6666048392d0d8719487d0c447dc1b762165626bd2d64844ce9323a909b9f"
    }
```

```diff
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb) [shared-zk-stack/BridgeHub] {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
      sourceHashes.1:
-        "0x9899b4cd60a43768bafab09e097eb4c2b02875f309b7503d71018eccdc3b6cb8"
+        "0x3c13c6f9517df023e1e2cc9e717c1dc1d372cb9eaf923bf027f56f3709d5a620"
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) [adi/Governance] {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
      sourceHashes.0:
-        "0xa55fc91686176a6d8e0cad69d00aa02758846596bd9a503c10d435c06a077ec1"
+        "0xfdad21d3899825e55302f343c51647b41b0fc20d021eaca6ad89ab71fc7135a6"
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) [shared-zk-stack/ChainAssetHandler] {
    +++ description: Specialized contract for managing chain assets, i.e. chain migrations.
      sourceHashes.1:
-        "0x83f8c9ede14521155f78bb0c1f93ba0244f9a7e693b6c1f668568efa3b243b0a"
+        "0x2d180ed196a27c14059bb8f0e0b19dd37fbef3fa98f255eb7fa382bcb5b0f318"
    }
```

```diff
    contract CTMDeploymentTracker (eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f) [shared-zk-stack/CTMDeploymentTracker] {
    +++ description: Asset deployment tracker where the 'asset' is a ChainTypeManager. The registering of asset IDs for ChainTypeManagers is necessary to be able to migrate them to a given settlement layer, for example the Gateway.
      sourceHashes.1:
-        "0xfd2eb86126d27fd1027643f37fdf17726d5043abf02f5a0d31f4337a5c400ea5"
+        "0xaf17ca5ee2e209df804f29aa9bf13e346e1e2d636d4fa392b9583436f074a9bd"
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C) [adi/ServerNotifier] {
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
      sourceHashes.1:
-        "0x2babf0548157239a59bd18376276667203a13dcee0160952aaae889d1a2c72a2"
+        "0x05ff1f6094010b8ca53bf653e606cf9e45019a387e59b17023b10f5ccf531b09"
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) [shared-zk-stack/ValidatorTimelock_post29] {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      sourceHashes.1:
-        "0x48e14ef8734c4e2891920ea10bac8fb0c1d36e0a18c1e38ec85253ee2be5056d"
+        "0x7d22e1a2eba7299ad6a85ae50e1b8e5d29df70b1b2b0b19d32e8a1f0705db1b1"
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) [shared-zk-stack/L1AssetRouter] {
    +++ description: Part of the v26 upgrade: Canonical central asset router for all ZK stack chains (not escrowing funds).
      sourceHashes.1:
-        "0xc6442d1f84045e93e002c0d64a3aeeaaed6c3cf8e5e8677efcce8af158781b11"
+        "0x593c116cad4320c6760a18580f3103b6f65b31d84ff30b96e64db9cf940c3104"
    }
```

```diff
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract L1ERC20Bridge (eth:0xfA8B5EA9b8d36a72Eb0ba66Cc7aBc83d9deeC3B8) [N/A] {
    +++ description: Legacy bridge for depositing ERC20 tokens to ADI Chain.
      sourceHashes.0:
-        "0x06c15368f64705eeb39a91543201cca750ade72c506049ef974548a8c85481f2"
+        "0x3cf72060d4de603ef3f4de0a79b4117e22049601fe6b9344c972f718d5400ee3"
    }
```

Generated with discovered.json: 0xf0386a8138c9a30e037eac88f17ac7824ae0dce4

# Diff at Tue, 05 May 2026 10:21:53 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1775809516
- current timestamp: 1775809516

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1775809516 (main branch discovery), not current.

```diff
    contract L1GenesisUpgrade (eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28) {
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      deployerAddress:
+        "eth:0x59Be28DE6eFb1f78802E96188d2b7907059Be59f"
    }
```

```diff
    contract ZKsyncOSVerifierPlonk (eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F) {
    +++ description: None
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,1.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065) {
    +++ description: Canonical central asset escrow for all ZK stack chains.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
      deployerAddress:
+        "eth:0x59Be28DE6eFb1f78802E96188d2b7907059Be59f"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7) {
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C) {
    +++ description: None
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract RollupDAManager (eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA) {
    +++ description: Simple registry for allowed DA validators for different data availability modes. Scheme 3 is used by default RollupL1DAValidator, the commitment includes EIP-4844 blobs data. Scheme 4 is used only for ZKsyncOS, it is keccak of blob versioned hashes filled with pubdata.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea) {
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ZKsyncOSDualVerifier (eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE) {
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract L1MessageRoot (eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37) {
    +++ description: Aggregates remote bridge message roots from all ZK stack chains. To be used with the Gateway when deployed.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb) {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217) {
    +++ description: None
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1) {
    +++ description: Specialized contract for managing chain assets, i.e. chain migrations.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract CTMDeploymentTracker (eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f) {
    +++ description: Asset deployment tracker where the 'asset' is a ChainTypeManager. The registering of asset IDs for ChainTypeManagers is necessary to be able to migrate them to a given settlement layer, for example the Gateway.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754) {
    +++ description: None
      deployerAddress:
+        "eth:0x2e48bd8536b3756D95B44312dBD5BE0e56c29Dc9"
    }
```

```diff
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C) {
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A) {
    +++ description: Part of the v26 upgrade: Canonical central asset router for all ZK stack chains (not escrowing funds).
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9) {
    +++ description: None
      deployerAddress:
+        "eth:0x2e48bd8536b3756D95B44312dBD5BE0e56c29Dc9"
    }
```

```diff
    contract ZKsyncOSVerifierFflonk (eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A) {
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract L1ERC20Bridge (eth:0xfA8B5EA9b8d36a72Eb0ba66Cc7aBc83d9deeC3B8) {
    +++ description: Legacy bridge for depositing ERC20 tokens to ADI Chain.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

```diff
    contract BlobsL1DAValidatorZKsyncOS (eth:0xFB630a206E6D7485cB9DFa929859E1a977F0a211) {
    +++ description: DA verifier specifically for zksync OS chains. It keeps track of blob versioned hashes and checks if blob with particular hash was published.
      deployerAddress:
+        "eth:0xb63320480218fbC7Cc31c3f92C254D4732528985"
    }
```

Generated with discovered.json: 0xe2160e92e1c3342c09b63c7e8a1a757ce706fea4

# Diff at Fri, 10 Apr 2026 08:26:22 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@cab23b784a70bbaea251f1f4559cea26a4d51f77 block: 1774022071
- current timestamp: 1775809516

## Description

Upgraded executor facet on ADI Diamond to a new version, then upgraded back. Upgrade params stay the same, the only diff in the contracts is `MAINNET_COMMIT_TIMESTAMP_NOT_OLDER` change from 3 days to 10 days: 
https://disco.l2beat.com/diff/eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81/eth:0x8991bF7Ed45ad2B8352efbaB83aD6e00c056a61c.

Probably they did that to post old batches (>3 days) from when the chain was down.

## Watched changes

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      values.$pastUpgrades.5:
+        ["2026-04-08T18:36:47.000Z","0x4428eb3c0a1be76b850c3a1cd744087320aa49dfa2304311ed0579c10ec1e568",["eth:0xf9DD56364E3878056654C756cEBA692e577f8466","eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07","eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708","eth:0x8991bF7Ed45ad2B8352efbaB83aD6e00c056a61c"]]
      values.$pastUpgrades.6:
+        ["2026-04-09T13:05:35.000Z","0x08471063fd03e8dacd215a9c030f4c54a0f002c778a9a8283bc5161efae20e39",["eth:0xf9DD56364E3878056654C756cEBA692e577f8466","eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07","eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708","eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"]]
      values.$upgradeCount:
-        5
+        7
    }
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        8
+        10
+++ description: Number of scheduled transparent proposals
      values.scheduledTransparentCount:
-        8
+        10
    }
```

Generated with discovered.json: 0xe046aa4210694b96ecaa1e32858ca44579e0333d

# Diff at Tue, 24 Mar 2026 10:43:29 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@0f2989bd93540d1da7b1b07eb7ab704c5a9355e8 block: 1774022071
- current timestamp: 1774022071

## Description

Removed custom Plonk verifier name from config.jsonc since now the contract is verified.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1774022071 (main branch discovery), not current.

```diff
    contract ZKsyncOSVerifierPlonk (eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F) {
    +++ description: None
      name:
-        "ADI PlonkVerifier"
+        "ZKsyncOSVerifierPlonk"
    }
```

Generated with discovered.json: 0x94a7f197b9094036a5bf152ba0e4a34d2b78330e

# Diff at Fri, 20 Mar 2026 15:55:35 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6e8ea0b2bd2cedfd977918617d444e8201fbb4ac block: 1772795190
- current timestamp: 1774022071

## Description

Plonk verifier is verified on etherscan.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772795190 (main branch discovery), not current.

```diff
    contract ADI PlonkVerifier (eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F) {
    +++ description: None
      unverified:
-        true
      values.verificationKeyHash:
+        "0x124ebcd537a1e1c152774dd18f67660e35625bba0b669bf3b4836d636b105337"
      implementationNames.eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F:
-        ""
+        "ZKsyncOSVerifierPlonk"
      sourceHashes:
+        ["0x99ad2513d609d837d3fb8bd7fa2df0a4f37aea1065e9036c5796772f248f8d30"]
    }
```

Generated with discovered.json: 0x610c8507a9d070b42c521cedcd0c2a858fcc384e

# Diff at Fri, 06 Mar 2026 11:43:02 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@464f5fa94dac665b855f973e6cbee143f2fbb4bd block: 1770376622
- current timestamp: 1772795190

## Description

Verified DualVerifier and FflonkVerifier smart contracts.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1770376622 (main branch discovery), not current.

```diff
    contract ZKsyncOSDualVerifier (eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE) {
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
      name:
-        "ADI DialVerifier"
+        "ZKsyncOSDualVerifier"
      unverified:
-        true
+++ description: Fflonk verifier with version 0. Verifiers are read from mapping so they are not displayed in an array.
+++ severity: HIGH
      values.fflonkVerifier0:
+        "eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A"
+++ description: Fflonk verifier with version 1. !MUST BE ZERO, IF NON-ZERO THEN ADD fflonkVerifier2 IN CONFIG! Verifiers are read from mapping so they are not displayed in an array. This value serves as an indicator of a new verifier.
+++ severity: HIGH
      values.fflonkVerifier1:
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
+        "eth:0x8253F33026c49A430963FE3991441c02175bda95"
      values.pendingOwner:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Plonk verifier with version 0. Verifiers are read from mapping so they are not displayed in an array.
+++ severity: HIGH
      values.plonkVerifier0:
+        "eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F"
+++ description: Plonk verifier with version 1. This value serves as an indicator of a new verifier. !MUST BE ZERO, IF NON-ZERO THEN ADD plonkVerifier2 IN CONFIG! Verifiers are read from mapping so they are not displayed in an array.
+++ severity: HIGH
      values.plonkVerifier1:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: Verification key hash for the PLONK verifier ONLY (backwards compatibility).
      values.verificationKeyHash:
+        "0x124ebcd537a1e1c152774dd18f67660e35625bba0b669bf3b4836d636b105337"
      implementationNames.eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE:
-        ""
+        "ZKsyncOSDualVerifier"
      template:
+        "adi/ZKsyncOSDualVerifier_post_v30"
      sourceHashes:
+        ["0x611d6c62506d4eb15d6b10346b737f49651ba4c3ee1231744069ece1b5ce7443"]
      description:
+        "A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version."
      fieldMeta:
+        {"verificationKeyHash":{"description":"Verification key hash for the PLONK verifier ONLY (backwards compatibility)."},"ctmOwner":{"severity":"HIGH","description":"Contract owner that can add and remove verifiers."},"fflonkVerifier0":{"severity":"HIGH","description":"Fflonk verifier with version 0. Verifiers are read from mapping so they are not displayed in an array."},"fflonkVerifier1":{"severity":"HIGH","description":"Fflonk verifier with version 1. !MUST BE ZERO, IF NON-ZERO THEN ADD fflonkVerifier2 IN CONFIG! Verifiers are read from mapping so they are not displayed in an array. This value serves as an indicator of a new verifier."},"plonkVerifier0":{"severity":"HIGH","description":"Plonk verifier with version 0. Verifiers are read from mapping so they are not displayed in an array."},"plonkVerifier1":{"severity":"HIGH","description":"Plonk verifier with version 1. This value serves as an indicator of a new verifier. !MUST BE ZERO, IF NON-ZERO THEN ADD plonkVerifier2 IN CONFIG! Verifiers are read from mapping so they are not displayed in an array."}}
    }
```

```diff
+   Status: CREATED
    contract ADI PlonkVerifier (eth:0x08513A4646d1Bc8c348C67A3680bb19626E7F13F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ZKsyncOSVerifierFflonk (eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A)
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

Generated with discovered.json: 0x962292c57ef2125a0b9e511b8eb8d3f0d5143f10

# Diff at Fri, 06 Feb 2026 11:34:34 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@36cf41246c06744c0f4e408f68eca2253bec6f39 block: 1768909466
- current timestamp: 1770376622

## Description

Updated verifier to an unverified smart contract, also updated chain creation params on ADI's chain type manager:
https://tools.l2beat.com/decoder-new/?hash=0x83c8f3f7619c6bb27a46696734863f97b0824bfd8dc68d0db491c25050f4073a&data=AwA.

## Watched changes

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      values.$pastUpgrades.4:
+        ["2026-02-05T09:58:23.000Z","0x3837cd476c7e8b1131d519f1dd8aed9cb1fbd779716260b0ff79196520f81b21",["eth:0xf9DD56364E3878056654C756cEBA692e577f8466","eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07","eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708","eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"]]
      values.$upgradeCount:
-        4
+        5
+++ description: Protocol version, increments with each protocol upgrade.
+++ severity: HIGH
      values.getProtocolVersion:
-        128849018880
+        128849018881
      values.getSemverProtocolVersion.2:
-        0
+        1
      values.getVerifier:
-        "eth:0x6Fd373b9470976Ec561F54664f931733C6149852"
+        "eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE"
    }
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,1.
      description:
-        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,0."
+        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,1."
      values.getSemverProtocolVersion.2:
-        0
+        1
      values.initialCutHash:
-        "0x28f0af46a96ece2c72a1a7c9c9bfe937162082c4b8925da3b8621599b2869cf5"
+        "0xedf457bf18d9feac26a2fb4a43686971a5eb0f0e21d80393cc8118ecaff31e29"
      values.protocolVersion:
-        128849018880
+        128849018881
      values.storedBatchZero:
-        "0x492e189b00c1e79ab2da8e9475e345cbc4ad91b89650d086d956f2dd58ce2d89"
+        "0x18bd4bd6909643336ab04fcab99eff346bc4e74799aeeb2ed809341e3a1df6f9"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
+++ description: Timestamps for new protocol version upgrades can be registered here (NOT enforced)
      values.upgradeTimestamps.2:
+        {"_protocolVersion":128849018881,"_upgradeTimestamp":0}
+++ description: Timestamps for new protocol version upgrades can be registered here (NOT enforced)
      values.upgradeTimestamps.3:
+        {"_protocolVersion":128849018881,"_upgradeTimestamp":1}
    }
```

```diff
-   Status: DELETED
    contract ZKsyncOSDualVerifier (eth:0x6Fd373b9470976Ec561F54664f931733C6149852)
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        7
+        8
+++ description: Number of scheduled transparent proposals
      values.scheduledTransparentCount:
-        7
+        8
    }
```

```diff
-   Status: DELETED
    contract ZKsyncOSVerifierPlonk (eth:0x84871A20Cd4DB1Ac1Db641841Fc7d900e230F92D)
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
```

```diff
-   Status: DELETED
    contract ZKsyncOSVerifierFflonk (eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A)
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

```diff
+   Status: CREATED
    contract ADI DialVerifier (eth:0x5E7cF1C310F9E0BF8DbFe70D5cC8021a2109D0AE)
    +++ description: None
```

## Source code changes

```diff
.../ZKsyncOSDualVerifier.sol => /dev/null          |  268 ---
 .../ZKsyncOSVerifierFflonk.sol => /dev/null        | 1622 -------------------
 .../ZKsyncOSVerifierPlonk.sol => /dev/null         | 1703 --------------------
 3 files changed, 3593 deletions(-)
```

Generated with discovered.json: 0x308c486a8e152da9ab3dbdbb55fd440a7bf5e292

# Diff at Tue, 20 Jan 2026 16:30:05 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a5d37b36a43301b2def017b94f066897f111cc32 block: 1766054776
- current timestamp: 1768909466

## Description

Upgraded Diamond to version 30.0. This includes:

- Admin facet minor refactor https://disco.l2beat.com/diff/eth:0x8C653b99f18Eb3bAb927519990bfC281500b0De6/eth:0xf9DD56364E3878056654C756cEBA692e577f8466
- Getters facet minor refactor: https://disco.l2beat.com/diff/eth:0x1807f10E686E5Cd6A655cF7343f093a7372cAf34/eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708
- Mailbox facet minor refactor: https://disco.l2beat.com/diff/eth:0x3Be4B380F277Cb02dF56712667f7F8FA1Ca1536d/eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07
- Executor facet: https://disco.l2beat.com/diff/eth:0x6fB87A1dd4DE3bDbB96f2FA9ac7FCb74b7d4C792/eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81. More explicit DA handling for zksync OS chains.
- ChainTypeManager minor refactor: https://disco.l2beat.com/diff/eth:0x191D1D51a9CBe988E69ad3D27eFab60663e5ed61/eth:0x721e27269ce348F71bdAAd7B7b033Afa60e404e0
- L1GenesisUpgrade minor refactor: https://disco.l2beat.com/diff/eth:0x5C9B360aB320a23692c9E81006ddB15de991ab65/eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28
- ValidatorTimelock minor refactor: https://disco.l2beat.com/diff/eth:0x406f329645E323B1bd1C020a219e30E6DAf4f899/eth:0x6CB28384f21B18924FA312AA2E10D4E813e66263
- RollupDAManager minor refactor: https://disco.l2beat.com/diff/eth:0x96A4B3Dd2F3cd3717b7D0c9d1aF8e110CAaD787e/eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA

AFAI can see the main change is the introduction of explicit L2DACommitmentScheme and DA handling for zksync OS chains.

## Watched changes

```diff
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B) {
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
      sourceHashes.1:
-        "0x76fff5526d80b9fe957c75fa758aa5c38311d3267060edefc11f4b9aac8c5c34"
+        "0x33ec87bcda0bcb30b842846b09d0c7c222129732c34db1ae495d82f3daccadb0"
      values.$implementation.0:
-        "eth:0x8C653b99f18Eb3bAb927519990bfC281500b0De6"
+        "eth:0xf9DD56364E3878056654C756cEBA692e577f8466"
      values.$implementation.1:
-        "eth:0x1807f10E686E5Cd6A655cF7343f093a7372cAf34"
+        "eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07"
      values.$implementation.2:
-        "eth:0x3Be4B380F277Cb02dF56712667f7F8FA1Ca1536d"
+        "eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708"
      values.$implementation.3:
-        "eth:0x6fB87A1dd4DE3bDbB96f2FA9ac7FCb74b7d4C792"
+        "eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"
      values.$pastUpgrades.3:
+        ["2026-01-20T08:50:23.000Z","0x5a347ad3e11919a37fd5cc2e3f933678ebbbf11b6bcd4f2e1cf6f9f80b6e7462",["eth:0xf9DD56364E3878056654C756cEBA692e577f8466","eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07","eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708","eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"]]
      values.$upgradeCount:
-        3
+        4
      values.facetAddresses.0:
-        "eth:0x8C653b99f18Eb3bAb927519990bfC281500b0De6"
+        "eth:0xf9DD56364E3878056654C756cEBA692e577f8466"
      values.facetAddresses.1:
-        "eth:0x1807f10E686E5Cd6A655cF7343f093a7372cAf34"
+        "eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07"
      values.facetAddresses.2:
-        "eth:0x3Be4B380F277Cb02dF56712667f7F8FA1Ca1536d"
+        "eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708"
      values.facetAddresses.3:
-        "eth:0x6fB87A1dd4DE3bDbB96f2FA9ac7FCb74b7d4C792"
+        "eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81"
      values.facets.eth:0x8C653b99f18Eb3bAb927519990bfC281500b0De6:
-        ["acceptAdmin()","unfreezeDiamond()","upgradeChainFromVersion(uint256,((address,uint8,bool,bytes4[])[],address,bytes))","setPorterAvailability(bool)","setTransactionFilterer(address)","setTokenMultiplier(uint128,uint128)","freezeDiamond()","genesisUpgrade(address,address,bytes,bytes[])","forwardedBridgeMint(bytes,bool)","prepareChainCommitment()","setValidator(address,bool)","setPendingAdmin(address)","allowEvmEmulation()","setDAValidatorPair(address,address)","forwardedBridgeBurn(address,address,bytes)","changeFeeParams((uint8,uint32,uint32,uint32,uint32,uint64))","makePermanentRollup()","executeUpgrade(((address,uint8,bool,bytes4[])[],address,bytes))","getRollupDAManager()","forwardedBridgeRecoverFailedTransfer(uint256,bytes32,address,bytes)","setPriorityTxMaxGasLimit(uint256)","setPubdataPricingMode(uint8)"]
      values.facets.eth:0x1807f10E686E5Cd6A655cF7343f093a7372cAf34:
-        ["getPubdataPricingMode()","getPriorityTxMaxGasLimit()","getTotalBlocksCommitted()","getVerifierParams()","baseTokenGasPriceMultiplierDenominator()","getTransactionFilterer()","isDiamondStorageFrozen()","getProtocolVersion()","getChainId()","getBridgehub()","getTotalBlocksExecuted()","getPriorityTreeRoot()","getVerifier()","facetAddresses()","getDAValidatorPair()","getPriorityQueueSize()","getSettlementLayer()","getAdmin()","storedBlockHash(uint256)","getFirstUnprocessedPriorityTx()","facets()","getL2SystemContractsUpgradeTxHash()","isPriorityQueueActive()","getChainTypeManager()","getBaseTokenAssetId()","getBaseToken()","l2LogsRootHash(uint256)","getL2SystemContractsUpgradeBlockNumber()","getTotalPriorityTxs()","facetFunctionSelectors(address)","getTotalBlocksVerified()","storedBatchHash(uint256)","getTotalBatchesExecuted()","isEthWithdrawalFinalized(uint256,uint256)","isFacetFreezable(address)","facetAddress(bytes4)","getPendingAdmin()","getL2BootloaderBytecodeHash()","getTotalBatchesCommitted()","getL2EvmEmulatorBytecodeHash()","getL2SystemContractsUpgradeBatchNumber()","isFunctionFreezable(bytes4)","baseTokenGasPriceMultiplierNominator()","getTotalBatchesVerified()","getPriorityTreeStartIndex()","getSemverProtocolVersion()","isValidator(address)","getL2DefaultAccountBytecodeHash()"]
      values.facets.eth:0x3Be4B380F277Cb02dF56712667f7F8FA1Ca1536d:
-        ["proveL1ToL2TransactionStatus(bytes32,uint256,uint256,uint16,bytes32[],uint8)","bridgehubRequestL2Transaction((address,address,uint256,uint256,bytes,uint256,uint256,bytes[],address))","requestL2Transaction(address,uint256,bytes,uint256,uint256,bytes[],address)","proveL2MessageInclusionShared(uint256,uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusion(uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])","finalizeEthWithdrawal(uint256,uint256,uint16,bytes,bytes32[])","proveL2LeafInclusionShared(uint256,uint256,uint256,bytes32,bytes32[])","proveL2LeafInclusion(uint256,uint256,bytes32,bytes32[])","l2TransactionBaseCost(uint256,uint256,uint256)","requestL2TransactionToGatewayMailbox(uint256,bytes32,uint64)","requestL2ServiceTransaction(address,bytes)","bridgehubRequestL2TransactionOnGateway(bytes32,uint64)","proveL2MessageInclusion(uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusionShared(uint256,uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])"]
      values.facets.eth:0x6fB87A1dd4DE3bDbB96f2FA9ac7FCb74b7d4C792:
-        ["precommitSharedBridge(address,uint256,bytes)","commitBatchesSharedBridge(address,uint256,uint256,bytes)","executeBatchesSharedBridge(address,uint256,uint256,bytes)","revertBatchesSharedBridge(address,uint256)","proveBatchesSharedBridge(address,uint256,uint256,bytes)"]
      values.facets.eth:0xf9DD56364E3878056654C756cEBA692e577f8466:
+        ["acceptAdmin()","unfreezeDiamond()","upgradeChainFromVersion(uint256,((address,uint8,bool,bytes4[])[],address,bytes))","setPorterAvailability(bool)","setTransactionFilterer(address)","setTokenMultiplier(uint128,uint128)","setDAValidatorPair(address,uint8)","freezeDiamond()","genesisUpgrade(address,address,bytes,bytes[])","forwardedBridgeMint(bytes,bool)","prepareChainCommitment()","setValidator(address,bool)","setPendingAdmin(address)","allowEvmEmulation()","forwardedBridgeBurn(address,address,bytes)","changeFeeParams((uint8,uint32,uint32,uint32,uint32,uint64))","makePermanentRollup()","executeUpgrade(((address,uint8,bool,bytes4[])[],address,bytes))","getRollupDAManager()","forwardedBridgeRecoverFailedTransfer(uint256,bytes32,address,bytes)","setPriorityTxMaxGasLimit(uint256)","setPubdataPricingMode(uint8)"]
      values.facets.eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07:
+        ["proveL1ToL2TransactionStatus(bytes32,uint256,uint256,uint16,bytes32[],uint8)","bridgehubRequestL2Transaction((address,address,uint256,uint256,bytes,uint256,uint256,bytes[],address))","requestL2Transaction(address,uint256,bytes,uint256,uint256,bytes[],address)","proveL2MessageInclusionShared(uint256,uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusion(uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])","finalizeEthWithdrawal(uint256,uint256,uint16,bytes,bytes32[])","proveL2LeafInclusionShared(uint256,uint256,uint256,bytes32,bytes32[])","proveL2LeafInclusion(uint256,uint256,bytes32,bytes32[])","l2TransactionBaseCost(uint256,uint256,uint256)","requestL2TransactionToGatewayMailbox(uint256,bytes32,uint64)","requestL2ServiceTransaction(address,bytes)","bridgehubRequestL2TransactionOnGateway(bytes32,uint64)","proveL2MessageInclusion(uint256,uint256,(uint16,address,bytes),bytes32[])","proveL2LogInclusionShared(uint256,uint256,uint256,(uint8,bool,uint16,address,bytes32,bytes32),bytes32[])"]
      values.facets.eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708:
+        ["getPubdataPricingMode()","getPriorityTxMaxGasLimit()","getTotalBlocksCommitted()","getVerifierParams()","baseTokenGasPriceMultiplierDenominator()","getTransactionFilterer()","isDiamondStorageFrozen()","getProtocolVersion()","getChainId()","getBridgehub()","getTotalBlocksExecuted()","getPriorityTreeRoot()","getVerifier()","facetAddresses()","getDAValidatorPair()","getPriorityQueueSize()","getSettlementLayer()","getAdmin()","storedBlockHash(uint256)","getFirstUnprocessedPriorityTx()","facets()","getL2SystemContractsUpgradeTxHash()","isPriorityQueueActive()","getChainTypeManager()","getBaseTokenAssetId()","getBaseToken()","l2LogsRootHash(uint256)","getL2SystemContractsUpgradeBlockNumber()","getTotalPriorityTxs()","facetFunctionSelectors(address)","getTotalBlocksVerified()","storedBatchHash(uint256)","getTotalBatchesExecuted()","isEthWithdrawalFinalized(uint256,uint256)","isFacetFreezable(address)","facetAddress(bytes4)","getPendingAdmin()","getL2BootloaderBytecodeHash()","getTotalBatchesCommitted()","getL2EvmEmulatorBytecodeHash()","getL2SystemContractsUpgradeBatchNumber()","isFunctionFreezable(bytes4)","baseTokenGasPriceMultiplierNominator()","getTotalBatchesVerified()","getPriorityTreeStartIndex()","getSemverProtocolVersion()","isValidator(address)","getL2DefaultAccountBytecodeHash()"]
      values.facets.eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81:
+        ["precommitSharedBridge(address,uint256,bytes)","commitBatchesSharedBridge(address,uint256,uint256,bytes)","executeBatchesSharedBridge(address,uint256,uint256,bytes)","revertBatchesSharedBridge(address,uint256)","proveBatchesSharedBridge(address,uint256,uint256,bytes)"]
+++ description: l1da, l2da
+++ severity: HIGH
      values.getDAValidatorPair.0:
-        "eth:0x45D594304087A359dC60a502f5c35d62DfeCDDA7"
+        "eth:0xFB630a206E6D7485cB9DFa929859E1a977F0a211"
+++ description: l1da, l2da
+++ severity: HIGH
      values.getDAValidatorPair.1:
-        "eth:0x7eDcafE015D1F66f5dc8eB419d0deA445b9b7F49"
+        4
+++ description: Protocol version, increments with each protocol upgrade.
+++ severity: HIGH
      values.getProtocolVersion:
-        124554051584
+        128849018880
      values.getRollupDAManager:
-        "eth:0x96A4B3Dd2F3cd3717b7D0c9d1aF8e110CAaD787e"
+        "eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA"
      values.getSemverProtocolVersion.1:
-        29
+        30
      values.getVerifier:
-        "eth:0x28E31e2B74bc38c6cd58CF282807fCBa8C00C529"
+        "eth:0x6Fd373b9470976Ec561F54664f931733C6149852"
      implementationNames.eth:0x8C653b99f18Eb3bAb927519990bfC281500b0De6:
-        "AdminFacet"
      implementationNames.eth:0x1807f10E686E5Cd6A655cF7343f093a7372cAf34:
-        "GettersFacet"
      implementationNames.eth:0x3Be4B380F277Cb02dF56712667f7F8FA1Ca1536d:
-        "MailboxFacet"
      implementationNames.eth:0x6fB87A1dd4DE3bDbB96f2FA9ac7FCb74b7d4C792:
-        "ExecutorFacet"
      implementationNames.eth:0xf9DD56364E3878056654C756cEBA692e577f8466:
+        "AdminFacet"
      implementationNames.eth:0xB0D33d94aD4048070f510eF0086F12d20595dd07:
+        "MailboxFacet"
      implementationNames.eth:0xFA565846c217Bc0bA0f75027D4eECccdD68a9708:
+        "GettersFacet"
      implementationNames.eth:0x56767eB2E3197A1dfa030faaD4A65cF38E807c81:
+        "ExecutorFacet"
    }
```

```diff
    contract ZKsyncOSChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA) {
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,0.
      name:
-        "ChainTypeManager"
+        "ZKsyncOSChainTypeManager"
      sourceHashes.1:
-        "0x02b4caf5d4d2907355dd4d367636aba133b66f2d7152f316ff2b714915c26d61"
+        "0xce7505b0d1b5400403ca2c4d2c36a9e7cc633e215f5da2ab4d2256a0389e7dad"
      description:
-        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,29,0."
+        "[FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,30,0."
      values.$implementation:
-        "eth:0x191D1D51a9CBe988E69ad3D27eFab60663e5ed61"
+        "eth:0x721e27269ce348F71bdAAd7B7b033Afa60e404e0"
      values.$pastUpgrades.1:
+        ["2026-01-20T08:29:47.000Z","0x9443189514311b66d96da238adb1a18e3043616a45b62a6e99cd6f64b5996e81",["eth:0x721e27269ce348F71bdAAd7B7b033Afa60e404e0"]]
      values.$upgradeCount:
-        1
+        2
      values.getSemverProtocolVersion.1:
-        29
+        30
      values.initialCutHash:
-        "0x104e964adff545a2d8c61cde628773c8206571f2cd9bcc1910a692c5edffe612"
+        "0x28f0af46a96ece2c72a1a7c9c9bfe937162082c4b8925da3b8621599b2869cf5"
      values.initialForceDeploymentHash:
-        "0xe4631d0e46e6d7cc59d51a81acdc97e93aff07a859e12706b5ad2601501e36f5"
+        "0xb17899fd9e58ac2342eee6c162a433bd929224f181a7ad5e30d8e33e27d8fab2"
      values.l1GenesisUpgrade:
-        "eth:0x5C9B360aB320a23692c9E81006ddB15de991ab65"
+        "eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28"
      values.protocolVersion:
-        124554051584
+        128849018880
      implementationNames.eth:0x191D1D51a9CBe988E69ad3D27eFab60663e5ed61:
-        "ChainTypeManager"
      implementationNames.eth:0x721e27269ce348F71bdAAd7B7b033Afa60e404e0:
+        "ZKsyncOSChainTypeManager"
    }
```

```diff
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8) {
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
+++ description: Timestamps for new protocol version upgrades can be registered here (NOT enforced)
      values.upgradeTimestamps.0:
+        {"_protocolVersion":128849018880,"_upgradeTimestamp":0}
+++ description: Timestamps for new protocol version upgrades can be registered here (NOT enforced)
      values.upgradeTimestamps.1:
+        {"_protocolVersion":128849018880,"_upgradeTimestamp":1}
    }
```

```diff
-   Status: DELETED
    contract DualVerifier (eth:0x28E31e2B74bc38c6cd58CF282807fCBa8C00C529)
    +++ description: A router contract for verifiers. Routes verification requests to the corresponding fflonk or plonk verifiers depending on the supplied proof type and version.
```

```diff
-   Status: DELETED
    contract RollupL1DAValidator (eth:0x45D594304087A359dC60a502f5c35d62DfeCDDA7)
    +++ description: Contract that verifies the data availability of ethereum calldata and blobs. Can be used by ZK stack rollups as the L1 part of a DAValidator pair.
```

```diff
-   Status: DELETED
    contract L1GenesisUpgrade (eth:0x5C9B360aB320a23692c9E81006ddB15de991ab65)
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
```

```diff
-   Status: DELETED
    contract L1VerifierFflonk (eth:0x60aDfa0b7dEd57e0f1e251417769B6dbd1056208)
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

```diff
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95) {
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
+++ description: Number of executed proposals
      values.executedCount:
-        6
+        7
+++ description: Number of scheduled transparent proposals
      values.scheduledTransparentCount:
-        6
+        7
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA","description":"manage allowed rollup DA pairs (allowed to be used by rollups in permanent rollup mode).","role":".owner"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x96A4B3Dd2F3cd3717b7D0c9d1aF8e110CAaD787e","description":"manage allowed rollup DA pairs (allowed to be used by rollups in permanent rollup mode).","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract L1VerifierPlonk (eth:0x8F870CF6621AEaF6026dFfc77f484FdAb370c4Ba)
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
```

```diff
-   Status: DELETED
    contract RollupDAManager (eth:0x96A4B3Dd2F3cd3717b7D0c9d1aF8e110CAaD787e)
    +++ description: Simple registry for allowed DA address pairs for the 'rollup' data availability mode (can be permanently enforced with isPermanentRollup=true). Rollup DA address pairs (especially the L1 part) usually point to contracts that validate if data was made available on Ethereum.
```

```diff
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186) {
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
      sourceHashes.1:
-        "0x61d15f463b4112c36915d9f1a8016942addb43b4300b197971ab5d4e00eeb2d6"
+        "0x48e14ef8734c4e2891920ea10bac8fb0c1d36e0a18c1e38ec85253ee2be5056d"
      values.$implementation:
-        "eth:0x406f329645E323B1bd1C020a219e30E6DAf4f899"
+        "eth:0x6CB28384f21B18924FA312AA2E10D4E813e66263"
      values.$pastUpgrades.1:
+        ["2026-01-20T08:29:47.000Z","0x9443189514311b66d96da238adb1a18e3043616a45b62a6e99cd6f64b5996e81",["eth:0x6CB28384f21B18924FA312AA2E10D4E813e66263"]]
      values.$upgradeCount:
-        1
+        2
      implementationNames.eth:0x406f329645E323B1bd1C020a219e30E6DAf4f899:
-        "ValidatorTimelock"
      implementationNames.eth:0x6CB28384f21B18924FA312AA2E10D4E813e66263:
+        "ValidatorTimelock"
    }
```

```diff
+   Status: CREATED
    contract L1GenesisUpgrade (eth:0x03174e2BE35A2Dd4380c93385181B1299949eE28)
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
```

```diff
+   Status: CREATED
    contract RollupDAManager (eth:0x57B05e2394B3A12708C552A891f8b0f93645EdEA)
    +++ description: Simple registry for allowed DA validators for different data availability modes. Scheme 3 is used by default RollupL1DAValidator, the commitment includes EIP-4844 blobs data. Scheme 4 is used only for ZKsyncOS, it is keccak of blob versioned hashes filled with pubdata.
```

```diff
+   Status: CREATED
    contract ZKsyncOSDualVerifier (eth:0x6Fd373b9470976Ec561F54664f931733C6149852)
    +++ description: A router contract for verifiers. Routes verification requests to THE PLONK VERIFIER ONLY depending on the supplied proof version.
```

```diff
+   Status: CREATED
    contract ZKsyncOSVerifierPlonk (eth:0x84871A20Cd4DB1Ac1Db641841Fc7d900e230F92D)
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
```

```diff
+   Status: CREATED
    contract ZKsyncOSVerifierFflonk (eth:0xF6b3708BE4192CE4526c2F87D4c3eABA79230E6A)
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

```diff
+   Status: CREATED
    contract BlobsL1DAValidatorZKsyncOS (eth:0xFB630a206E6D7485cB9DFa929859E1a977F0a211)
    +++ description: DA verifier specifically for zksync OS chains. It keeps track of blob versioned hashes and checks if blob with particular hash was published.
```

## Source code changes

```diff
.../adi/.flat/BlobsL1DAValidatorZKsyncOS.sol       |  126 +
 .../Diamond/AdminFacet.1.sol                       |   60 +-
 .../Diamond/ExecutorFacet.4.sol                    |  105 +-
 .../Diamond/GettersFacet.3.sol}                    |   24 +-
 .../Diamond/MailboxFacet.2.sol}                    |   37 +-
 .../.flat@1766054776/DualVerifier.sol => /dev/null |  198 --
 .../L1GenesisUpgrade.sol                           |   25 +-
 .../RollupDAManager.sol                            |   50 +-
 .../RollupL1DAValidator.sol => /dev/null           |  337 ---
 .../ValidatorTimelock/ValidatorTimelock.sol        |   34 +-
 .../TransparentUpgradeableProxy.p.sol              |    0
 .../ZKsyncOSChainTypeManager.sol}                  | 2416 ++++++++++----------
 .../projects/adi/.flat/ZKsyncOSDualVerifier.sol    |  268 +++
 .../ZKsyncOSVerifierFflonk.sol}                    |    2 +-
 .../ZKsyncOSVerifierPlonk.sol}                     |   10 +-
 15 files changed, 1868 insertions(+), 1824 deletions(-)
```

Generated with discovered.json: 0xb31d2340e7dc3edc6713fd3604b876232964b7bd

# Diff at Fri, 19 Dec 2025 13:22:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- current timestamp: 1766054776

## Description

Initial disco for ADI chain. Diff from zksync2:

- BridgeHub: no serious changes (https://disco.l2beat.com/diff/eth:0xc89423b4909080fB8F8A43dF5E1C27001e55C24B/eth:0xcf1c73439c85f7eB9d4439dAf398Fd6392d176E6)
- L1MessageRoot: no serious changes (https://disco.l2beat.com/diff/eth:0x669ed5BB1377C917333e7d4223ce3419EE4099fD/eth:0x5BaC331B75f3bF88148bfb0be2a76be4FBb05417)
- L1ChainAssetHandler: no serious changes (https://disco.l2beat.com/diff/eth:0xaa180C70126f751C164465638770B865965A744B/eth:0x0C06695f21B118a9A10101D303f00575A566D1A0)
- L1NativeTokenVault: no serious changes (https://disco.l2beat.com/diff/eth:0x8E1C5A8c5d8C33ed0eC756d6f4006f2D875bA083/eth:0x2FC2a2dB562046C732d3aB0f4e1c1F62C3eE8e3E)
- L1AssetRouter: no serious changes (https://disco.l2beat.com/diff/eth:0x2386Bc2E26f39b72f0D4FDE0c07D68e4eEFfC725/eth:0x47eec6F57c7E84391Ba6C9Ac976537d0DB0bb257)
- L1GenesisUpgrade: minor changes due to adding zksync OS (https://disco.l2beat.com/diff/eth:0x390bc10e854e137d2625573272b3fEe2C615eBA4/eth:0x5C9B360aB320a23692c9E81006ddB15de991ab65)
- ServerNotifier: added tracking of scheduled protocol upgrade timestamps (https://disco.l2beat.com/diff/eth:0x555D040F4A089D1dF14B372a87C5aF8FA37BDB7A/eth:0xDc64B98F394A8bf980F777631352029C9114e2e6)
- ValidatorTimelock: cosmetic diff (https://disco.l2beat.com/diff/eth:0x6086051f93412F550C0820e76f0fbE85F64C7ef8/eth:0x406f329645E323B1bd1C020a219e30E6DAf4f899)
- ChainTypeManager: removed one minor genesis state check (https://disco.l2beat.com/diff/eth:0x4aB7204e4205c96C32E23ADa9191720976dC084f/eth:0x191D1D51a9CBe988E69ad3D27eFab60663e5ed61)
- Diamond proxy: cleaned up errors (https://disco.l2beat.com/diff/eth:0x32400084C286CF3E17e7B677ea9583e60a000324/eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B)
- Admin, Getters facets: added zksync OS flag and two new tx types: priority and upgrade (https://disco.l2beat.com/diff/eth:0x37CefD5b44c131FEf27e9Bc542e5B77A177A7253/eth:0x8C653b99f18Eb3bAb927519990bfC281500b0De6, https://disco.l2beat.com/diff/eth:0x1666124221622eb6154306Ea9BA87043e8be88B2/eth:0x1807f10E686E5Cd6A655cF7343f093a7372cAf34)
- Mailbox facet: modified minimal trx gas computation for zksyncOS (https://disco.l2beat.com/diff/eth:0x1e34aB39a9682149165ddeCc0583d238A5448B45/eth:0x3Be4B380F277Cb02dF56712667f7F8FA1Ca1536d)
- Executor facet: added logic to commit batches with zksyncOS (https://disco.l2beat.com/diff/eth:0x0597CaA8A823A699d7CD9E62B5E5d4153FF82691/eth:0x6fB87A1dd4DE3bDbB96f2FA9ac7FCb74b7d4C792)
- DualVerifier: added owner to add and remove plonk and fflonk verifiers with different versions (https://disco.l2beat.com/diff/eth:0x4d335C5C08FEc91a39965351AbB6E315ad2e9ff3/eth:0x28E31e2B74bc38c6cd58CF282807fCBa8C00C529)

Has Governance contract that is set as owner for many contracts, allows transparent and shadow proposals.

## Initial discovery

```diff
+   Status: CREATED
    contract Diamond (eth:0x0583Ef2B6416cb7B287406438B940E4d99680C5B)
    +++ description: The main contract defining the Layer 2. Operator actions like commiting blocks, providing ZK proofs and executing batches ultimately target this contract which then processes transactions. During batch execution it processes L1 --> L2 and L2 --> L1 transactions.
```

```diff
+   Status: CREATED
    contract ChainTypeManager (eth:0x08A1D2962fC29AA46e869A1E7561112cc1026EfA)
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. Defines L2 diamond contract versions, creation and upgrade data and the proof system for all ZK stack chains connected to it. ZK chains are children of this central contract and can only upgrade to versions that were previously registered here. The current protocol version is 0,29,0.
```

```diff
+   Status: CREATED
    contract L1NativeTokenVault (eth:0x0A0F8912162Ff83A036883dbaDA42efF647a3065)
    +++ description: Canonical central asset escrow for all ZK stack chains.
```

```diff
+   Status: CREATED
    contract ChainAdminOwnable (eth:0x0a8a2473cc5731575a94f58F470851Bc6695B5B8)
    +++ description: A governance proxy that lets eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9 act through it.
```

```diff
+   Status: CREATED
    contract DualVerifier (eth:0x28E31e2B74bc38c6cd58CF282807fCBa8C00C529)
    +++ description: A router contract for verifiers. Routes verification requests to the corresponding fflonk or plonk verifiers depending on the supplied proof type and version.
```

```diff
+   Status: CREATED
    contract ChainAdminOwnable (eth:0x2d6E82F1f8fba89a67cc8d742B12633db4732Ca7)
    +++ description: A governance proxy that lets eth:0xB272B188855128c10a933Edb62CC64c22B1f3754 act through it.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x34f56Ba641aC59E897c6179ffeCAe9769fbfC90C)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RollupL1DAValidator (eth:0x45D594304087A359dC60a502f5c35d62DfeCDDA7)
    +++ description: Contract that verifies the data availability of ethereum calldata and blobs. Can be used by ZK stack rollups as the L1 part of a DAValidator pair.
```

```diff
+   Status: CREATED
    contract L1GenesisUpgrade (eth:0x5C9B360aB320a23692c9E81006ddB15de991ab65)
    +++ description: Diamond implementation code to initialize new ZK chains. Used to set their chainID.
```

```diff
+   Status: CREATED
    contract L1Nullifier (eth:0x5E5a72077dFB354Dfe61200b8f31fa491F9B9Cea)
    +++ description: Contract responsible for bookkeeping L1 bridging transactions. Used to finalize withdrawals and reclaim failed deposits. Does not escrow funds.
```

```diff
+   Status: CREATED
    contract L1VerifierFflonk (eth:0x60aDfa0b7dEd57e0f1e251417769B6dbd1056208)
    +++ description: Verifies a zk-SNARK proof using an implementation of the fflonk proof system.
```

```diff
+   Status: CREATED
    contract L1MessageRoot (eth:0x783e8Cb57366888F84d815fd53c3aeE99b2d6d37)
    +++ description: Aggregates remote bridge message roots from all ZK stack chains. To be used with the Gateway when deployed.
```

```diff
+   Status: CREATED
    contract BridgeHub (eth:0x7a38c18a229Ef8a0AE7104Ba272A46280f2d59Cb)
    +++ description: [FORK] This contract is not the standard hub contract from the Elastic network but a local fork for ADI chain. The main registry (hub) for chain contracts (supports more than ADI chain) and central entrypoint for bridge transactions. Stores important mappings like from chainId to diamond address, from chainId to parent CTM, from chainId to base token etc. A clone of Bridgehub is also deployed on each L2 chain, but this clone is only used on settlement layers.
```

```diff
+   Status: CREATED
    contract ProxyAdmin (eth:0x8140aBB60c9AfB5241D90af948Cfa7644b2D3217)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (eth:0x8253F33026c49A430963FE3991441c02175bda95)
    +++ description: Allows scheduling transparent and shadow proposals, 'securityCouncil' role can execute without delay.
```

```diff
+   Status: CREATED
    contract L1VerifierPlonk (eth:0x8F870CF6621AEaF6026dFfc77f484FdAb370c4Ba)
    +++ description: Verifies a zk-SNARK proof using an implementation of the PlonK proof system.
```

```diff
+   Status: CREATED
    contract L1ChainAssetHandler (eth:0x924E0145347243a94C5C69e372Ca52c77f8e6CF1)
    +++ description: Specialized contract for managing chain assets, i.e. chain migrations.
```

```diff
+   Status: CREATED
    contract RollupDAManager (eth:0x96A4B3Dd2F3cd3717b7D0c9d1aF8e110CAaD787e)
    +++ description: Simple registry for allowed DA address pairs for the 'rollup' data availability mode (can be permanently enforced with isPermanentRollup=true). Rollup DA address pairs (especially the L1 part) usually point to contracts that validate if data was made available on Ethereum.
```

```diff
+   Status: CREATED
    contract CTMDeploymentTracker (eth:0xaCD4a320f8a45abE71756B85DF519201d041EA5f)
    +++ description: Asset deployment tracker where the 'asset' is a ChainTypeManager. The registering of asset IDs for ChainTypeManagers is necessary to be able to migrate them to a given settlement layer, for example the Gateway.
```

```diff
+   Status: CREATED
    contract ADI Multisig 2 (eth:0xB272B188855128c10a933Edb62CC64c22B1f3754)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ServerNotifier (eth:0xd477bd7f14F9A26ebd51827EFB1d40a41f71b70C)
    +++ description: A simple contract that can be called by the ChainAdmin to emit notifications about chain migrations.
```

```diff
+   Status: CREATED
    contract ValidatorTimelock (eth:0xE28cAc160C2a79dFA1fbd2169AC5fa5d061cf186)
    +++ description: Intermediary contract between the *Validators* and the central diamond contract that delays block execution (ie withdrawals and other L2 --> L1 messages) by 0s.
```

```diff
+   Status: CREATED
    contract L1AssetRouter (eth:0xf25227EFAD2046d19777A4CA540b5C016Df7fe7A)
    +++ description: Part of the v26 upgrade: Canonical central asset router for all ZK stack chains (not escrowing funds).
```

```diff
+   Status: CREATED
    contract ADI Multisig 1 (eth:0xF50293Ac52f987122DcD67Eda0cFb34E9d7a0Cf9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (eth:0xfA8B5EA9b8d36a72Eb0ba66Cc7aBc83d9deeC3B8)
    +++ description: Legacy bridge for depositing ERC20 tokens to ADI Chain.
```
