Generated with discovered.json: 0xca420a93f8930886c79f2f29f184a2127cb58b91

# Diff at Wed, 16 Dec 2026 11:49:53 GMT:

- id: d8b4cfc7
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7152a933df17180783d6b6b2d4fbb3f2596c9870 block: 1796304023
- current timestamp: 1797419451

## Description

StakeManager: the active validator set shrinks from 100 to 99 validators.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      values.currentValidatorSetSize:
-        100
+        99
    }
```

Generated with discovered.json: 0xdb81dafc1683009000a621ce83becfd9d2ab8a6f

# Diff at Mon, 14 Dec 2026 23:36:44 GMT:

- id: 97fddfac
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@fb8312e76045c0ba2ae86b5df4bc2093a3d83b89 block: 1796304023
- current timestamp: 1796304023

## Description

Add missing verified upgrade and verifier-update permissions on axelar, polygon-pos, shibarium, and scroll.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304023 (main branch discovery), not current.

```diff
    contract Governance (eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      directlyReceivedPermissions.0:
+        {"permission":"interact","from":"eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71","description":"update any address in the Registry's contract map, add or remove exit predicates, and map tokens (a registered predicate can move tokens out of the DepositManager).","role":".governance"}
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71","description":"update any address in the Registry's contract map, add or remove exit predicates, and map tokens (a registered predicate can move tokens out of the DepositManager).","role":".governance","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"},{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
    }
```

Generated with discovered.json: 0xbc8cfff5752808d42d121fc46843eb315ae7c73d

# Diff at Mon, 14 Dec 2026 17:53:10 GMT:

- id: 25283c80
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796304023
- current timestamp: 1796304023

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304023 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576"]
    }
```

```diff
    contract CustomPredicate (eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) [polygonposbridge/CustomPredicate] {
    +++ description: Predicate that forwards proven exit data to the root contract instead of moving tokens. It holds no tokens.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ERC20EscrowPredicate (eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) [polygonposbridge/EscrowPredicateImmutable] {
    +++ description: Immutable escrow (predicate) for one token type. Only the RootChainManager can lock deposits and release them on proven exits.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StateSender (eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) [polygonposbridge/StateSender] {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract WithdrawManager (eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922) [polygonposbridge/WithdrawManager] {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      values.$bytecodeAddresses:
+        ["eth:0x092dceCC2D8d2C840E0e4DEDecC40d8CADCcee8d","eth:0x494E56414C49445f524F4f545F544f5f4348494C"]
    }
```

```diff
    contract MintableERC1155Predicate (eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x732c616464726573732C616464726573732C7569","eth:0x7420626520616E2061646D696e20746F20726576","eth:0x756C74696E67206172726179206C656E6774684D"]
    }
```

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) [polygonposbridge/Registry] {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ERC721PredicateBurnOnly (eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b) [polygonposbridge/PredicateBurnOnly] {
    +++ description: Legacy plasma exit predicate of the WithdrawManager. Users start withdrawals of burnt tokens here. Its exit challenge function is empty, so exits cannot be challenged.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DepositManager (eth:0x401F6c983eA34274ec46f84D70b31C151321188b) [polygonposbridge/DepositManager] {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      values.$bytecodeAddresses:
+        ["eth:0x686F756C64206368616E67654f6E6C7920676F76"]
    }
```

```diff
    contract ERC20Predicate (eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576","eth:0x756363656564416363657373436F6e74726F6c3A"]
    }
```

```diff
    contract PolygonMultisig2 (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) [polygonposbridge/MintBurnPredicate] {
    +++ description: Immutable predicate that burns deposited tokens and mints them again on proven exits. It holds no tokens. Only the RootChainManager can call it.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StakingNFT (eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) [polygonposbridge/StakingNFT] {
    +++ description: NFT that represents each validator slot. The holder controls the validator.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ERC20PredicateBurnOnly (eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0) [polygonposbridge/PredicateBurnOnly] {
    +++ description: Legacy plasma exit predicate of the WithdrawManager. Users start withdrawals of burnt tokens here. Its exit challenge function is empty, so exits cannot be challenged.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      values.$bytecodeAddresses:
+        ["eth:0x092dceCC2D8d2C840E0e4DEDecC40d8CADCcee8d","eth:0x1d1c985b9CD9995C88199c9bdb4819985a5b1959"]
    }
```

```diff
    contract EventsHub (eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) [polygonposbridge/EventsHub] {
    +++ description: Emits staking events on behalf of the StakeManager and the validator share contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Governance (eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract EtherPredicate (eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RootChain (eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      values.$bytecodeAddresses:
+        ["eth:0x125B9D985B1a5908189BDc8818DA185A5B881A59"]
    }
```

```diff
    contract MintableERC721Predicate (eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576"]
    }
```

```diff
    contract ValidatorPass (eth:0x938529C189525e9a03c66C417D337BE9B5762bA4) [polygon-pos/ValidatorPass] {
    +++ description: Validator entry gate registered in the Registry under `validatorPass`. The StakeManager only admits new validators approved here.
      values.$bytecodeAddresses:
+        ["eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"]
    }
```

```diff
    contract MintableERC20Predicate (eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x756363656564416363657373436F6e74726F6c3A"]
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) [polygonposbridge/RootChainManagerMigrator] {
    +++ description: Main configuration contract to manage tokens, token types and the escrows (predicates) for each token type. It is the entry point for deposits and withdrawals and verifies exits against the checkpoints of the checkpoint manager.
      values.$bytecodeAddresses:
+        ["eth:0x20766572696679696e67436f6E74726163742C62","eth:0x616374696F6e2875696e74323536206e6F6e6365","eth:0x616374696f6E3A20494E56414C49445F5349474E","eth:0x7420626520616E2061646D696e20746F20726576","eth:0x7472696e672076657273696f6e2c616464726573","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"]
    }
```

```diff
    contract MaticWETH (eth:0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8) [polygon-pos/MaticWETH] {
    +++ description: Wrapped ETH of the legacy plasma bridge. The DepositManager wraps ETH deposits here, so this contract holds that ETH.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StakingInfo (eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) [polygonposbridge/StakingInfo] {
    +++ description: Contains logging and getter functions about staking.
      values.$bytecodeAddresses:
+        ["eth:0x0C2E4Cee640d8cADcceE8d040DAD2E6dac2E8c6d"]
    }
```

```diff
    contract ValidatorShareFactory (eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642) [polygonposbridge/ValidatorShareFactory] {
    +++ description: Deploys the ValidatorShare proxy through which delegators stake with a validator.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Timelock (eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) [polygon-pos/Timelock] {
    +++ description: A standard timelock with access control. Proposers can also cancel queued transactions. The current minimum delay is 0s.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ChainExitERC1155Predicate (eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576","eth:0x756C74696e67206172726179206C656E67746843"]
    }
```

```diff
    contract ExitNFT (eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) [polygonposbridge/ExitNFT] {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ERC721Predicate (eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0xda68fe07f97364a07a8f8f358e49641c462e9d16

# Diff at Mon, 07 Dec 2026 10:11:25 GMT:

- id: c7fd1969
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796304023
- current timestamp: 1796304023

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796304023 (main branch discovery), not current.

```diff
    contract PolygonMultisig2 (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract StakingNFT (eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) [polygonposbridge/StakingNFT] {
    +++ description: NFT that represents each validator slot. The holder controls the validator.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) [polygonposbridge/RootChainManagerMigrator] {
    +++ description: Main configuration contract to manage tokens, token types and the escrows (predicates) for each token type. It is the entry point for deposits and withdrawals and verifies exits against the checkpoints of the checkpoint manager.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xe314ba4b277a1b8097f19c319911a83df30c3f37

# Diff at Thu, 03 Dec 2026 13:30:21 GMT:

- id: f8e05a7e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@346073d66f04ed36382ddd93b601928808fc14f4 block: 1795438946
- current timestamp: 1796304023

## Description

PolygonMultisig2, which maps root tokens to child tokens, lost a signer and is now 4 of 12.

Governance lowered the StakeManager checkpoint reward from 64,500 to 35,000 POL.

## Watched changes

```diff
    contract PolygonMultisig2 (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.10:
-        "eth:0x54DFA4B635E7eB98515fEBA81d360A3871739277"
      values.multisigThreshold:
-        "4 of 13 (31%)"
+        "4 of 12 (33%)"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      values.CHECKPOINT_REWARD:
-        "64500000000000000000000"
+        "35000000000000000000000"
    }
```

Generated with discovered.json: 0xa7ce0d2568266968e6dedb83532ccbd6e7fdf19e

# Diff at Mon, 23 Nov 2026 13:15:15 GMT:

- id: b38ff126
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cbbd6f48aaf404a6ee31dd19d75c5784adc4ae84 block: 1794986377
- current timestamp: 1795438946

## Description

The Katana Foundation Engineering/Security Multisig added one signer and swapped two, on L1 and L2. It is now 2 of 6.

## Watched changes

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x0Acac1D1c7536378542ca783d7FcaF37348A378d"
      values.$members.2:
-        "eth:0x8B9F18bcDD5838bB1bd4B3d6410e45DF813b782B"
+        "eth:0xFd6F4310817fCa819Fc59671DEFFad218136d56A"
      values.$members.3:
-        "eth:0xD9478f759a13Bfa1d9dAB3cDF5ff0C099d5EfCFC"
+        "eth:0x14E7737b48D7783d551C5cf516a6B65f309d3741"
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "2 of 6 (33%)"
    }
```

Generated with discovered.json: 0x6b7a0a2eea054e38a0a5bfc61b3911847e15af05

# Diff at Wed, 18 Nov 2026 08:06:35 GMT:

- id: da9c368f
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fa80c425ecedcb44587e1b61eab58150a95b0145 block: 1794320161
- current timestamp: 1794986377

## Description

PolygonMultisig2, which maps new tokens in the RootChainManager, swapped two signers and added one. The threshold is unchanged, now 4 of 13.

## Watched changes

```diff
    contract PolygonMultisig2 (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xfB948CB3fE208fd067d36768B2bACd5dCF886066"
      values.$members.4:
-        "eth:0x6Ab87a62E250A5EB09a53Fca832B9Bda480c3890"
+        "eth:0x5F050BECf0746E4E95C4dB3254eA0E9a56268C0d"
      values.$members.7:
-        "eth:0x6B2Ba82994A1606605af1F11E50DA0b2B0cee6e6"
+        "eth:0xb20d2bA1C74744a0Df7852f62BF802AbC8e4d91E"
      values.multisigThreshold:
-        "4 of 12 (33%)"
+        "4 of 13 (31%)"
    }
```

Generated with discovered.json: 0x49a3b25e66fa11a28b631b577ea581fed2e83546

# Diff at Tue, 10 Nov 2026 14:29:54 GMT:

- id: 3029b595
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@28ea16426fac1900c2fffd1cec3ecc6b84981c76 block: 1793874843
- current timestamp: 1794320161

## Description

StakeManager upgraded by the PolygonMultisig through the Timelock (no delay): https://disco.l2beat.com/diff/eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e/eth:0x1D9eE26F794676acF56baC9A479F766403D0f5cC
- The StakeManagerExtension logic (commission rates, checkpoint reward params) is folded into the StakeManager, which no longer delegatecalls it.
- The same transaction called the new one-off `reinitializeValidatorState()`: the total stake that checkpoint signatures are measured against was recomputed from the validator records and rose by 21.48M POL (0.58%). The old value had drifted below the sum of the records (a double subtraction before 2022, per the source comment), so the 2/3+1 threshold was slightly too low.
- Governance lost `setCurrentEpoch()`. The EventsHub is now read from the Registry on every use. The Heimdall fee of a new validator is credited to its signer instead of the NFT owner.
- Unchanged: validator entry is still gated by the ValidatorPass registered in the Registry.

Config: added the new StakeManager shape, removed the StakeManagerExtension template and name.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      sourceHashes.1:
-        "0x8d3d310e7641961f0013dcc2f82e93a2956413df438a44b49c3f084f0167a0d9"
+        "0xf47b38d50a3c5613a4080d9d7b86dc0c42e1682871d547eb64fd07fe6907f4e4"
      values.$implementation:
-        "eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e"
+        "eth:0x1D9eE26F794676acF56baC9A479F766403D0f5cC"
      values.$pastUpgrades.10:
+        ["2026-11-05T17:02:23.000Z","0xbabf3846d7fd3022d55d1d5d86f41ecfa7466d8b4110e990b97fd5c28103fdb0",["eth:0x1D9eE26F794676acF56baC9A479F766403D0f5cC"]]
      values.$upgradeCount:
-        10
+        11
      values.extensionCode:
-        "eth:0xef49Ea6996073752b6840CDA34773FFA78F78166"
      values.implementation:
-        "eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e"
+        "eth:0x1D9eE26F794676acF56baC9A479F766403D0f5cC"
      implementationNames.eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e:
-        "StakeManager"
      implementationNames.eth:0x1D9eE26F794676acF56baC9A479F766403D0f5cC:
+        "StakeManager"
    }
```

```diff
-   Status: DELETED
    contract StakeManagerExtension (eth:0xef49Ea6996073752b6840CDA34773FFA78F78166) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../StakeManager/StakeManager.sol                  |  235 +-
 .../StakeManagerExtension.sol => /dev/null         | 2883 --------------------
 2 files changed, 106 insertions(+), 3012 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793874843 (main branch discovery), not current.

```diff
    contract StakeManagerExtension (eth:0xef49Ea6996073752b6840CDA34773FFA78F78166) [N/A] {
    +++ description: None
      template:
-        "polygon-pos/StakeManagerExtension"
      description:
-        "Logic that the StakeManager delegatecalls to update checkpoint reward parameters and commission rates and to migrate validator data. Its own storage is unused."
      values.latestSignerUpdateEpoch:
+        [0,0,0,0,0]
      values.signers:
+        []
      values.validatorAuction:
+        [[0,0,"eth:0x0000000000000000000000000000000000000000",false,"0x"],[0,0,"eth:0x0000000000000000000000000000000000000000",false,"0x"],[0,0,"eth:0x0000000000000000000000000000000000000000",false,"0x"],[0,0,"eth:0x0000000000000000000000000000000000000000",false,"0x"],[0,0,"eth:0x0000000000000000000000000000000000000000",false,"0x"]]
      values.validators:
+        [[0,0,0,0,0,"eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",0,0,0,0,0,0],[0,0,0,0,0,"eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",0,0,0,0,0,0],[0,0,0,0,0,"eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",0,0,0,0,0,0],[0,0,0,0,0,"eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",0,0,0,0,0,0],[0,0,0,0,0,"eth:0x0000000000000000000000000000000000000000","eth:0x0000000000000000000000000000000000000000",0,0,0,0,0,0]]
      values.validatorStateChanges:
+        [[0,0],[0,0],[0,0],[0,0],[0,0]]
      category:
-        {"name":"Local Infrastructure","priority":5}
      errors:
+        {"latestSignerUpdateEpoch":"Processing error occurred.","validatorAuction":"Processing error occurred.","validators":"Processing error occurred.","validatorStateChanges":"Processing error occurred."}
    }
```

Generated with discovered.json: 0x591ad21d2343f4417db26bbc4868aa204c6c9a62

# Diff at Thu, 05 Nov 2026 10:35:30 GMT:

- id: 61ae758f
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ed3b78ee5d7973829dff175055ab7e54cc7df91 block: 1792144380
- current timestamp: 1793874843

## Description

The active validator set shrank from 104 to 100 validators (cap 105). The Polygon Labs Engineering/Security Multisig, a member of the PolygonMultisig, added an eighth signer with the threshold unchanged, now 2 of 8.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      values.currentValidatorSetSize:
-        104
+        100
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xFD621b24968F64E3f14E7a099538ae13e1381417"
      values.multisigThreshold:
-        "2 of 7 (29%)"
+        "2 of 8 (25%)"
    }
```

Generated with discovered.json: 0x191dd372d41a986c8b24fc272909feb7fcbb8acd

# Diff at Fri, 16 Oct 2026 15:41:09 GMT:

- id: 4c830b56
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fb5631b3f310638441a584e1a8740a9dc717c3ca block: 1792144380
- current timestamp: 1792144380

## Description

Config-only: every contract now has a template with a description and category. New templates for the Timelock, the remaining predicates, EventsHub, MaticWETH, ValidatorShareFactory and StakeManagerExtension. The RootChainManager admin and mapper roles are modelled as permissions, and so are the upgrade rights of the proxy owner of RootChain, DepositManager, WithdrawManager and Governance. Discovery no longer follows `childChainManagerAddress`, an address on Polygon PoS that happens to hold a library on Ethereum.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792144380 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract CustomPredicate (eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) [polygonposbridge/CustomPredicate] {
    +++ description: Predicate that forwards proven exit data to the root contract instead of moving tokens. It holds no tokens.
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
+++ severity: MEDIUM
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
+++ severity: MEDIUM
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
      template:
+        "polygonposbridge/CustomPredicate"
      description:
+        "Predicate that forwards proven exit data to the root contract instead of moving tokens. It holds no tokens."
      fieldMeta:
+        {"managersAC":{"severity":"MEDIUM"},"defaultAdminAC":{"severity":"MEDIUM"}}
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract ERC20EscrowPredicate (eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) [polygonposbridge/EscrowPredicateImmutable] {
    +++ description: Immutable escrow (predicate) for one token type. Only the RootChainManager can lock deposits and release them on proven exits.
      template:
+        "polygonposbridge/EscrowPredicateImmutable"
      description:
+        "Immutable escrow (predicate) for one token type. Only the RootChainManager can lock deposits and release them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract WithdrawManager (eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922) [polygonposbridge/WithdrawManager] {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract MintableERC1155Predicate (eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]}}
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      template:
+        "polygonposbridge/predicate"
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) [polygonposbridge/Registry] {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ERC721PredicateBurnOnly (eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b) [polygonposbridge/PredicateBurnOnly] {
    +++ description: Legacy plasma exit predicate of the WithdrawManager. Users start withdrawals of burnt tokens here. Its exit challenge function is empty, so exits cannot be challenged.
      template:
+        "polygonposbridge/PredicateBurnOnly"
      description:
+        "Legacy plasma exit predicate of the WithdrawManager. Users start withdrawals of burnt tokens here. Its exit challenge function is empty, so exits cannot be challenged."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract DepositManager (eth:0x401F6c983eA34274ec46f84D70b31C151321188b) [polygonposbridge/DepositManager] {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ERC20Predicate (eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract PolygonMultisig2 (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      name:
-        "GnosisSafe"
+        "PolygonMultisig2"
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","description":"map new root tokens to child tokens and token types.","role":".mapperAC"}]
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) [polygonposbridge/MintBurnPredicate] {
    +++ description: Immutable predicate that burns deposited tokens and mints them again on proven exits. It holds no tokens. Only the RootChainManager can call it.
      template:
+        "polygonposbridge/MintBurnPredicate"
      description:
+        "Immutable predicate that burns deposited tokens and mints them again on proven exits. It holds no tokens. Only the RootChainManager can call it."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    EOA (eth:0x4580559314cbBd84B595a6EC52e4dF5cdD54EFc4) {
    +++ description: None
      receivedPermissions.0.description:
-        "issue and revoke the single-use passes that new Polygon PoS validators need to join the validator set."
+        "approve new validators to join the Polygon PoS validator set."
    }
```

```diff
    contract StakingNFT (eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) [polygonposbridge/StakingNFT] {
    +++ description: NFT that represents each validator slot. The holder controls the validator.
      description:
+        "NFT that represents each validator slot. The holder controls the validator."
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract ERC20PredicateBurnOnly (eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0) [polygonposbridge/PredicateBurnOnly] {
    +++ description: Legacy plasma exit predicate of the WithdrawManager. Users start withdrawals of burnt tokens here. Its exit challenge function is empty, so exits cannot be challenged.
      template:
+        "polygonposbridge/PredicateBurnOnly"
      description:
+        "Legacy plasma exit predicate of the WithdrawManager. Users start withdrawals of burnt tokens here. Its exit challenge function is empty, so exits cannot be challenged."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
-   Status: DELETED
    contract RootChainInitialImplementation (eth:0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84) [N/A]
    +++ description: None
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake.
      description:
-        "Manages the Polygon PoS validator set."
+        "Manages the validator set, stakes and rewards. The RootChain uses it to check that each checkpoint is signed by more than 2/3 of the stake."
    }
```

```diff
    contract EventsHub (eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) [polygonposbridge/EventsHub] {
    +++ description: Emits staking events on behalf of the StakeManager and the validator share contracts.
      template:
+        "polygonposbridge/EventsHub"
      description:
+        "Emits staking events on behalf of the StakeManager and the validator share contracts."
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract Governance (eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      directlyReceivedPermissions.0.role:
-        ".defaultAdminAC"
+        ".passIssuerAC"
      directlyReceivedPermissions.0.description:
-        "grant and revoke the role that issues validator passes."
+        "approve new validators to join the Polygon PoS validator set."
      directlyReceivedPermissions.1.role:
-        ".passIssuerAC"
+        ".defaultAdminAC"
      directlyReceivedPermissions.1.description:
-        "issue and revoke the single-use passes that new Polygon PoS validators need to join the validator set."
+        "grant and revoke the role that approves new validators."
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract EtherPredicate (eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RootChain (eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract MintableERC721Predicate (eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ValidatorPass (eth:0x938529C189525e9a03c66C417D337BE9B5762bA4) [polygon-pos/ValidatorPass] {
    +++ description: Validator entry gate registered in the Registry under `validatorPass`. The StakeManager only admits new validators approved here.
      description:
-        "Validator entry gate registered in the Registry under `validatorPass`. The StakeManager only admits a new validator who redeems a single-use pass bound to their address, consensus key and delegation choice."
+        "Validator entry gate registered in the Registry under `validatorPass`. The StakeManager only admits new validators approved here."
    }
```

```diff
    contract MintableERC20Predicate (eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
      template:
+        "polygonposbridge/predicate"
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) [polygonposbridge/RootChainManagerMigrator] {
    +++ description: Main configuration contract to manage tokens, token types and the escrows (predicates) for each token type. It is the entry point for deposits and withdrawals and verifies exits against the checkpoints of the checkpoint manager.
+++ severity: MEDIUM
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
+++ severity: MEDIUM
      values.mapperAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4"]
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35","description":"forward exit data to root contracts.","role":".managersAC"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.6:
+        {"permission":"interact","from":"eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68","description":"move any tokens to or from the escrow.","role":".managersAC"}
      description:
+        "Main configuration contract to manage tokens, token types and the escrows (predicates) for each token type. It is the entry point for deposits and withdrawals and verifies exits against the checkpoints of the checkpoint manager."
      fieldMeta:
+        {"defaultAdminAC":{"severity":"MEDIUM"},"mapperAC":{"severity":"MEDIUM"},"migrator":{"severity":"MEDIUM"}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract MaticWETH (eth:0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8) [polygon-pos/MaticWETH] {
    +++ description: Wrapped ETH of the legacy plasma bridge. The DepositManager wraps ETH deposits here, so this contract holds that ETH.
      template:
+        "polygon-pos/MaticWETH"
      description:
+        "Wrapped ETH of the legacy plasma bridge. The DepositManager wraps ETH deposits here, so this contract holds that ETH."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract StakingInfo (eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) [polygonposbridge/StakingInfo] {
    +++ description: Contains logging and getter functions about staking.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
-   Status: DELETED
    contract MerklePatriciaProof (eth:0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa) [N/A]
    +++ description: None
```

```diff
    contract ValidatorShareFactory (eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642) [polygonposbridge/ValidatorShareFactory] {
    +++ description: Deploys the ValidatorShare proxy through which delegators stake with a validator.
      template:
+        "polygonposbridge/ValidatorShareFactory"
      description:
+        "Deploys the ValidatorShare proxy through which delegators stake with a validator."
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract Timelock (eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) [polygon-pos/Timelock] {
    +++ description: A standard timelock with access control. Proposers can also cancel queued transactions. The current minimum delay is 0s.
+++ severity: MEDIUM
      values.executorAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
+++ severity: HIGH
      values.minDelayFormatted:
+        "0s"
+++ severity: MEDIUM
      values.proposerAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
+++ severity: MEDIUM
      values.timelockAdminAC:
+        ["eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"]
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0x401F6c983eA34274ec46f84D70b31C151321188b","description":"can update the root chain it references.","role":".owner"},{"permission":"interact","from":"eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287","description":"can delete arbitrary checkpoints.","role":".owner"},{"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"grant and revoke the role that issues validator passes.","role":".defaultAdminAC","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"}]},{"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"issue and revoke the single-use passes that new Polygon PoS validators need to join the validator set.","role":".passIssuerAC","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"}]},{"permission":"upgrade","from":"eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","role":"admin"},{"permission":"upgrade","from":"eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7","role":"admin"},{"permission":"upgrade","from":"eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","role":"admin"},{"permission":"upgrade","from":"eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","role":"admin"},{"permission":"upgrade","from":"eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","role":"admin"},{"permission":"upgrade","from":"eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","role":"admin"},{"permission":"upgrade","from":"eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","role":"admin"},{"permission":"upgrade","from":"eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4","role":"admin"},{"permission":"upgrade","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","role":"admin"},{"permission":"upgrade","from":"eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","role":"admin"}]
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0x401F6c983eA34274ec46f84D70b31C151321188b","description":"can update the root chain it references.","role":".owner"}
      directlyReceivedPermissions.2:
+        {"permission":"interact","from":"eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287","description":"can delete arbitrary checkpoints.","role":".owner"}
      directlyReceivedPermissions.3:
+        {"permission":"interact","from":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"manage all access control roles and change the minimum delay.","role":".timelockAdminAC"}
      directlyReceivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","role":"admin"}
      directlyReceivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922","role":".owner"}
      directlyReceivedPermissions.6:
+        {"permission":"upgrade","from":"eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7","role":"admin"}
      directlyReceivedPermissions.7:
+        {"permission":"upgrade","from":"eth:0x401F6c983eA34274ec46f84D70b31C151321188b","role":".owner"}
      directlyReceivedPermissions.8:
+        {"permission":"upgrade","from":"eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","role":"admin"}
      directlyReceivedPermissions.9:
+        {"permission":"upgrade","from":"eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","role":"admin"}
      directlyReceivedPermissions.10:
+        {"permission":"upgrade","from":"eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","role":"admin"}
      directlyReceivedPermissions.11:
+        {"permission":"upgrade","from":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48","role":".owner"}
      directlyReceivedPermissions.12:
+        {"permission":"upgrade","from":"eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","role":"admin"}
      directlyReceivedPermissions.13:
+        {"permission":"upgrade","from":"eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287","role":".owner"}
      directlyReceivedPermissions.14:
+        {"permission":"upgrade","from":"eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","role":"admin"}
      directlyReceivedPermissions.15:
+        {"permission":"upgrade","from":"eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4","role":"admin"}
      directlyReceivedPermissions.16:
+        {"permission":"upgrade","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","role":"admin"}
      directlyReceivedPermissions.17:
+        {"permission":"upgrade","from":"eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","role":"admin"}
      template:
+        "polygon-pos/Timelock"
      description:
+        "A standard timelock with access control. Proposers can also cancel queued transactions. The current minimum delay is 0s."
      fieldMeta:
+        {"getMinDelay":{"severity":"HIGH"},"minDelayFormatted":{"severity":"HIGH"},"accessControl":{"severity":"MEDIUM"},"timelockAdminAC":{"severity":"MEDIUM"},"proposerAC":{"severity":"MEDIUM"},"executorAC":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ChainExitERC1155Predicate (eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313","eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      values.defaultAdminAC:
+        ["eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"]
      values.managersAC:
+        ["eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313","eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
      template:
+        "polygonposbridge/predicate"
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ExitNFT (eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) [polygonposbridge/ExitNFT] {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract ERC721Predicate (eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract StakeManagerExtension (eth:0xef49Ea6996073752b6840CDA34773FFA78F78166) [polygon-pos/StakeManagerExtension] {
    +++ description: Logic that the StakeManager delegatecalls to update checkpoint reward parameters and commission rates and to migrate validator data. Its own storage is unused.
      template:
+        "polygon-pos/StakeManagerExtension"
      description:
+        "Logic that the StakeManager delegatecalls to update checkpoint reward parameters and commission rates and to migrate validator data. Its own storage is unused."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35","description":"manage the roles of the predicate.","role":".defaultAdminAC"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x401F6c983eA34274ec46f84D70b31C151321188b","description":"can update the root chain it references.","role":".owner","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287","description":"can delete arbitrary checkpoints.","role":".owner","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.9:
+        {"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"approve new validators to join the Polygon PoS validator set.","role":".passIssuerAC","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"},{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.10:
+        {"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"grant and revoke the role that approves new validators.","role":".defaultAdminAC","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"},{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.13:
+        {"permission":"interact","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","description":"map new root tokens to child tokens and token types.","role":".mapperAC"}
      receivedPermissions.14:
+        {"permission":"interact","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","description":"replace the checkpoint manager and the state sender, register predicates, remap or unmap tokens and manage all roles. A malicious checkpoint manager can authorize arbitrary exits from all escrows.","role":".defaultAdminAC"}
      receivedPermissions.15:
+        {"permission":"interact","from":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"execute transactions that are ready.","role":".executorAC"}
      receivedPermissions.16:
+        {"permission":"interact","from":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"manage all access control roles and change the minimum delay.","role":".timelockAdminAC","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.17:
+        {"permission":"interact","from":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"propose and cancel transactions.","role":".proposerAC"}
      receivedPermissions.19:
+        {"permission":"upgrade","from":"eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.20:
+        {"permission":"upgrade","from":"eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922","role":".owner","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.21:
+        {"permission":"upgrade","from":"eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.22:
+        {"permission":"upgrade","from":"eth:0x401F6c983eA34274ec46f84D70b31C151321188b","role":".owner","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.23:
+        {"permission":"upgrade","from":"eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.24:
+        {"permission":"upgrade","from":"eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.25:
+        {"permission":"upgrade","from":"eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.26:
+        {"permission":"upgrade","from":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48","role":".owner","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.27:
+        {"permission":"upgrade","from":"eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.28:
+        {"permission":"upgrade","from":"eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287","role":".owner","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.29:
+        {"permission":"upgrade","from":"eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.30:
+        {"permission":"upgrade","from":"eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.31:
+        {"permission":"upgrade","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      receivedPermissions.33:
+        {"permission":"upgrade","from":"eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","role":"admin","via":[{"address":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","role":".executorAC"}]
    }
```

Generated with discovered.json: 0xa7cd9551eb4c744b6cf7f288416de68fc987dfae

# Diff at Fri, 16 Oct 2026 10:10:31 GMT:

- id: f07f7540
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e45e14a922cef8b526f3f802ae97d6b7542cacb7 block: 1790851314
- current timestamp: 1792144380

## Description

StakeManager upgrade (PIP-91): joining the validator set now needs a single-use pass from the ValidatorPass module registered in the Registry. The pass binds the validator address, consensus key and delegation choice, and expires. Polygon governance (Polygon Multisig via Timelock and Governance, no delay) and the EOA eth:0x4580559314cbBd84B595a6EC52e4dF5cdD54EFc4 can issue and revoke passes. Entry stays capped at `validatorThreshold`. Validator auctions (`startAuction`, `confirmAuctionBid`, `dethroneAndStake`), `slash`, `unjail`, the SlashingManager path in `transferFunds` and the initializers are removed. Removing the ValidatorPass from the Registry makes entry below the cap permissionless again.
- https://disco.l2beat.com/diff/eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c/eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      sourceHashes.1:
-        "0xc1bf1e1ffffdb1c23aebc663048d79f349bed55ade9d09b835d75d291c6d4f61"
+        "0x8d3d310e7641961f0013dcc2f82e93a2956413df438a44b49c3f084f0167a0d9"
      values.$implementation:
-        "eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
+        "eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e"
      values.$pastUpgrades.9:
+        ["2026-10-13T09:57:59.000Z","0x53ddccd09c36bde3691fc33282b54679019dad1f4f8aa9fdee0d44cd45b1ab65",["eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e"]]
      values.$upgradeCount:
-        9
+        10
      values.implementation:
-        "eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
+        "eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e"
+++ description: Validator entry gate read from the Registry on every new stake. While set, a new validator must redeem a pass from it. The zero address makes entry permissionless up to the validator cap.
+++ severity: HIGH
      values.validatorPass:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x938529C189525e9a03c66C417D337BE9B5762bA4"
      implementationNames.eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c:
-        "StakeManager"
      implementationNames.eth:0x428D1067b33B2bCa826cF66344dbEcBd5AA6506e:
+        "StakeManager"
    }
```

```diff
    contract Governance (eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"grant and revoke the role that issues validator passes.","role":".defaultAdminAC"},{"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"issue and revoke the single-use passes that new Polygon PoS validators need to join the validator set.","role":".passIssuerAC"}]
    }
```

```diff
    contract Timelock (eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) [N/A] {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"grant and revoke the role that issues validator passes.","role":".defaultAdminAC","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"}]}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x938529C189525e9a03c66C417D337BE9B5762bA4","description":"issue and revoke the single-use passes that new Polygon PoS validators need to join the validator set.","role":".passIssuerAC","via":[{"address":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"}]}
    }
```

```diff
+   Status: CREATED
    contract ValidatorPass (eth:0x938529C189525e9a03c66C417D337BE9B5762bA4) [polygon-pos/ValidatorPass]
    +++ description: Validator entry gate registered in the Registry under `validatorPass`. The StakeManager only admits a new validator who redeems a single-use pass bound to their address, consensus key and delegation choice.
```

## Source code changes

```diff
.../StakeManager/StakeManager.sol                  | 1276 +++---
 .../projects/polygon-pos/.flat/ValidatorPass.sol   | 4366 ++++++++++++++++++++
 2 files changed, 4970 insertions(+), 672 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790851314 (main branch discovery), not current.

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.auctionPeriod:
-        20
      values.replacementCoolDown:
-        2018083
+++ description: Validator entry gate read from the Registry on every new stake. While set, a new validator must redeem a pass from it. The zero address makes entry permissionless up to the validator cap.
+++ severity: HIGH
      values.validatorPass:
+        "eth:0x0000000000000000000000000000000000000000"
      fieldMeta.replacementCoolDown:
-        {"severity":"HIGH","description":"startAuction() can only be called after this epoch (compare with current epoch). this effectively closes the validator set if the cap is hit because no validators can be replaced."}
      fieldMeta.validatorPass:
+        {"severity":"HIGH","description":"Validator entry gate read from the Registry on every new stake. While set, a new validator must redeem a pass from it. The zero address makes entry permissionless up to the validator cap."}
    }
```

Generated with discovered.json: 0x855eb34c6e9145bd7dfc8c0869442a60654eadc1

# Diff at Thu, 01 Oct 2026 11:10:42 GMT:

- id: b4dad704
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed7cdd77b1978c118fb9b1f824ae6cb10dfb566e block: 1789472720
- current timestamp: 1790851314

## Description

StakeManager `CHECKPOINT_REWARD` raised by the PolygonMultisig (via Governance) from ~25,213 to 64,500 POL per checkpoint (tx 0x2f5cad77ffd2601301287b7644cea34fe0d5b5424e620791c2aff83db484ae2c). The active validator set shrank from 105 to 104.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.CHECKPOINT_REWARD:
-        "25212785388127853881278"
+        "64500000000000000000000"
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0x5ab50aa739229e9593503b2156ab5680df322504

# Diff at Tue, 15 Sep 2026 11:46:43 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a35dcf63dd3a2006e7759c0ac66a3c7d5e615ed9 block: 1785325317
- current timestamp: 1789472720

## Description

MS signer change.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.3:
-        "eth:0x1319279d6d54dB0883F7bAF822191c7184Db0c3d"
+        "eth:0x28260fD38F737e98F1599eCd385d4eB13C5A7A1f"
    }
```

Generated with discovered.json: 0x90f6379a1418b3063004b1537d36a0f65566660f

# Diff at Wed, 29 Jul 2026 11:43:14 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fc71653df107a65d06ec19257b0c3f4f6ed070d block: 1784815601
- current timestamp: 1785325317

## Description

Two members were removed from the Safe that holds the Polygon RootChainManager's token-mapping role. The threshold remains 4, leaving a 4-of-12 Safe instead of 4-of-14.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.7:
-        "eth:0xF045025C845E786E343Df30cC6f67ec6BB822b34"
      values.$members.9:
-        "eth:0xe76c5A6DA94Ed348a80869f26eBd0e5e082664b9"
      values.multisigThreshold:
-        "4 of 14 (29%)"
+        "4 of 12 (33%)"
    }
```

Generated with discovered.json: 0x845a35a11f9962731ffec2d1d481530f80dc7474

# Diff at Thu, 23 Jul 2026 14:08:13 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@efd03446560a8d585747f124c71622cbfa33fca4 block: 1784624105
- current timestamp: 1784815601

## Description

Two signers were rotated in one Safe. The Polygon Labs Engineering/Security Multisig rotated one signer and removed another, while the validator set grew from 102 to 105 (max).

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x2100482bc290716DE46e38046EeD343cfb1aC740"
      values.$members.1:
+        "eth:0x61Cb29AF9E503f0e2d88717f388931f1d10DE768"
      values.$members.5:
-        "eth:0xdEb97974dfCC73178672205A1eadDc2BDeAc1Bd4"
      values.$members.8:
-        "eth:0x6624307a4f672ec5C289fBA196952902BB518dc0"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.currentValidatorSetSize:
-        102
+        105
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0xe0e8e6bBDef7bbcf8dF1F5Ac0ab9906BFe991d8B"
+        "eth:0xFB2a738AE435610354b132c4a4ee647558f663eb"
      values.$members.6:
-        "eth:0xED7cC82235A7757702475c8f77c7830c095FB5a2"
      values.multisigThreshold:
-        "2 of 8 (25%)"
+        "2 of 7 (29%)"
    }
```

Generated with discovered.json: 0xb5bb5746765c2dee75d2e4ff8881f0076e035496

# Diff at Tue, 21 Jul 2026 08:56:45 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f20722ea086c21a6e3dedded355fc3e24528daf0 block: 1784274549
- current timestamp: 1784624105

## Description

Add 4 signers to Multisig.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x9f02595fBFD199C4cBC02878fc9B2b2E07b0840C"
      values.$members.1:
+        "eth:0x1319279d6d54dB0883F7bAF822191c7184Db0c3d"
      values.$members.2:
+        "eth:0x6Ab87a62E250A5EB09a53Fca832B9Bda480c3890"
      values.$members.3:
+        "eth:0x573D7a729cfcF20B81D70732d625Ae31549B8b91"
      values.multisigThreshold:
-        "4 of 10 (40%)"
+        "4 of 14 (29%)"
    }
```

Generated with discovered.json: 0xc023a2c345d34755c8f4245b3685c9cdf9cad819

# Diff at Fri, 17 Jul 2026 07:50:25 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5a5b552776f13efe49c744667945e52e0a8f9718 block: 1782391177
- current timestamp: 1784274549

## Description

Vali added, signer rotated.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      values.$members.0:
-        "eth:0x6c20ea7778EA9F3Afd74Ce4538bc4D9d61E6ABb1"
+        "eth:0xFAc88BB6229F47A31A78F0Ba91E5a541Cb1866a3"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.currentValidatorSetSize:
-        101
+        102
    }
```

Generated with discovered.json: 0xb8ec4c6403e11fdeadb09fba9023e46997efcc2d

# Diff at Thu, 25 Jun 2026 12:43:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8df370c30d58cf2a24a9fe5df1aafba41971f447 block: 1781604054
- current timestamp: 1782391177

## Description

Activate [Zurich hardfork](https://github.com/0xPolygon/heimdall-v2/releases/tag/v0.9.0) with new heimdall id `heimdallv2-137`.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.currentValidatorSetSize:
-        102
+        101
    }
```

```diff
    contract RootChain (eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
+++ description: Fork identifier for the heimdall state bridge to bor (polygon execution). Changes with hard forks.
      values.heimdallId:
-        "0x7e10229e6df5851dc336f813dde0cf6559cd517f9ff1980e2e57e192ba3a2329"
+        "0xd982b078cdb2c4f7afb14b52c5127dd9206472cebd6e13a45f50c113cb9401af"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781604054 (main branch discovery), not current.

```diff
    contract RootChain (eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      fieldMeta:
+        {"heimdallId":{"description":"Fork identifier for the heimdall state bridge to bor (polygon execution). Changes with hard forks."}}
    }
```

Generated with discovered.json: 0xdb7bec85ec39506414134ac6a482cd9cc5c68bf5

# Diff at Tue, 16 Jun 2026 10:02:11 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b8fe7ad12211d67626f7d23839b5be1f7ba15bb5 block: 1780406469
- current timestamp: 1781604054

## Description

3 valis removed: vali set is open to join with min stake.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.CHECKPOINT_REWARD:
-        "29414916286149162861491"
+        "25212785388127853881278"
      values.currentValidatorSetSize:
-        105
+        102
    }
```

Generated with discovered.json: 0x600418befcb185972254ee51e97f55e82666588b

# Diff at Tue, 02 Jun 2026 13:22:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@63ce779d811ac540efbb445178f952fd5f075eb6 block: 1779963546
- current timestamp: 1780406469

## Description

Vali added, cap hit (validator set closed).

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      values.currentValidatorSetSize:
-        104
+        105
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xf02BE0dA37dB50BEFA5a525158aa94b50F81D4B2"
      values.$members.1:
+        "eth:0xe0e8e6bBDef7bbcf8dF1F5Ac0ab9906BFe991d8B"
      values.$members.2:
+        "eth:0x6Ab87a62E250A5EB09a53Fca832B9Bda480c3890"
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "2 of 8 (25%)"
    }
```

Generated with discovered.json: 0x6b3f32d89b813c35a759eebbb99e960990aa7790

# Diff at Tue, 02 Jun 2026 07:46:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b3a022e9c02d6a59e5bcdfd46e210ca78757cd63 block: 1779963546
- current timestamp: 1779963546

## Description

Config: add comments about the replacement auction.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779963546 (main branch discovery), not current.

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: Manages the Polygon PoS validator set.
      fieldMeta.replacementCoolDown:
+        {"severity":"HIGH","description":"startAuction() can only be called after this epoch (compare with current epoch). this effectively closes the validator set if the cap is hit because no validators can be replaced."}
      description:
+        "Manages the Polygon PoS validator set."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x9a772ae3d06ca307ac85a0cf4c5804ff022f494f

# Diff at Thu, 28 May 2026 13:08:28 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@66dc249f7108a6fbf8b6581aed0b7625deeebb2a block: 1779963546
- current timestamp: 1779963546

## Description

config: format values

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779963546 (main branch discovery), not current.

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [polygon-pos/StakeManager] {
    +++ description: None
+++ description: min POL stake for new validators
      values.minDeposit:
-        "100000000000000000000000"
+        "100,000"
      template:
+        "polygon-pos/StakeManager"
      fieldMeta:
+        {"minDeposit":{"description":"min POL stake for new validators"}}
      usedTypes:
+        [{"typeCaster":"Undecimal","arg":{"decimals":18}}]
    }
```

```diff
-   Status: DELETED
    contract  (eth:0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861) [N/A]
    +++ description: None
```

Generated with discovered.json: 0x0e655ef7ed0ce877dea09c221b3174ec14c4a03e

# Diff at Thu, 28 May 2026 10:20:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@26f05273885d7018b915500a4ca40ac82f676e4c block: 1778679802
- current timestamp: 1779963546

## Description

vali added (permissioned).

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [N/A] {
    +++ description: None
      values.currentValidatorSetSize:
-        103
+        104
    }
```

Generated with discovered.json: 0x8eb45392a9502b63371f95e673071e4c86d8ac7e

# Diff at Tue, 19 May 2026 11:44:16 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1d630d9c64f2d9431ff75a101bb6e0338cdffc9e block: 1778679802
- current timestamp: 1778679802

## Description

All shapes have to be defined on an implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1778679802 (main branch discovery), not current.

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) [polygonposbridge/RootChainManagerMigrator] {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","description":"move any tokens to or from the escrow.","role":".managersAC"}
    }
```

```diff
    contract ERC721Predicate (eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) [polygonposbridge/predicate] {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) [GnosisSafe] {
    +++ description: None
      receivedPermissions.5:
+        {"permission":"interact","from":"eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
    }
```

Generated with discovered.json: 0xefad4ab01eb138033d007fe802dffdbc1b8818fb

# Diff at Wed, 13 May 2026 13:45:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b18d53b57004d29236893505e028d7202c63b265 block: 1777964012
- current timestamp: 1778679802

## Description

adjust staking reward.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [N/A] {
    +++ description: None
      values.CHECKPOINT_REWARD:
-        "34695980000000000000000"
+        "29414916286149162861491"
    }
```

Generated with discovered.json: 0x5c4d889da3d26778734b8745a8c633d9d1355a89

# Diff at Fri, 08 May 2026 07:51:48 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777964012
- current timestamp: 1777964012

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777964012 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0xda2db56264809ae744116955fe8ee8083707b093633a4d3aa1713a6d5fc0ee1c"
+        "0xf34c01b1d573f2b4c943972dabba17c260d66ef834a1b063c3c5b1da0464b9dd"
    }
```

```diff
    contract CustomPredicate (eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xd873771bacc2ec458452d650f61ff1f7907e3a4fe09888ae8b93cd61125511fa"
+        "0x7c4e33a4135b3a62e916bcb2802aa4f8945c1e66d7573f0f9fbca21c778e41b6"
    }
```

```diff
    contract ERC20EscrowPredicate (eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x66815b2f8b05e9960d6f4c23ca95251145298d7577c32c5e029b90f9a4e38bbb"
+        "0x15161cf43cff2ba16a062022dc8d15a222bffabce8a72476414aebf244222cac"
    }
```

```diff
    contract StateSender (eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) [polygonposbridge/StateSender] {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      sourceHashes.0:
-        "0x2f6878db7119cba5b64851fc04d0bd822ce210db74bf11ca1255f000eb88065f"
+        "0x8122ee5d6f35571649314df7645c999b72a6e3e9cd4c3d1c5959b8dc6b4e625e"
    }
```

```diff
    contract WithdrawManager (eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922) [polygonposbridge/WithdrawManager] {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      sourceHashes.0:
-        "0x05029129ea02d46e1d659b46c83ec5822b7d15f5d332a3dd100436ebeabb01b4"
+        "0x90a87c94f5f2b145e9fae42691e8861b5ea0876e276b2b319e1649a8ca653efc"
      sourceHashes.1:
-        "0xda0990aeeb22bcf3c867d4f398d00bd7d2f15aef3add8c60800711185b34a09c"
+        "0x20e025af1bc435454d93b6cf985e145b760203b05705d1d0d720f50082830dcd"
    }
```

```diff
    contract MintableERC1155Predicate (eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x6bcd5917763490ae131f09d4c3a6866f1af10ca4a99f233b8965efaa8c358b6a"
+        "0x49ea7dca7ae9088144634bb910a7d879e4520293a4bd957c25a0b6451c9a7401"
    }
```

```diff
    contract ERC721PredicateBurnOnly (eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xf09e81f94877953f148b12864ec341367f4708956fbcd7803208c364bce87f8d"
+        "0x76759aacba9526feb38826dfeaf56f6a05126b41aafa260d8e2352cec2aa7faf"
    }
```

```diff
    contract DepositManager (eth:0x401F6c983eA34274ec46f84D70b31C151321188b) [polygonposbridge/DepositManager] {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      sourceHashes.0:
-        "0x56357b4fdb898e49aff0370db0c900b81a28004a5c5932d0cbe0f8ac8e017b39"
+        "0x826767fc628832843afce4ce17349ccba573103cab4c382945915b3995259b98"
      sourceHashes.1:
-        "0xc5b5f88996b07c7bbc95a43cde9d9dd36d460beb6780e633858131ed36e1cbc9"
+        "0x2a37aadf262f095a201912294cdccc6e935e1728d64f5e59a4367abca39f66e8"
    }
```

```diff
    contract ERC20Predicate (eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0xf159b16a5d3a5070602bdcce59b317b67354f3e0daade4bd67d39fc4b7e11476"
+        "0x5d61795be40290be89c2a606f418d8753d722c036da5a377e78b478b0f943f23"
    }
```

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x802005602f9307c4394cd8cee610c3c1373e6876b348605733983a5d3d5b9248"
+        "0xa96d5dc9c24c71deb1ce3b02a3968d5c15ce554913f1109dfb738637b57878b4"
    }
```

```diff
    contract StakingNFT (eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) [polygonposbridge/StakingNFT] {
    +++ description: None
      sourceHashes.0:
-        "0x3d5900e83820883d56342fee2c6ac21046702b686ae86d2ce5d2ac1beafe8b9e"
+        "0x2f8aae1745ceefd7a79c9084c0f5e89a6b621a77d901454f54a62f56fdc147c6"
    }
```

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract ERC20PredicateBurnOnly (eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x64ce795eece141785456d3e10df0bf177f0b6485ced89f7cce54661ef1c811ec"
+        "0x480f11a18ba73f3bf220b01ec644e804083a6af4470bc72e9eca19368e48249c"
    }
```

```diff
    contract RootChainInitialImplementation (eth:0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xd8261395dc342e63946716f52052725e094de2da9b6dca487e1f7cf3cecd797f"
+        "0x2ecfe72849c16d42666972e211bde424e9557dfe7cb1b16575ebfb8db2f47c42"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x5b260eb8b498c90359fa555e522f2fdd615857ea55e37c785de7da84915bfa7d"
+        "0xc1bf1e1ffffdb1c23aebc663048d79f349bed55ade9d09b835d75d291c6d4f61"
    }
```

```diff
    contract Governance (eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      sourceHashes.1:
-        "0x5a4efa55552545ebc05194d3649859f5731b5beb3358f26dadb38330cec78719"
+        "0xc574edf94d4eba85f85272edeca4466cf7e76f8b74a96462bcc5f165d91fa30a"
    }
```

```diff
    contract EtherPredicate (eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0x366c91202d3a2d7866e03ca63c5642da8ae32252a79ec9f171a4ddb75437df71"
+        "0x1d379529f4861356b1f5c2ddb0867a97ec594242a63138c07de67c371911e1fd"
    }
```

```diff
    contract RootChain (eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      sourceHashes.0:
-        "0xf3a9eafd244e85252bdcfb1873e8503ed1e03781a220e97d71c01fa9dc3a5b33"
+        "0x55cb29f4a614839999c9a82b8eaccc3353be9ebdf40ba77e07f3d1facb238603"
      sourceHashes.1:
-        "0xd35b67d8f30e644710988f565f06bbc06eee75ae1ed4b4d46c3e193266e7163c"
+        "0xde405d310b919ef415c91bb8c9596c5f8e0f51a3ad5a48adfe236585dc3c466b"
    }
```

```diff
    contract MintableERC721Predicate (eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0x4dcf96c463738c373c6726e2304e718115843041080f89a520d8d6fb2f357820"
+        "0x3aac7dba4d92121e6f73162e9a3b0ce4fcd60592f91f84e0cec3fdcaa492b5d9"
    }
```

```diff
    contract MintableERC20Predicate (eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x32f8c95c75000ff3e167903d7561c542e4365588e0a7c4cdc6651b3891a40591"
+        "0x800a9eaaca3f0ccd3542904caee78ecb2176a6fc4f885369f25c5fb6c59f1a76"
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) [polygonposbridge/RootChainManagerMigrator] {
    +++ description: None
      sourceHashes.1:
-        "0x4d461641f48e1fc41d08d5f5672126575c15044e75679ad3abcd25a23d4575d1"
+        "0x3c42aaa1ea018f27efac80dacecec3f56d62a2b8b92f2f0b56c487b57741b45f"
    }
```

```diff
    contract StakingInfo (eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) [polygonposbridge/StakingInfo] {
    +++ description: Contains logging and getter functions about staking.
      sourceHashes.0:
-        "0x6f083446e02260d9c548d8b66bfe0bf437ae747e1e7163a71a5f1a6c4cabcd54"
+        "0xea1573aa122981cf085a3aaaabcb1f9813d1d6ba6001cb885c34eb170e66b6d4"
    }
```

```diff
    contract ValidatorShareFactory (eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xe388adb0a2a9179ef6156bc2aff8d97746405656abea331f24a11da4b622a864"
+        "0x8f7d87ecf4962c0debd7c27f70578f289f834e812b890c16f7fe2f28f2a16070"
    }
```

```diff
    contract ChainExitERC1155Predicate (eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0xbde7c4ae6d29f2d5ac51feeb27ed9d65ea22f779fda4a41e97f24622dcf84a46"
+        "0x55412158ace37850905a083574e7c2bee354950e64b054dbe62a367ea114e41f"
    }
```

```diff
    contract ExitNFT (eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) [polygonposbridge/ExitNFT] {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      sourceHashes.0:
-        "0x8ab86a61175e5d05a7397611f3be4b4979a70b9c498bf772de63c31455e9393d"
+        "0x79ca55a0bab6b9581de67f17b6e3027ed214d46de02ad0ed742bbb843be00cfc"
    }
```

```diff
    contract ERC721Predicate (eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0xfb5adba76f3e09db109bb95a396cf305bba6d711df04b5bfd12b226816fc5556"
+        "0x3ba5e3b72dc8014129d816e9f97d23d3ff56b3b89c558939e6204ce70b662c26"
    }
```

```diff
    contract StakeManagerExtension (eth:0xef49Ea6996073752b6840CDA34773FFA78F78166) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x0efa258772085a1651cde756807a2fa451169f701ccba9eae9d4e25cb85fa558"
+        "0x57d72ce45f5d84b0fb87ef076c7f586f53cfa9a985152dc17148249e6a365670"
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

Generated with discovered.json: 0x450dff9b983476be3cba4b83f715e6e0aa74f142

# Diff at Tue, 05 May 2026 10:22:36 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777964012
- current timestamp: 1777964012

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777964012 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract CustomPredicate (eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) {
    +++ description: None
      deployerAddress:
+        "eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"
    }
```

```diff
    contract ERC20EscrowPredicate (eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      deployerAddress:
+        "eth:0x80b12BD0F1793BF6CEa767Fa83Eb2068eaa17DC8"
    }
```

```diff
    contract StateSender (eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract WithdrawManager (eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract MintableERC1155Predicate (eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      deployerAddress:
+        "eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"
    }
```

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract ERC721PredicateBurnOnly (eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b) {
    +++ description: None
      deployerAddress:
+        "eth:0x11222a5d5DA8AdaE9e715C843D729E71D285AA3A"
    }
```

```diff
    contract DepositManager (eth:0x401F6c983eA34274ec46f84D70b31C151321188b) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract ERC20Predicate (eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) {
    +++ description: None
      deployerAddress:
+        "eth:0xfd550689c459422ee351b5fa1f1360F1e34588AB"
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      deployerAddress:
+        "eth:0x80b12BD0F1793BF6CEa767Fa83Eb2068eaa17DC8"
    }
```

```diff
    contract StakingNFT (eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) {
    +++ description: None
      deployerAddress:
+        "eth:0xeD44D1CFfB91e163CB7126bdEeA83959f175dB37"
    }
```

```diff
    contract ERC20PredicateBurnOnly (eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0) {
    +++ description: None
      deployerAddress:
+        "eth:0x11222a5d5DA8AdaE9e715C843D729E71D285AA3A"
    }
```

```diff
    contract RootChainInitialImplementation (eth:0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84) {
    +++ description: None
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract EventsHub (eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      deployerAddress:
+        "eth:0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
    }
```

```diff
    contract Governance (eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract EtherPredicate (eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract RootChain (eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract MintableERC721Predicate (eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract MintableERC20Predicate (eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      deployerAddress:
+        "eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"
    }
```

```diff
    contract Polygon Labs Engineering/Security Multisig (eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052) {
    +++ description: None
      deployerAddress:
+        "eth:0xeD44D1CFfB91e163CB7126bdEeA83959f175dB37"
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract MaticWETH (eth:0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8) {
    +++ description: None
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract StakingInfo (eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: Contains logging and getter functions about staking.
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract MerklePatriciaProof (eth:0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract ValidatorShareFactory (eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642) {
    +++ description: None
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract Timelock (eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      deployerAddress:
+        "eth:0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
    }
```

```diff
    contract  (eth:0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861) {
    +++ description: None
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract ChainExitERC1155Predicate (eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      deployerAddress:
+        "eth:0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"
    }
```

```diff
    contract ExitNFT (eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      deployerAddress:
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract ERC721Predicate (eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      deployerAddress:
+        "eth:0xdcFAE11C70F1575faB9d6Bd389a6188aE5524A56"
    }
```

```diff
    contract StakeManagerExtension (eth:0xef49Ea6996073752b6840CDA34773FFA78F78166) {
    +++ description: None
      deployerAddress:
+        "eth:0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      deployerAddress:
+        "eth:0x78655080b65f42E2ceE5FA5673689CC44D4E1cFC"
    }
```

Generated with discovered.json: 0x201421096dc104c95bb1e112b55f0a3c842e4179

# Diff at Tue, 05 May 2026 06:55:33 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@26382144ce3c79862aee73e15f619d0a40458aae block: 1776866125
- current timestamp: 1777964012

## Description

formatting and minimal refactor for the ERC20PredicateBurnOnly: https://disco.l2beat.com/diff/eth:0x626fb210bf50e201ED62cA2705c16DE2a53DC966/eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0 .

## Watched changes

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      values.erc20Predicate:
-        "eth:0x626fb210bf50e201ED62cA2705c16DE2a53DC966"
+        "eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        103
    }
```

```diff
-   Status: DELETED
    contract ERC20PredicateBurnOnly (eth:0x626fb210bf50e201ED62cA2705c16DE2a53DC966)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20PredicateBurnOnly (eth:0x4EeA1780c06709D7FA0BCaA6D0f1aB29673586c0)
    +++ description: None
```

## Source code changes

```diff
.../ERC20PredicateBurnOnly.sol                     | 469 ++++++++-------------
 1 file changed, 185 insertions(+), 284 deletions(-)
```

Generated with discovered.json: 0x88c90056b38c5c63760674a52efc79cb4e5c8c96

# Diff at Wed, 22 Apr 2026 13:57:02 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b0c9883f4f9da8504a0490bf6e80c8c08daa0cb0 block: 1775561522
- current timestamp: 1776866125

## Description

vali removed.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0x380da56e00ec0a417ad741b5e8bc884e951c030b

# Diff at Tue, 07 Apr 2026 11:33:16 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6939c1061ac26e2572f4c6c6aafc9329a8ef2113 block: 1774353663
- current timestamp: 1775561522

## Description

New validator.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0x1512fd03bbaee8dab57d1e8c460780e93588ebad

# Diff at Tue, 24 Mar 2026 12:02:24 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@eea8d762719901a50aabccb689d291326ce8830c block: 1772461597
- current timestamp: 1774353663

## Description

vali removed.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0xabdeac3c6d3865045bc1cf0fb61c0bd9daf69494

# Diff at Mon, 02 Mar 2026 14:27:55 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5ab64a0fd4565502c09ba45d0cdeaafd479dc9b8 block: 1772088852
- current timestamp: 1772461597

## Description

ms changes, new validatorShare address.

## Watched changes

```diff
    contract StateSender (eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      values.REGISTRATIONS.9:
+        "eth:0x0356e303B375D5a11D9Eb7d57DBF544FeE6972C9"
    }
```

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      values.getValidatorShareAddress:
-        "eth:0xFB3a3A64E12FA787a6b709BF57834bdAD958d797"
+        "eth:0xBe63B977ABBAA99fC0243e208340c530Dd4ee9E8"
    }
```

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) {
    +++ description: None
      values.$members.1:
-        "eth:0xEad77b01ea770839F7f576Cd1516Ff6A298d9dB2"
+        "eth:0xEB5EeE1F1650b821E0d3a87C1341d85b3a16EA72"
      values.$members.2:
-        "eth:0xAb76AE6926371B82Af3652cCBABefBBA56270adC"
+        "eth:0x8B9F18bcDD5838bB1bd4B3d6410e45DF813b782B"
      values.$members.3:
-        "eth:0xAb3506507449bF1880f3337825efd19ac89E235E"
+        "eth:0xD9478f759a13Bfa1d9dAB3cDF5ff0C099d5EfCFC"
      values.$members.4:
-        "eth:0xcAB31b6A7b4d2eCd562A09e2BfA46535a18862f9"
+        "eth:0x3038B4DBf022E80169b2A068290d4a3A8b87D3b5"
      values.$threshold:
-        3
+        2
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0x27a26cc6be659c310b85e352f35491bd3b759afc

# Diff at Thu, 26 Feb 2026 06:55:31 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1ebcaaf3f82908bc9d26f2fe45104052f35d6bba block: 1771253818
- current timestamp: 1772088852

## Description

vali added, rewards decrease by 6.5%.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.CHECKPOINT_REWARD:
-        "37108000000000000000000"
+        "34695980000000000000000"
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0x4dc9df3263a452e24a10a45eb06938203767238b

# Diff at Mon, 16 Feb 2026 14:58:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bb0201789c97cc74af8432f172609bc8ef3357f0 block: 1770815888
- current timestamp: 1771253818

## Description

vali removo.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0xee7d85908708124aad28fea8538cc68c931d861b

# Diff at Wed, 11 Feb 2026 13:19:17 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@141974a80471f8dbed910bc3deae728f2ae1bec7 block: 1770035188
- current timestamp: 1770815888

## Description

vali added.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0xb27d505ee1d040eb4582fa67fd58452639d7a50d

# Diff at Wed, 28 Jan 2026 13:28:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c9622efccc03e90f3e3da4283b4873ee6b8197d6 block: 1769000103
- current timestamp: 1769606705

## Description

add mappings for tokens via pos- / and plasma bridge (used in polygon interop plugin).

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1769000103 (main branch discovery), not current.

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      template:
+        "polygonposbridge/Registry"
      description:
+        "Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'."
    }
```

```diff
-   Status: DELETED
    contract ValidatorShare (eth:0xFB3a3A64E12FA787a6b709BF57834bdAD958d797)
    +++ description: None
```

Generated with discovered.json: 0xd3d772defe767848597eb21aa0aa5387f5a4b55e

# Diff at Wed, 21 Jan 2026 12:56:10 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@244fb212545a72797e49afed711b24371c1ca962 block: 1768817836
- current timestamp: 1769000103

## Description

ms change.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) {
    +++ description: None
      values.$members.4:
-        "eth:0xfd5E854b73a239c9052d89C53D1313f5AfB860ac"
+        "eth:0x6624307a4f672ec5C289fBA196952902BB518dc0"
    }
```

Generated with discovered.json: 0xf36b99662b83385ed3ff578fc7a3e05a25a74a78

# Diff at Mon, 19 Jan 2026 10:41:47 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fedbf0b580d39c802d10691add7e94f6a4b53464 block: 1768372119
- current timestamp: 1768817836

## Description

Upgrade of the ValidatorShare contract (the contract that implements the delegation token for each validator):
- validator share tokens (dPOL___) are now transferable

## Watched changes

```diff
    contract Registry (eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      values.getValidatorShareAddress:
-        "eth:0x7e94d6cAbb20114b22a088d828772645f68CC67B"
+        "eth:0xFB3a3A64E12FA787a6b709BF57834bdAD958d797"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.minDeposit:
-        "1000000000000000000"
+        "100000000000000000000000"
    }
```

```diff
-   Status: DELETED
    contract ValidatorShare (eth:0x7e94d6cAbb20114b22a088d828772645f68CC67B)
    +++ description: None
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      values.$members.7:
-        "eth:0x06f2caFB5276B11bAA6679ABE49D5A5C0A911f5B"
+        "eth:0xdA66Df3920091eF4B54782B9463587c314DAdD41"
    }
```

```diff
+   Status: CREATED
    contract ValidatorShare (eth:0xFB3a3A64E12FA787a6b709BF57834bdAD958d797)
    +++ description: None
```

## Source code changes

```diff
.../{.flat@1768372119 => .flat}/ValidatorShare.sol | 517 ++++++++++++++++-----
 1 file changed, 407 insertions(+), 110 deletions(-)
```

Generated with discovered.json: 0x36c75c26f1691d801fc8a3402cffbe4defa113b5

# Diff at Wed, 14 Jan 2026 06:29:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@109a5d8ec861590e65983ea0257074c65c29ed21 block: 1767796862
- current timestamp: 1768372119

## Description

Two members added to mapper multisig, vali added.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) {
    +++ description: None
      values.$members.0:
+        "eth:0x6c20ea7778EA9F3Afd74Ce4538bc4D9d61E6ABb1"
      values.$members.1:
+        "eth:0xdEb97974dfCC73178672205A1eadDc2BDeAc1Bd4"
      values.multisigThreshold:
-        "4 of 8 (50%)"
+        "4 of 10 (40%)"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0xb92c4864910fe157e8592ea57c81b1caecd7717c

# Diff at Wed, 07 Jan 2026 14:42:22 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3e74ab9b13ecd61cbe4ef6104ebbb10b35ae037e block: 1767007913
- current timestamp: 1767796862

## Description

vali added.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        103
+        104
    }
```

Generated with discovered.json: 0x817c9843fe37ef352f3fdc5f83a759840d1dfb0d

# Diff at Mon, 29 Dec 2025 11:33:00 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@515d3131558dba4f5723e3914cca96f65c2d38d1 block: 1766409364
- current timestamp: 1767007913

## Description

Added validator.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        103
    }
```

Generated with discovered.json: 0x598209d4b60851a69f816e46bb1417a8c45f97a8

# Diff at Mon, 22 Dec 2025 13:17:11 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec298bd11932360ded4da7b1d8484fb988e7cc02 block: 1765784278
- current timestamp: 1766409364

## Description

+1 vali.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        103
+        104
    }
```

Generated with discovered.json: 0xd9e08989fb8a83873d878b314c683d87371baa01

# Diff at Mon, 15 Dec 2025 07:39:04 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@01bd5cf49d2c730434200bf3da519a23d7ab0c66 block: 1765280918
- current timestamp: 1765784278

## Description

sub ms change.

## Watched changes

```diff
    contract Katana Foundation Engineering/Security Multisig (eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a) {
    +++ description: None
      values.$members.2:
-        "eth:0x54c401eD03D086fE13221E5422165f3b024265d9"
+        "eth:0xAb76AE6926371B82Af3652cCBABefBBA56270adC"
    }
```

Generated with discovered.json: 0x8220aab2e8f3cdc50fbb378f98aa2277eccbfd3f

# Diff at Tue, 09 Dec 2025 11:49:51 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ed25b2aa28d6ab9faa5f06bc943948919be9627d block: 1763987381
- current timestamp: 1765280918

## Description

vali removed.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        103
    }
```

Generated with discovered.json: 0x7bdbc7767a12d547ada0155feb0814e4a5e78e99

# Diff at Mon, 24 Nov 2025 12:30:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a7f22580fca8d48e9cc5f7f28da38d6b8725e891 block: 1761643008
- current timestamp: 1763987381

## Description

vali added.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0x6b3be109a853454ad5b79b78dbcf83b009aa4b25

# Diff at Tue, 28 Oct 2025 09:18:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@090e135db1084f4a9678d6bf1cb0ff5e854903ea block: 1761060009
- current timestamp: 1761643008

## Description

vali rm.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0xca91ce0b5d242835e18af42fa9b0c75de0249f1f

# Diff at Tue, 21 Oct 2025 15:21:26 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d52ad2c1af6ac3243376427c1aab587fd7b34800 block: 1760536617
- current timestamp: 1761060009

## Description

multisig member change.

## Watched changes

```diff
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4) {
    +++ description: None
      values.$members.0:
+        "eth:0xF045025C845E786E343Df30cC6f67ec6BB822b34"
      values.$members.6:
-        "eth:0x4Fb38Ca1b96f8694229486636cabe029BdcdbBe7"
    }
```

Generated with discovered.json: 0xe7b626b2f9d27577913c9f9cb54219f89afc27e7

# Diff at Wed, 15 Oct 2025 13:58:15 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3b2c8898ebe0c61228f50617e2de65973094dd39 block: 1758802148
- current timestamp: 1760536617

## Description

vali added.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0x49ed7d8c357d21f671e8bf9ece413ba47a849914

# Diff at Mon, 06 Oct 2025 15:22:56 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e58bd9f0913161b35e2a2c65f233464591d4f28b block: 1758802148
- current timestamp: 1758802148

## Description

Config: added description to field.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758802148 (main branch discovery), not current.

```diff
    contract StakingInfo (eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: Contains logging and getter functions about staking.
      fieldMeta:
+        {"getAccountStateRoot":{"description":"Merkle root of a tree of validator balances."}}
    }
```

Generated with discovered.json: 0x1a5d5e8b88e09d9975dd7355e5bf1dca560883ec

# Diff at Thu, 25 Sep 2025 12:25:32 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0baa1255a33ce1a02b431265f21e07fd28f2de49 block: 1758537508
- current timestamp: 1758802148

## Description

vali removed.

config: added act permission in the governance contract.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758537508 (main branch discovery), not current.

```diff
    contract Timelock (eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48","role":".owner"}]
    }
```

Generated with discovered.json: 0xfb40664525cb27185abc3bad0e3b1a144ee517e0

# Diff at Mon, 22 Sep 2025 10:39:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3aa102df1ae0b60ff981cfe12b1d0c919b4c2704 block: 1756995439
- current timestamp: 1758537508

## Description

one vali added.

## Watched changes

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0x7993b8a3ba77e6aa11b73897afbddcd8326397a7

# Diff at Fri, 12 Sep 2025 08:17:20 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2848a07919ddccf9d9ca1c6779dbcc184bdeb3b3 block: 1756995439
- current timestamp: 1756995439

## Description

Config: add polygonpos predicate access control permissions.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1756995439 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
    }
```

```diff
    contract ERC20Predicate (eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
    }
```

```diff
    contract EtherPredicate (eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
    }
```

```diff
    contract MintableERC721Predicate (eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.managersAC:
+        ["eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","description":"move any tokens to or from the escrow.","role":".managersAC"}]
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
    }
```

Generated with discovered.json: 0x64ed115d330b7770ecb5e0b48e454e8407721ead

# Diff at Thu, 04 Sep 2025 14:18:29 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@d743f6902f92e327733e86997dce78d4197e750f block: 1756124354
- current timestamp: 1756995439

## Description

- [ERC20Predicate](https://disco.l2beat.com/diff/eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB/eth:0x1F4c1E0afBeb5b5B86d7722549274434b29884F6): added a `migrateTokens` function that can be called by managers. [Here](https://app.blocksec.com/explorer/tx/eth/0x3b4c28808336605520ed240fee7ef8e7dd2cfd0f0509082cd9c099fd60c6e0f1) an example of a migration of a token (USDT). By looking at the example, a "migration" in this context means moving out funds from the bridge through an arbitrary call to the token contract, with the goal of migrating canonical tokens to a an external or native version.
- The ERC20Predicate manager is the "RootChainManager" contract, so its implementation has been updated as well to allow for token migration. Upgrade [here](https://disco.l2beat.com/diff/eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE/eth:0xF0235dCa8fb0D3999685724dCBB9DD00c5d62DFa). A "migration manager" role has been added. Only USDT can be migrated as it is hardcoded and the `updateTokenMigrationStatus` function checks that the `rootToken` is USDT. The migrator is ofc the PolygonMultisig.

## Watched changes

```diff
    contract ERC20Predicate (eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      sourceHashes.1:
-        "0xdb2c7a7688883aa90817563334c9613daee6ccad8d086ff273d6b484340444ab"
+        "0xf159b16a5d3a5070602bdcce59b317b67354f3e0daade4bd67d39fc4b7e11476"
      values.$implementation:
-        "eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
+        "eth:0x1F4c1E0afBeb5b5B86d7722549274434b29884F6"
      values.$pastUpgrades.4:
+        ["2025-08-26T13:11:11.000Z","0xfd9678899c41baea6024682e80529ab4971f2ec9c3a36bd074d15e7a3a095718",["eth:0x1F4c1E0afBeb5b5B86d7722549274434b29884F6"]]
      values.$upgradeCount:
-        4
+        5
      values.implementation:
-        "eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
+        "eth:0x1F4c1E0afBeb5b5B86d7722549274434b29884F6"
      implementationNames.eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB:
-        "ERC20Predicate"
      implementationNames.eth:0x1F4c1E0afBeb5b5B86d7722549274434b29884F6:
+        "ERC20Predicate"
    }
```

```diff
    contract StakeManager (eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

```diff
    contract RootChainManager (eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      template:
-        "polygonposbridge/RootChainManager"
+        "polygonposbridge/RootChainManagerMigrator"
      sourceHashes.1:
-        "0x0f4d3951fb826a28e98a0923400b0173d459b26141d47b08227689849ce11141"
+        "0x4d461641f48e1fc41d08d5f5672126575c15044e75679ad3abcd25a23d4575d1"
      description:
-        "Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router."
      values.$implementation:
-        "eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE"
+        "eth:0xF0235dCa8fb0D3999685724dCBB9DD00c5d62DFa"
      values.$pastUpgrades.12:
+        ["2025-08-26T13:11:11.000Z","0xfd9678899c41baea6024682e80529ab4971f2ec9c3a36bd074d15e7a3a095718",["eth:0xF0235dCa8fb0D3999685724dCBB9DD00c5d62DFa"]]
      values.$upgradeCount:
-        12
+        13
      values.implementation:
-        "eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE"
+        "eth:0xF0235dCa8fb0D3999685724dCBB9DD00c5d62DFa"
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MAPPER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4"]},"MIGRATION_MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]}}
      values.MIGRATION_MANAGER_ROLE:
+        "0x739a51874800ca2ea551f6738888eda63da7b0ffed906ab18243498239604e96"
      values.migrator:
+        ["eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]
      values.USDT_ADDRESS:
+        "eth:0xdAC17F958D2ee523a2206206994597C13D831ec7"
      implementationNames.eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE:
-        "RootChainManager"
      implementationNames.eth:0xF0235dCa8fb0D3999685724dCBB9DD00c5d62DFa:
+        "RootChainManager"
    }
```

```diff
    contract PolygonMultisig (eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","description":"can migrate the canonically bridged USDT token to a native or external version.","role":".migrator"}
    }
```

```diff
+   Status: CREATED
    contract GnosisSafe (eth:0x424bDE99FCfB68c5a1218fd3215caFfD031f19C4)
    +++ description: None
```

## Source code changes

```diff
.../ERC20Predicate/ERC20Predicate.sol              |  28 +
 .../polygon-pos/.flat/GnosisSafe/GnosisSafe.sol    | 953 +++++++++++++++++++++
 .../polygon-pos/.flat/GnosisSafe/Proxy.p.sol       |  39 +
 .../RootChainManager/RootChainManager.sol          |  95 +-
 4 files changed, 1113 insertions(+), 2 deletions(-)
```

Generated with discovered.json: 0x6dfacb46f648278740b92b158a7d79710f12972f

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x6631758febb7dcdcf5be8d8eb8d22bd51b77b4db

# Diff at Mon, 25 Aug 2025 13:11:30 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@ad220cb66b2845d84a69889aeb34f71bc5a0a6b0 block: 1755691047
- current timestamp: 1756124354

## Description

Upgraded to Safe v1.4.1

## Watched changes

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
      values.$implementation:
-        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.VERSION:
-        "1.3.0"
+        "1.4.1"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

## Source code changes

```diff
.../PolygonMultisig/Safe.sol}                      | 685 ++++++++++++---------
 1 file changed, 410 insertions(+), 275 deletions(-)
```

Generated with discovered.json: 0x4f6388ae4dd5b03eda3b2b57d9fd7ccdad3b3376

# Diff at Wed, 20 Aug 2025 11:58:05 GMT:

- chain: ethereum
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.comv>)
- comparing to: main@262b00e32d0a4e462cf5011a16f1fcaa9ed6d5a8 block: 1755010596
- current timestamp: 1755691047

## Description

Increased validator set to 105.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0xca7f926c175dfd83727d63cae7e91b5f03ba2266

# Diff at Tue, 12 Aug 2025 14:56:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e94498235c6c8b45d3e4bfb77316081ba540850a block: 1754482796
- current timestamp: 1755010596

## Description

vali set +1.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        103
+        104
    }
```

Generated with discovered.json: 0x62b3ff9e22c96504ffd1d81cb518477909259fc5

# Diff at Wed, 06 Aug 2025 12:20:02 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1702d91eebfba5d614c3470bbe1babe10fbe4c2b block: 1752576395
- current timestamp: 1754482796

## Description

polygon multisig members rotated.

## Watched changes

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      values.$members.0:
-        "eth:0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc"
+        "eth:0xAB4045C93e4eFFa9b325F706C9a690Ed00d08958"
      values.$members.2:
-        "eth:0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03"
+        "eth:0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a"
      values.$members.3:
-        "eth:0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a"
+        "eth:0x342EBaca3ACC54d6f5Ee78073FeC4af07f42B94e"
      values.$members.6:
-        "eth:0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25"
+        "eth:0x10cb290Fc4a5473460572ECF67B4C0cf06Da99A3"
      values.$members.7:
-        "eth:0x80D63799b1e08a80f73FB7a83264b5c31600bF3a"
+        "eth:0x06f2caFB5276B11bAA6679ABE49D5A5C0A911f5B"
      values.$members.8:
-        "eth:0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"
+        "eth:0x9d851f8b8751c5FbC09b9E74E6e68E9950949052"
    }
```

```diff
+   Status: CREATED
    contract Katana Foundation Engineering/Security Multisig (0x4e981bAe8E3cd06Ca911ffFE5504B2653ac1C38a)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Polygon Labs Engineering/Security Multisig (0x9d851f8b8751c5FbC09b9E74E6e68E9950949052)
    +++ description: None
```

## Source code changes

```diff
.../Security Multisig/GnosisSafeL2.sol             | 1032 +++++++++++++++++++
 .../Security Multisig/GnosisSafeProxy.p.sol        |   35 +
 .../Security Multisig/Safe.sol                     | 1088 ++++++++++++++++++++
 .../Security Multisig/SafeProxy.p.sol              |   37 +
 4 files changed, 2192 insertions(+)
```

Generated with discovered.json: 0x098c182881657bff3d30af9cd81019acb4439a73

# Diff at Tue, 15 Jul 2025 10:46:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fe7c3b2343ca7836e6a947e456ab91a6f0f6f592 block: 22865648
- current block number: 22924075

## Description

validator checkpoint reward decreased, 1 vali added.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.CHECKPOINT_REWARD:
-        "53870967741900000000000"
+        "37108000000000000000000"
      values.currentValidatorSetSize:
-        102
+        103
    }
```

Generated with discovered.json: 0x28533632e3fd3314abe52e3d2d2b42c7ff6e919e

# Diff at Mon, 14 Jul 2025 12:45:56 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22865648
- current block number: 22865648

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22865648 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      address:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
+        "eth:0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
      values.$pastUpgrades.0.2.0:
-        "0x46cA157573005281774be9be9a4187cce4ec1871"
+        "eth:0x46cA157573005281774be9be9a4187cce4ec1871"
      values.$pastUpgrades.1.2.0:
-        "0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"
+        "eth:0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"
      values.$pastUpgrades.2.2.0:
-        "0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"
+        "eth:0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"
      values.$pastUpgrades.3.2.0:
-        "0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
+        "eth:0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.implementation:
-        "0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
+        "eth:0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f:
-        "ERC1155PredicateProxy"
      implementationNames.0xCFA65db73cB45D458d0a98006d3d558b5e1F021d:
-        "ERC1155Predicate"
      implementationNames.eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f:
+        "ERC1155PredicateProxy"
      implementationNames.eth:0xCFA65db73cB45D458d0a98006d3d558b5e1F021d:
+        "ERC1155Predicate"
    }
```

```diff
    EOA  (0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03) {
    +++ description: None
      address:
-        "0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03"
+        "eth:0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03"
    }
```

```diff
    contract CustomPredicate (0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) {
    +++ description: None
      address:
-        "0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35"
+        "eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35"
      implementationNames.0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35:
-        "CustomPredicate"
      implementationNames.eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35:
+        "CustomPredicate"
    }
```

```diff
    EOA  (0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529) {
    +++ description: None
      address:
-        "0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529"
+        "eth:0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529"
    }
```

```diff
    EOA  (0x21A5418009C5d70db1552e7206Ed884F9Adb903A) {
    +++ description: None
      address:
-        "0x21A5418009C5d70db1552e7206Ed884F9Adb903A"
+        "eth:0x21A5418009C5d70db1552e7206Ed884F9Adb903A"
    }
```

```diff
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      address:
-        "0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4"
+        "eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4"
      values.rootChainManager:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      implementationNames.0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4:
-        "ERC20EscrowPredicate"
      implementationNames.eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4:
+        "ERC20EscrowPredicate"
    }
```

```diff
    contract StateSender (0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      address:
-        "0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
+        "eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
      values.owner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.REGISTRATIONS.0:
-        "0x401F6c983eA34274ec46f84D70b31C151321188b"
+        "eth:0x401F6c983eA34274ec46f84D70b31C151321188b"
      values.REGISTRATIONS.1:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.REGISTRATIONS.2:
-        "0x6566115bC9Aa71f8DbC2004A656B5956C55726a7"
+        "eth:0x6566115bC9Aa71f8DbC2004A656B5956C55726a7"
      values.REGISTRATIONS.3:
-        "0xb9516057dC40C92F91B6EbB2E3d04288cd0446F1"
+        "eth:0xb9516057dC40C92F91B6EbB2E3d04288cd0446F1"
      values.REGISTRATIONS.4:
-        "0x0D29aDA4c818A9f089107201eaCc6300e56E0d5c"
+        "eth:0x0D29aDA4c818A9f089107201eaCc6300e56E0d5c"
      values.REGISTRATIONS.5:
-        "0xfe5e5D361b2ad62c541bAb87C45a0B9B018389a2"
+        "eth:0xfe5e5D361b2ad62c541bAb87C45a0B9B018389a2"
      values.REGISTRATIONS.6:
-        "0xA0557234eB7b3c503388202D3768Cfa2f1AE9Dc2"
+        "eth:0xA0557234eB7b3c503388202D3768Cfa2f1AE9Dc2"
      values.REGISTRATIONS.7:
-        "0xb6Ec8B0a52C1BAe5B6Aa890cD0Ec9704398d0D55"
+        "eth:0xb6Ec8B0a52C1BAe5B6Aa890cD0Ec9704398d0D55"
      values.REGISTRATIONS.8:
-        "0x8beDD90e52dF8BB663B9eF5C2ca42E7adC27C9b5"
+        "eth:0x8beDD90e52dF8BB663B9eF5C2ca42E7adC27C9b5"
      implementationNames.0x28e4F3a7f651294B9564800b2D01f35189A5bFbE:
-        "StateSender"
      implementationNames.eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE:
+        "StateSender"
    }
```

```diff
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      address:
-        "0x2A88696e0fFA76bAA1338F2C74497cC013495922"
+        "eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922"
      values.$implementation:
-        "0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168"
+        "eth:0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168"
      values.exitNft:
-        "0xDF74156420Bd57ab387B195ed81EcA36F9fABAca"
+        "eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca"
      values.implementation:
-        "0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168"
+        "eth:0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x2A88696e0fFA76bAA1338F2C74497cC013495922:
-        "WithdrawManagerProxy"
      implementationNames.0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168:
-        "WithdrawManager"
      implementationNames.eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922:
+        "WithdrawManagerProxy"
      implementationNames.eth:0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168:
+        "WithdrawManager"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      address:
-        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
+        "eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0xFD47E7d657b07B071C3362bBCe908a70895EE747"
+        "eth:0xFD47E7d657b07B071C3362bBCe908a70895EE747"
      values.$pastUpgrades.0.2.0:
-        "0xbf3d5d13b3Cb79A6173394046973C34A60Ac8A41"
+        "eth:0xbf3d5d13b3Cb79A6173394046973C34A60Ac8A41"
      values.$pastUpgrades.1.2.0:
-        "0x62414D03084EeB269E18C970a21f45D2967F0170"
+        "eth:0x62414D03084EeB269E18C970a21f45D2967F0170"
      values.$pastUpgrades.2.2.0:
-        "0x4c2aA63BF1d867fbAD14f1d505481c16e4862201"
+        "eth:0x4c2aA63BF1d867fbAD14f1d505481c16e4862201"
      values.$pastUpgrades.3.2.0:
-        "0xDb161A896Be50a020B636D6B60DA7c59817412a5"
+        "eth:0xDb161A896Be50a020B636D6B60DA7c59817412a5"
      values.$pastUpgrades.4.2.0:
-        "0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"
+        "eth:0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"
      values.$pastUpgrades.5.2.0:
-        "0xFD47E7d657b07B071C3362bBCe908a70895EE747"
+        "eth:0xFD47E7d657b07B071C3362bBCe908a70895EE747"
      values.implementation:
-        "0xFD47E7d657b07B071C3362bBCe908a70895EE747"
+        "eth:0xFD47E7d657b07B071C3362bBCe908a70895EE747"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x2d641867411650cd05dB93B59964536b1ED5b1B7:
-        "MintableERC1155PredicateProxy"
      implementationNames.0xFD47E7d657b07B071C3362bBCe908a70895EE747:
-        "MintableERC1155Predicate"
      implementationNames.eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7:
+        "MintableERC1155PredicateProxy"
      implementationNames.eth:0xFD47E7d657b07B071C3362bBCe908a70895EE747:
+        "MintableERC1155Predicate"
    }
```

```diff
    EOA  (0x32bdc6A4e8C654dF65503CBb0eDc82B4Ce9158e6) {
    +++ description: None
      address:
-        "0x32bdc6A4e8C654dF65503CBb0eDc82B4Ce9158e6"
+        "eth:0x32bdc6A4e8C654dF65503CBb0eDc82B4Ce9158e6"
    }
```

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      address:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      values.erc20Predicate:
-        "0x626fb210bf50e201ED62cA2705c16DE2a53DC966"
+        "eth:0x626fb210bf50e201ED62cA2705c16DE2a53DC966"
      values.erc721Predicate:
-        "0x36C2503d53C6948331144b85D1e74a3B96731d1b"
+        "eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b"
      values.getChildChainAndStateSender.0:
-        "0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861"
+        "eth:0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861"
      values.getChildChainAndStateSender.1:
-        "0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
+        "eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
      values.getDepositManagerAddress:
-        "0x401F6c983eA34274ec46f84D70b31C151321188b"
+        "eth:0x401F6c983eA34274ec46f84D70b31C151321188b"
      values.getSlashingManagerAddress:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getStakeManagerAddress:
-        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
+        "eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      values.getValidatorShareAddress:
-        "0x7e94d6cAbb20114b22a088d828772645f68CC67B"
+        "eth:0x7e94d6cAbb20114b22a088d828772645f68CC67B"
      values.getWethTokenAddress:
-        "0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8"
+        "eth:0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8"
      values.getWithdrawManagerAddress:
-        "0x2A88696e0fFA76bAA1338F2C74497cC013495922"
+        "eth:0x2A88696e0fFA76bAA1338F2C74497cC013495922"
      values.governance:
-        "0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
+        "eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
      implementationNames.0x33a02E6cC863D393d6Bf231B697b82F6e499cA71:
-        "Registry"
      implementationNames.eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71:
+        "Registry"
    }
```

```diff
    contract ERC721PredicateBurnOnly (0x36C2503d53C6948331144b85D1e74a3B96731d1b) {
    +++ description: None
      address:
-        "0x36C2503d53C6948331144b85D1e74a3B96731d1b"
+        "eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b"
      implementationNames.0x36C2503d53C6948331144b85D1e74a3B96731d1b:
-        "ERC721PredicateBurnOnly"
      implementationNames.eth:0x36C2503d53C6948331144b85D1e74a3B96731d1b:
+        "ERC721PredicateBurnOnly"
    }
```

```diff
    EOA  (0x39415255619783A2E71fcF7d8f708A951d92e1b6) {
    +++ description: None
      address:
-        "0x39415255619783A2E71fcF7d8f708A951d92e1b6"
+        "eth:0x39415255619783A2E71fcF7d8f708A951d92e1b6"
    }
```

```diff
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      address:
-        "0x401F6c983eA34274ec46f84D70b31C151321188b"
+        "eth:0x401F6c983eA34274ec46f84D70b31C151321188b"
      values.$implementation:
-        "0xb00aa68b87256E2F22058fB2Ba3246EEc54A44fc"
+        "eth:0xb00aa68b87256E2F22058fB2Ba3246EEc54A44fc"
      values.childChain:
-        "0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861"
+        "eth:0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861"
      values.governance:
-        "0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
+        "eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
      values.implementation:
-        "0xb00aa68b87256E2F22058fB2Ba3246EEc54A44fc"
+        "eth:0xb00aa68b87256E2F22058fB2Ba3246EEc54A44fc"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.registry:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      values.rootChain:
-        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
+        "eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      values.stateSender:
-        "0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
+        "eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
      implementationNames.0x401F6c983eA34274ec46f84D70b31C151321188b:
-        "DepositManagerProxy"
      implementationNames.0xb00aa68b87256E2F22058fB2Ba3246EEc54A44fc:
-        "DepositManager"
      implementationNames.eth:0x401F6c983eA34274ec46f84D70b31C151321188b:
+        "DepositManagerProxy"
      implementationNames.eth:0xb00aa68b87256E2F22058fB2Ba3246EEc54A44fc:
+        "DepositManager"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      address:
-        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
+        "eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
+        "eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
      values.$pastUpgrades.0.2.0:
-        "0xC760DefB87E5194E62b282c2a76CBCe4766d7345"
+        "eth:0xC760DefB87E5194E62b282c2a76CBCe4766d7345"
      values.$pastUpgrades.1.2.0:
-        "0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"
+        "eth:0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"
      values.$pastUpgrades.2.2.0:
-        "0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"
+        "eth:0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"
      values.$pastUpgrades.3.2.0:
-        "0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
+        "eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.implementation:
-        "0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
+        "eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf:
-        "ERC20PredicateProxy"
      implementationNames.0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB:
-        "ERC20Predicate"
      implementationNames.eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf:
+        "ERC20PredicateProxy"
      implementationNames.eth:0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB:
+        "ERC20Predicate"
    }
```

```diff
    EOA  (0x427cEB53c3532835CcfdBbE4c533286e15d3576E) {
    +++ description: None
      address:
-        "0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
+        "eth:0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      address:
-        "0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5"
+        "eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5"
      values.rootChainManager:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      implementationNames.0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5:
-        "PolygonERC20MintBurnPredicate"
      implementationNames.eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5:
+        "PolygonERC20MintBurnPredicate"
    }
```

```diff
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      address:
-        "0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F"
+        "eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F"
      values.getApproved.0:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getApproved.1:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getApproved.2:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getApproved.3:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
+        "eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      values.ownerOf.0:
-        "0x21A5418009C5d70db1552e7206Ed884F9Adb903A"
+        "eth:0x21A5418009C5d70db1552e7206Ed884F9Adb903A"
      values.ownerOf.1:
-        "0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF"
+        "eth:0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF"
      values.ownerOf.2:
-        "0x62a8029CDAf8576e337b86187B82474EFcE712d8"
+        "eth:0x62a8029CDAf8576e337b86187B82474EFcE712d8"
      values.ownerOf.3:
-        "0xf748a187303940856A367D57Dc45D1ac4A597305"
+        "eth:0xf748a187303940856A367D57Dc45D1ac4A597305"
      implementationNames.0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F:
-        "StakingNFT"
      implementationNames.eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F:
+        "StakingNFT"
    }
```

```diff
    contract RootChainInitialImplementation (0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84) {
    +++ description: None
      address:
-        "0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84"
+        "eth:0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84"
      values.owner:
-        "0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
      implementationNames.0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84:
-        "RootChain"
      implementationNames.eth:0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84:
+        "RootChain"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      address:
-        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
+        "eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
+        "eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
      values.$pastUpgrades.0.2.0:
-        "0x9a6bC66Ce2E008D59654bc0053Ce2d01f09C8B90"
+        "eth:0x9a6bC66Ce2E008D59654bc0053Ce2d01f09C8B90"
      values.$pastUpgrades.1.2.0:
-        "0xf58Ec2F599EC32f2aE104984F41C1fB1377ECEBa"
+        "eth:0xf58Ec2F599EC32f2aE104984F41C1fB1377ECEBa"
      values.$pastUpgrades.2.2.0:
-        "0xB955EE20A7F1D6F9bD68805e6EefE2cBc5d8220D"
+        "eth:0xB955EE20A7F1D6F9bD68805e6EefE2cBc5d8220D"
      values.$pastUpgrades.3.2.0:
-        "0xd8EeB76bf9FEc7Efe3772383d5f38fd02243E56C"
+        "eth:0xd8EeB76bf9FEc7Efe3772383d5f38fd02243E56C"
      values.$pastUpgrades.4.2.0:
-        "0xd6F5c46d4E1a02f9D145cEe41d2F8AF30D8d2d76"
+        "eth:0xd6F5c46d4E1a02f9D145cEe41d2F8AF30D8d2d76"
      values.$pastUpgrades.5.2.0:
-        "0x644A0A4a4a9892f57Af7dFF1Db23cE2A235A255e"
+        "eth:0x644A0A4a4a9892f57Af7dFF1Db23cE2A235A255e"
      values.$pastUpgrades.6.2.0:
-        "0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"
+        "eth:0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"
      values.$pastUpgrades.7.2.0:
-        "0x97a3500083348A147F419b8a65717909762c389f"
+        "eth:0x97a3500083348A147F419b8a65717909762c389f"
      values.$pastUpgrades.8.2.0:
-        "0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
+        "eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
      values.eventsHub:
-        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
+        "eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      values.extensionCode:
-        "0xef49Ea6996073752b6840CDA34773FFA78F78166"
+        "eth:0xef49Ea6996073752b6840CDA34773FFA78F78166"
      values.getRegistry:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      values.governance:
-        "0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
+        "eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
      values.implementation:
-        "0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
+        "eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
      values.logger:
-        "0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B"
+        "eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B"
      values.migration:
-        "0x29e7DF7b6A1B2b07b731457f499E1696c60E2C4e"
+        "eth:0x29e7DF7b6A1B2b07b731457f499E1696c60E2C4e"
      values.NFTContract:
-        "0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F"
+        "eth:0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.ownerOf.0:
-        "0x21A5418009C5d70db1552e7206Ed884F9Adb903A"
+        "eth:0x21A5418009C5d70db1552e7206Ed884F9Adb903A"
      values.ownerOf.1:
-        "0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF"
+        "eth:0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF"
      values.ownerOf.2:
-        "0x62a8029CDAf8576e337b86187B82474EFcE712d8"
+        "eth:0x62a8029CDAf8576e337b86187B82474EFcE712d8"
      values.ownerOf.3:
-        "0xf748a187303940856A367D57Dc45D1ac4A597305"
+        "eth:0xf748a187303940856A367D57Dc45D1ac4A597305"
      values.registry:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      values.rootChain:
-        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
+        "eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      values.token:
-        "0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
+        "eth:0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
      values.tokenMatic:
-        "0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0"
+        "eth:0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0"
      values.validatorShareFactory:
-        "0xc4FA447A0e77Eff9717b09C057B40570813bb642"
+        "eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642"
      implementationNames.0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908:
-        "StakeManagerProxy"
      implementationNames.0x3AD88467E40399dc6Ae10427f8B0842348d9076c:
-        "StakeManager"
      implementationNames.eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908:
+        "StakeManagerProxy"
      implementationNames.eth:0x3AD88467E40399dc6Ae10427f8B0842348d9076c:
+        "StakeManager"
    }
```

```diff
    contract ERC20PredicateBurnOnly (0x626fb210bf50e201ED62cA2705c16DE2a53DC966) {
    +++ description: None
      address:
-        "0x626fb210bf50e201ED62cA2705c16DE2a53DC966"
+        "eth:0x626fb210bf50e201ED62cA2705c16DE2a53DC966"
      implementationNames.0x626fb210bf50e201ED62cA2705c16DE2a53DC966:
-        "ERC20PredicateBurnOnly"
      implementationNames.eth:0x626fb210bf50e201ED62cA2705c16DE2a53DC966:
+        "ERC20PredicateBurnOnly"
    }
```

```diff
    EOA  (0x62a8029CDAf8576e337b86187B82474EFcE712d8) {
    +++ description: None
      address:
-        "0x62a8029CDAf8576e337b86187B82474EFcE712d8"
+        "eth:0x62a8029CDAf8576e337b86187B82474EFcE712d8"
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      address:
-        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
+        "eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0x0672777617CAA1E778083a4f74eBC997262C9EdD"
+        "eth:0x0672777617CAA1E778083a4f74eBC997262C9EdD"
      values.$pastUpgrades.0.2.0:
-        "0x762540dB57aBdB6d32E5B5b8856986C0418A3b82"
+        "eth:0x762540dB57aBdB6d32E5B5b8856986C0418A3b82"
      values.$pastUpgrades.1.2.0:
-        "0x0672777617CAA1E778083a4f74eBC997262C9EdD"
+        "eth:0x0672777617CAA1E778083a4f74eBC997262C9EdD"
      values.implementation:
-        "0x0672777617CAA1E778083a4f74eBC997262C9EdD"
+        "eth:0x0672777617CAA1E778083a4f74eBC997262C9EdD"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.registry:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      implementationNames.0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b:
-        "EventsHubProxy"
      implementationNames.0x0672777617CAA1E778083a4f74eBC997262C9EdD:
-        "EventsHub"
      implementationNames.eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b:
+        "EventsHubProxy"
      implementationNames.eth:0x0672777617CAA1E778083a4f74eBC997262C9EdD:
+        "EventsHub"
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      address:
-        "0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
+        "eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48"
      values.$implementation:
-        "0x98165b71cdDea047C0A49413350C40571195fd07"
+        "eth:0x98165b71cdDea047C0A49413350C40571195fd07"
      values.implementation:
-        "0x98165b71cdDea047C0A49413350C40571195fd07"
+        "eth:0x98165b71cdDea047C0A49413350C40571195fd07"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48:
-        "GovernanceProxy"
      implementationNames.0x98165b71cdDea047C0A49413350C40571195fd07:
-        "Governance"
      implementationNames.eth:0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48:
+        "GovernanceProxy"
      implementationNames.eth:0x98165b71cdDea047C0A49413350C40571195fd07:
+        "Governance"
    }
```

```diff
    contract ValidatorShare (0x7e94d6cAbb20114b22a088d828772645f68CC67B) {
    +++ description: None
      address:
-        "0x7e94d6cAbb20114b22a088d828772645f68CC67B"
+        "eth:0x7e94d6cAbb20114b22a088d828772645f68CC67B"
      values.eventsHub:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x32bdc6A4e8C654dF65503CBb0eDc82B4Ce9158e6"
+        "eth:0x32bdc6A4e8C654dF65503CBb0eDc82B4Ce9158e6"
      values.polToken:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.stakeManager:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.stakingLogger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x7e94d6cAbb20114b22a088d828772645f68CC67B:
-        "ValidatorShare"
      implementationNames.eth:0x7e94d6cAbb20114b22a088d828772645f68CC67B:
+        "ValidatorShare"
    }
```

```diff
    EOA  (0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25) {
    +++ description: None
      address:
-        "0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25"
+        "eth:0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25"
    }
```

```diff
    EOA  (0x80D63799b1e08a80f73FB7a83264b5c31600bF3a) {
    +++ description: None
      address:
-        "0x80D63799b1e08a80f73FB7a83264b5c31600bF3a"
+        "eth:0x80D63799b1e08a80f73FB7a83264b5c31600bF3a"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      address:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0xeB185ED8f664D105903EF434E5becd214a8AC874"
+        "eth:0xeB185ED8f664D105903EF434E5becd214a8AC874"
      values.$pastUpgrades.0.2.0:
-        "0xb6a508B418d49080Ce4AE4F140e585A0f95C1326"
+        "eth:0xb6a508B418d49080Ce4AE4F140e585A0f95C1326"
      values.$pastUpgrades.1.2.0:
-        "0x499a865ac595e6167482d2bd5A224876baB85ab4"
+        "eth:0x499a865ac595e6167482d2bd5A224876baB85ab4"
      values.$pastUpgrades.2.2.0:
-        "0x54006763154c764da4AF42a8c3cfc25Ea29765D5"
+        "eth:0x54006763154c764da4AF42a8c3cfc25Ea29765D5"
      values.$pastUpgrades.3.2.0:
-        "0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"
+        "eth:0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"
      values.$pastUpgrades.4.2.0:
-        "0xeB185ED8f664D105903EF434E5becd214a8AC874"
+        "eth:0xeB185ED8f664D105903EF434E5becd214a8AC874"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.implementation:
-        "0xeB185ED8f664D105903EF434E5becd214a8AC874"
+        "eth:0xeB185ED8f664D105903EF434E5becd214a8AC874"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30:
-        "EtherPredicateProxy"
      implementationNames.0xeB185ED8f664D105903EF434E5becd214a8AC874:
-        "EtherPredicate"
      implementationNames.eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30:
+        "EtherPredicateProxy"
      implementationNames.eth:0xeB185ED8f664D105903EF434E5becd214a8AC874:
+        "EtherPredicate"
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      address:
-        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
+        "eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      values.$implementation:
-        "0x536c55cFe4892E581806e10b38dFE8083551bd03"
+        "eth:0x536c55cFe4892E581806e10b38dFE8083551bd03"
      values.constructorArgs._proxyTo:
-        "0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84"
+        "eth:0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84"
      values.constructorArgs._registry:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      values.implementation:
-        "0x536c55cFe4892E581806e10b38dFE8083551bd03"
+        "eth:0x536c55cFe4892E581806e10b38dFE8083551bd03"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287:
-        "RootChainProxy"
      implementationNames.0x536c55cFe4892E581806e10b38dFE8083551bd03:
-        "RootChain"
      implementationNames.eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287:
+        "RootChainProxy"
      implementationNames.eth:0x536c55cFe4892E581806e10b38dFE8083551bd03:
+        "RootChain"
    }
```

```diff
    EOA  (0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602) {
    +++ description: None
      address:
-        "0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"
+        "eth:0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"
    }
```

```diff
    EOA  (0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF) {
    +++ description: None
      address:
-        "0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF"
+        "eth:0x8F9953FC47Bd5d5531FD2504612a5F4ecA16d7CF"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      address:
-        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
+        "eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0xba31389292f7EdfC7b60B937b97014b4C354689b"
+        "eth:0xba31389292f7EdfC7b60B937b97014b4C354689b"
      values.$pastUpgrades.0.2.0:
-        "0x3Bf44AD2e36f39572175C72C1D0Fa85933c6E0b6"
+        "eth:0x3Bf44AD2e36f39572175C72C1D0Fa85933c6E0b6"
      values.$pastUpgrades.1.2.0:
-        "0x9b02a268fBb66Eb24AC9557DAEbA7aa6f04A89c2"
+        "eth:0x9b02a268fBb66Eb24AC9557DAEbA7aa6f04A89c2"
      values.$pastUpgrades.2.2.0:
-        "0xa0451a72f243A5173ea604B43B5F61EE76376551"
+        "eth:0xa0451a72f243A5173ea604B43B5F61EE76376551"
      values.$pastUpgrades.3.2.0:
-        "0x71A1666727Ea5A9B32C23cB09ABa29954e7a4a78"
+        "eth:0x71A1666727Ea5A9B32C23cB09ABa29954e7a4a78"
      values.$pastUpgrades.4.2.0:
-        "0x58aDFa7960bf7Cf39965B46D796Fe66CD8f38283"
+        "eth:0x58aDFa7960bf7Cf39965B46D796Fe66CD8f38283"
      values.$pastUpgrades.5.2.0:
-        "0x7FBd00c577cAA70318BCF1c6c11e23732823b387"
+        "eth:0x7FBd00c577cAA70318BCF1c6c11e23732823b387"
      values.$pastUpgrades.6.2.0:
-        "0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"
+        "eth:0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"
      values.$pastUpgrades.7.2.0:
-        "0xba31389292f7EdfC7b60B937b97014b4C354689b"
+        "eth:0xba31389292f7EdfC7b60B937b97014b4C354689b"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.implementation:
-        "0xba31389292f7EdfC7b60B937b97014b4C354689b"
+        "eth:0xba31389292f7EdfC7b60B937b97014b4C354689b"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x932532aA4c0174b8453839A6E44eE09Cc615F2b7:
-        "MintableERC721PredicateProxy"
      implementationNames.0xba31389292f7EdfC7b60B937b97014b4C354689b:
-        "MintableERC721Predicate"
      implementationNames.eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7:
+        "MintableERC721PredicateProxy"
      implementationNames.eth:0xba31389292f7EdfC7b60B937b97014b4C354689b:
+        "MintableERC721Predicate"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      address:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
+        "eth:0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
      values.$pastUpgrades.0.2.0:
-        "0xFdc26CDA2d2440d0E83CD1DeE8E8bE48405806DC"
+        "eth:0xFdc26CDA2d2440d0E83CD1DeE8E8bE48405806DC"
      values.$pastUpgrades.1.2.0:
-        "0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"
+        "eth:0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"
      values.$pastUpgrades.2.2.0:
-        "0xab00328234bC22430c78847094A68a6836574fFB"
+        "eth:0xab00328234bC22430c78847094A68a6836574fFB"
      values.$pastUpgrades.3.2.0:
-        "0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
+        "eth:0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
      values.implementation:
-        "0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
+        "eth:0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0x9923263fA127b3d1484cFD649df8f1831c2A74e4:
-        "MintableERC20PredicateProxy"
      implementationNames.0x94D40724d6aA4AB313065006E4bA8CA448dcDfae:
-        "MintableERC20Predicate"
      implementationNames.eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4:
+        "MintableERC20PredicateProxy"
      implementationNames.eth:0x94D40724d6aA4AB313065006E4bA8CA448dcDfae:
+        "MintableERC20Predicate"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      address:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0x639f13D5f30B47c792b6851238c05D0b623C77DE"
+        "eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE"
      values.$pastUpgrades.0.2.0:
-        "0xD4888faB8bd39A663B63161F5eE1Eae31a25B653"
+        "eth:0xD4888faB8bd39A663B63161F5eE1Eae31a25B653"
      values.$pastUpgrades.1.2.0:
-        "0x0BfF34272aF650632236703a3D6d8e3c133421Cb"
+        "eth:0x0BfF34272aF650632236703a3D6d8e3c133421Cb"
      values.$pastUpgrades.2.2.0:
-        "0x4015ccad9218b109d3339B356392C6EE8438e5d0"
+        "eth:0x4015ccad9218b109d3339B356392C6EE8438e5d0"
      values.$pastUpgrades.3.2.0:
-        "0xEcFdefe1D67f93d3C154B67FD9d4ba62aB820DeA"
+        "eth:0xEcFdefe1D67f93d3C154B67FD9d4ba62aB820DeA"
      values.$pastUpgrades.4.2.0:
-        "0x296AC8fb39279BbcFF6eDc9FddF1d2f4aEa1631b"
+        "eth:0x296AC8fb39279BbcFF6eDc9FddF1d2f4aEa1631b"
      values.$pastUpgrades.5.2.0:
-        "0x7CfA0f105a4922E89666D7D63689d9C9b1eA7a19"
+        "eth:0x7CfA0f105a4922E89666D7D63689d9C9b1eA7a19"
      values.$pastUpgrades.6.2.0:
-        "0x6866FE89723713282BF6aB2fb8f03b0ee1833ABE"
+        "eth:0x6866FE89723713282BF6aB2fb8f03b0ee1833ABE"
      values.$pastUpgrades.7.2.0:
-        "0x6aBB753C1893194DE4a83c6e8B4EadFc105Fd5f5"
+        "eth:0x6aBB753C1893194DE4a83c6e8B4EadFc105Fd5f5"
      values.$pastUpgrades.8.2.0:
-        "0x37D26DC2890b35924b40574BAc10552794771997"
+        "eth:0x37D26DC2890b35924b40574BAc10552794771997"
      values.$pastUpgrades.9.2.0:
-        "0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"
+        "eth:0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"
      values.$pastUpgrades.10.2.0:
-        "0x8F372f5404514cec63A3F88BAac772Cc620F2281"
+        "eth:0x8F372f5404514cec63A3F88BAac772Cc620F2281"
      values.$pastUpgrades.11.2.0:
-        "0x639f13D5f30B47c792b6851238c05D0b623C77DE"
+        "eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE"
      values.checkpointManagerAddress:
-        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
+        "eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      values.childChainManagerAddress:
-        "0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa"
+        "eth:0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa"
      values.ETHER_ADDRESS:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.implementation:
-        "0x639f13D5f30B47c792b6851238c05D0b623C77DE"
+        "eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE"
      values.PREDICATES.0:
-        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
+        "eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      values.PREDICATES.1:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      values.PREDICATES.2:
-        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
+        "eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      values.PREDICATES.3:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
      values.PREDICATES.4:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      values.PREDICATES.5:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      values.PREDICATES.6:
-        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
+        "eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      values.PREDICATES.7:
-        "0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35"
+        "eth:0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35"
      values.PREDICATES.8:
-        "0x1906fd9c4AC440561F7197Da0A4BD2E88DF5fA70"
+        "eth:0x1906fd9c4AC440561F7197Da0A4BD2E88DF5fA70"
      values.PREDICATES.9:
-        "0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4"
+        "eth:0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4"
      values.PREDICATES.10:
-        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
+        "eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68"
      values.PREDICATES.11:
-        "0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5"
+        "eth:0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.stateSenderAddress:
-        "0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
+        "eth:0x28e4F3a7f651294B9564800b2D01f35189A5bFbE"
      implementationNames.0xA0c68C638235ee32657e8f720a23ceC1bFc77C77:
-        "RootChainManagerProxy"
      implementationNames.0x639f13D5f30B47c792b6851238c05D0b623C77DE:
-        "RootChainManager"
      implementationNames.eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77:
+        "RootChainManagerProxy"
      implementationNames.eth:0x639f13D5f30B47c792b6851238c05D0b623C77DE:
+        "RootChainManager"
    }
```

```diff
    EOA  (0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78) {
    +++ description: None
      address:
-        "0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
+        "eth:0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
    }
```

```diff
    contract MaticWETH (0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8) {
    +++ description: None
      address:
-        "0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8"
+        "eth:0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8"
      implementationNames.0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8:
-        "MaticWETH"
      implementationNames.eth:0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8:
+        "MaticWETH"
    }
```

```diff
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: Contains logging and getter functions about staking.
      address:
-        "0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B"
+        "eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B"
      values.getStakerDetails.0.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.registry:
-        "0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
+        "eth:0x33a02E6cC863D393d6Bf231B697b82F6e499cA71"
      implementationNames.0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B:
-        "StakingInfo"
      implementationNames.eth:0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B:
+        "StakingInfo"
    }
```

```diff
    contract MerklePatriciaProof (0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa) {
    +++ description: None
      address:
-        "0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa"
+        "eth:0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa"
      implementationNames.0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa:
-        "MerklePatriciaProof"
      implementationNames.eth:0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa:
+        "MerklePatriciaProof"
    }
```

```diff
    EOA  (0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc) {
    +++ description: None
      address:
-        "0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc"
+        "eth:0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc"
    }
```

```diff
    EOA  (0xb771380f912E4b5F6beDdf81314C383c13F16ab5) {
    +++ description: None
      address:
-        "0xb771380f912E4b5F6beDdf81314C383c13F16ab5"
+        "eth:0xb771380f912E4b5F6beDdf81314C383c13F16ab5"
    }
```

```diff
    contract ValidatorShareFactory (0xc4FA447A0e77Eff9717b09C057B40570813bb642) {
    +++ description: None
      address:
-        "0xc4FA447A0e77Eff9717b09C057B40570813bb642"
+        "eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642"
      implementationNames.0xc4FA447A0e77Eff9717b09C057B40570813bb642:
-        "ValidatorShareFactory"
      implementationNames.eth:0xc4FA447A0e77Eff9717b09C057B40570813bb642:
+        "ValidatorShareFactory"
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      address:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.accessControl.TIMELOCK_ADMIN_ROLE.members.0:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.accessControl.PROPOSER_ROLE.members.0:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.EXECUTOR_ROLE.members.0:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      implementationNames.0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf:
-        "Timelock"
      implementationNames.eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf:
+        "Timelock"
    }
```

```diff
    EOA  (0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a) {
    +++ description: None
      address:
-        "0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a"
+        "eth:0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a"
    }
```

```diff
    contract  (0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861) {
    +++ description: None
      address:
-        "0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861"
+        "eth:0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861"
      implementationNames.0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861:
-        ""
      implementationNames.eth:0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861:
+        ""
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      address:
-        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
+        "eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"
+        "eth:0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"
      values.$pastUpgrades.0.2.0:
-        "0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"
+        "eth:0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"
      values.implementation:
-        "0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"
+        "eth:0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      implementationNames.0xDB2382413bCb9c2F1B6b62B52238558266361D68:
-        "ChainExitERC1155PredicateProxy"
      implementationNames.0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f:
-        "ChainExitERC1155Predicate"
      implementationNames.eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68:
+        "ChainExitERC1155PredicateProxy"
      implementationNames.eth:0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f:
+        "ChainExitERC1155Predicate"
    }
```

```diff
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      address:
-        "0xDF74156420Bd57ab387B195ed81EcA36F9fABAca"
+        "eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca"
      implementationNames.0xDF74156420Bd57ab387B195ed81EcA36F9fABAca:
-        "ExitNFT"
      implementationNames.eth:0xDF74156420Bd57ab387B195ed81EcA36F9fABAca:
+        "ExitNFT"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      address:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$implementation:
-        "0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
+        "eth:0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
      values.$pastUpgrades.0.2.0:
-        "0x9aaae29879c95eD732babaBEa4cAe20A6D931DbB"
+        "eth:0x9aaae29879c95eD732babaBEa4cAe20A6D931DbB"
      values.$pastUpgrades.1.2.0:
-        "0xf3f08b74B63d0C008Cea903ee59b346bF1d5e4Cd"
+        "eth:0xf3f08b74B63d0C008Cea903ee59b346bF1d5e4Cd"
      values.$pastUpgrades.2.2.0:
-        "0x637315199D6dcB7190BbfAcFB1E1cCe7f9632714"
+        "eth:0x637315199D6dcB7190BbfAcFB1E1cCe7f9632714"
      values.$pastUpgrades.3.2.0:
-        "0xB272B6D99858B0EfB079946942006727fe105201"
+        "eth:0xB272B6D99858B0EfB079946942006727fe105201"
      values.$pastUpgrades.4.2.0:
-        "0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"
+        "eth:0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"
      values.$pastUpgrades.5.2.0:
-        "0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"
+        "eth:0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"
      values.$pastUpgrades.6.2.0:
-        "0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
+        "eth:0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
      values.implementation:
-        "0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
+        "eth:0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "eth:0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      implementationNames.0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD:
-        "ERC721PredicateProxy"
      implementationNames.0x02Bc987f54B54bf18Ca6E20a13e57508ec561072:
-        "ERC721Predicate"
      implementationNames.eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD:
+        "ERC721PredicateProxy"
      implementationNames.eth:0x02Bc987f54B54bf18Ca6E20a13e57508ec561072:
+        "ERC721Predicate"
    }
```

```diff
    EOA  (0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE) {
    +++ description: None
      address:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
    }
```

```diff
    contract StakeManagerExtension (0xef49Ea6996073752b6840CDA34773FFA78F78166) {
    +++ description: None
      address:
-        "0xef49Ea6996073752b6840CDA34773FFA78F78166"
+        "eth:0xef49Ea6996073752b6840CDA34773FFA78F78166"
      values.eventsHub:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.extensionCode:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.governance:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.logger:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.NFTContract:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
+        "eth:0x427cEB53c3532835CcfdBbE4c533286e15d3576E"
      values.registry:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.rootChain:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.token:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.validatorShareFactory:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0xef49Ea6996073752b6840CDA34773FFA78F78166:
-        "StakeManagerExtension"
      implementationNames.eth:0xef49Ea6996073752b6840CDA34773FFA78F78166:
+        "StakeManagerExtension"
    }
```

```diff
    EOA  (0xf748a187303940856A367D57Dc45D1ac4A597305) {
    +++ description: None
      address:
-        "0xf748a187303940856A367D57Dc45D1ac4A597305"
+        "eth:0xf748a187303940856A367D57Dc45D1ac4A597305"
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      address:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc"
+        "eth:0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc"
      values.$members.1:
-        "0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529"
+        "eth:0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529"
      values.$members.2:
-        "0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03"
+        "eth:0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03"
      values.$members.3:
-        "0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a"
+        "eth:0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a"
      values.$members.4:
-        "0x39415255619783A2E71fcF7d8f708A951d92e1b6"
+        "eth:0x39415255619783A2E71fcF7d8f708A951d92e1b6"
      values.$members.5:
-        "0xb771380f912E4b5F6beDdf81314C383c13F16ab5"
+        "eth:0xb771380f912E4b5F6beDdf81314C383c13F16ab5"
      values.$members.6:
-        "0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25"
+        "eth:0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25"
      values.$members.7:
-        "0x80D63799b1e08a80f73FB7a83264b5c31600bF3a"
+        "eth:0x80D63799b1e08a80f73FB7a83264b5c31600bF3a"
      values.$members.8:
-        "0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"
+        "eth:0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"
      implementationNames.0xFa7D2a996aC6350f4b56C043112Da0366a59b74c:
-        "Proxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xFa7D2a996aC6350f4b56C043112Da0366a59b74c:
+        "Proxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
+   Status: CREATED
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract CustomPredicate (0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StateSender (0x28e4F3a7f651294B9564800b2D01f35189A5bFbE)
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
```

```diff
+   Status: CREATED
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922)
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
```

```diff
+   Status: CREATED
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC721PredicateBurnOnly (0x36C2503d53C6948331144b85D1e74a3B96731d1b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b)
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
```

```diff
+   Status: CREATED
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootChainInitialImplementation (0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20PredicateBurnOnly (0x626fb210bf50e201ED62cA2705c16DE2a53DC966)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48)
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
```

```diff
+   Status: CREATED
    contract ValidatorShare (0x7e94d6cAbb20114b22a088d828772645f68CC67B)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287)
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
```

```diff
+   Status: CREATED
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77)
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
```

```diff
+   Status: CREATED
    contract MaticWETH (0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B)
    +++ description: Contains logging and getter functions about staking.
```

```diff
+   Status: CREATED
    contract MerklePatriciaProof (0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorShareFactory (0xc4FA447A0e77Eff9717b09C057B40570813bb642)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca)
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
```

```diff
+   Status: CREATED
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManagerExtension (0xef49Ea6996073752b6840CDA34773FFA78F78166)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c)
    +++ description: None
```

Generated with discovered.json: 0xbb7650af53d46f3e6046799ec47229c546dc4df7

# Diff at Mon, 07 Jul 2025 06:52:33 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1a6f89d35120c5c65bf077ab92a9ca72da48080d block: 22767964
- current block number: 22865648

## Description

minus 1 vali.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        103
+        102
    }
```

Generated with discovered.json: 0x47bcc5055a83a369d3f7b794ff73f9c9839999ff

# Diff at Fri, 04 Jul 2025 12:19:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22767964
- current block number: 22767964

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22767964 (main branch discovery), not current.

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x401F6c983eA34274ec46f84D70b31C151321188b"
+        "eth:0x401F6c983eA34274ec46f84D70b31C151321188b"
      receivedPermissions.1.from:
-        "ethereum:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
+        "eth:0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      receivedPermissions.2.from:
-        "ethereum:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "eth:0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
      receivedPermissions.3.from:
-        "ethereum:0x2d641867411650cd05dB93B59964536b1ED5b1B7"
+        "eth:0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      receivedPermissions.4.from:
-        "ethereum:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
+        "eth:0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      receivedPermissions.5.from:
-        "ethereum:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
+        "eth:0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      receivedPermissions.6.from:
-        "ethereum:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
+        "eth:0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      receivedPermissions.7.from:
-        "ethereum:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "eth:0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      receivedPermissions.8.from:
-        "ethereum:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
+        "eth:0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      receivedPermissions.9.from:
-        "ethereum:0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "eth:0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      receivedPermissions.10.from:
-        "ethereum:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "eth:0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      receivedPermissions.11.from:
-        "ethereum:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "eth:0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xDB2382413bCb9c2F1B6b62B52238558266361D68"
+        "eth:0xDB2382413bCb9c2F1B6b62B52238558266361D68"
    }
```

Generated with discovered.json: 0xd72e618e15f1e09891b28933bab5153388efe21c

# Diff at Mon, 23 Jun 2025 15:16:53 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@399f5abaefa11c25467c604969aa558f53a49aa0 block: 22731100
- current block number: 22767964

## Description

-1 vali.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        103
    }
```

Generated with discovered.json: 0x5e95b68ff5024c9022f0447579fab6a8812767c3

# Diff at Wed, 18 Jun 2025 11:34:58 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 22630207
- current block number: 22731100

## Description

vali removed.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0x899ddebb720a55c9671db41b05fb25d9da964532

# Diff at Mon, 02 Jun 2025 08:08:59 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2fee84b782a329885c84742cf9cf43143842a2d5 block: 22593522
- current block number: 22615710

## Description

+1 polygon pos validator.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0xd3d99a7370d4e9429aed2c939056fe8f1ecc1e9c

# Diff at Fri, 30 May 2025 05:40:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 22265851
- current block number: 22593522

## Description

vali removed.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0x2001a58dab1be516908862d029cbfa99ea03caf6

# Diff at Fri, 23 May 2025 09:41:02 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22265851
- current block number: 22265851

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22265851 (main branch discovery), not current.

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.7.from:
-        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
+        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      receivedPermissions.7.description:
-        "can delete arbitrary checkpoints."
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.from:
-        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
+        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.from:
-        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
+        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      receivedPermissions.5.role:
+        "admin"
      receivedPermissions.4.from:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.from:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.from:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.from:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      receivedPermissions.1.description:
+        "can delete arbitrary checkpoints."
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0xa6a6a43ed252b88f7cac0d74c9d63f390e449679

# Diff at Tue, 29 Apr 2025 08:19:09 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22265851
- current block number: 22265851

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22265851 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      issuedPermissions:
-        [{"permission":"interact","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"can update the root chain it references.","via":[]}]
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      issuedPermissions:
-        [{"permission":"interact","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"can delete arbitrary checkpoints.","via":[]}]
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

Generated with discovered.json: 0x87e8c39b2ab3f992a35004737bfe8e73cbdfc98f

# Diff at Tue, 22 Apr 2025 12:34:00 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@bbb76c9f77fad4b15762021b65f1caa97ff57da6 block: 22265851
- current block number: 22265851

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22265851 (main branch discovery), not current.

```diff
    contract StateSender (0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      template:
+        "polygonposbridge/WithdrawManager"
      description:
+        "Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      template:
+        "polygonposbridge/StakingNFT"
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x1bd08702efaa31c97f10fec8b9b1e635f099082b

# Diff at Mon, 14 Apr 2025 10:47:33 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@5c2aac66fe721b1dae5119989e9768dbfcaacd4b block: 22123500
- current block number: 22265851

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22123500 (main branch discovery), not current.

```diff
    contract CustomPredicate (0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
    }
```

```diff
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":[]}}
    }
```

```diff
    contract StateSender (0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      template:
+        "polygonposbridge/StateSender"
      description:
+        "Smart contract allowing whitelisted addresses to send messages to contracts on the child chain."
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]}}
    }
```

```diff
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      template:
+        "polygonposbridge/DepositManager"
      description:
+        "Contract to deposit and escrow ETH, ERC20 or ERC721 tokens."
      issuedPermissions:
+        [{"permission":"interact","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"can update the root chain it references.","via":[]}]
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":[]}}
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      template:
+        "polygonposbridge/Governance"
      description:
+        "Simple contract that allows the owner to call an `update` function on arbitrary contracts."
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      template:
+        "polygonposbridge/RootChain"
      description:
+        "Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators."
      issuedPermissions:
+        [{"permission":"interact","to":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","description":"can delete arbitrary checkpoints.","via":[]}]
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      template:
+        "polygonposbridge/RootChainManager"
      description:
+        "Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router."
    }
```

```diff
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: Contains logging and getter functions about staking.
      template:
+        "polygonposbridge/StakingInfo"
      description:
+        "Contains logging and getter functions about staking."
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      receivedPermissions.11:
+        {"permission":"upgrade","from":"0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"}
      receivedPermissions.9.from:
-        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
+        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      receivedPermissions.8.from:
-        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
+        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      receivedPermissions.7.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.7.from:
-        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
+        "0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287"
      receivedPermissions.7.description:
+        "can delete arbitrary checkpoints."
      receivedPermissions.6.from:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      receivedPermissions.5.from:
-        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
+        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      receivedPermissions.4.from:
-        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
+        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      receivedPermissions.3.from:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      receivedPermissions.2.from:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      receivedPermissions.1.from:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
      receivedPermissions.0.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.0.from:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "0x401F6c983eA34274ec46f84D70b31C151321188b"
      receivedPermissions.0.description:
+        "can update the root chain it references."
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x63ec5767F54F6943750A70eB6117EA2D9Ca77313","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
    }
```

```diff
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      template:
+        "polygonposbridge/ExitNFT"
      description:
+        "NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager)."
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      template:
-        "polygonposbridge/predicate"
      values.accessControl:
-        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
    }
```

```diff
    contract StakeManagerExtension (0xef49Ea6996073752b6840CDA34773FFA78F78166) {
    +++ description: None
      values.signers:
-        []
    }
```

Generated with discovered.json: 0x3930fe05edaa97b0251870d452b18c8553e0170c

# Diff at Tue, 25 Mar 2025 11:04:26 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b4a04714c0219993c2a83e7714e82e32f8a106ba block: 22094610
- current block number: 22123500

## Description

One validator added.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        103
+        105
    }
```

Generated with discovered.json: 0x04c8954f702e28e6981584523711956fccaa14cf

# Diff at Fri, 21 Mar 2025 10:21:12 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4eed3e556a58bb9ab448d141c0407f67ca3ce31 block: 22017767
- current block number: 22094610

## Description

validator removed.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        103
    }
```

Generated with discovered.json: 0x07c8b11e8acf564fbfe032a16949af93f4c9ad92

# Diff at Mon, 10 Mar 2025 16:49:34 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 21665493
- current block number: 22017767

## Description

Validator set -1.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0x262d9ae9c6f6b24b594087bd2a994b8aa0c809f4

# Diff at Tue, 04 Mar 2025 10:39:37 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 21665493
- current block number: 21665493

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21665493 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      sinceBlock:
+        10735475
    }
```

```diff
    contract CustomPredicate (0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) {
    +++ description: None
      sinceBlock:
+        12189058
    }
```

```diff
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      sinceBlock:
+        12907032
    }
```

```diff
    contract StateSender (0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: None
      sinceBlock:
+        10167763
    }
```

```diff
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: None
      sinceBlock:
+        10167782
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      sinceBlock:
+        11839898
    }
```

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      sinceBlock:
+        10167715
    }
```

```diff
    contract ERC721PredicateBurnOnly (0x36C2503d53C6948331144b85D1e74a3B96731d1b) {
    +++ description: None
      sinceBlock:
+        20606009
    }
```

```diff
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b) {
    +++ description: None
      sinceBlock:
+        10167767
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      sinceBlock:
+        10735445
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      sinceBlock:
+        15092842
    }
```

```diff
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      sinceBlock:
+        10342574
    }
```

```diff
    contract RootChainInitialImplementation (0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84) {
    +++ description: None
      sinceBlock:
+        10167721
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      sinceBlock:
+        10342580
    }
```

```diff
    contract ERC20PredicateBurnOnly (0x626fb210bf50e201ED62cA2705c16DE2a53DC966) {
    +++ description: None
      sinceBlock:
+        20606009
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      sinceBlock:
+        12115587
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: None
      sinceBlock:
+        10167713
    }
```

```diff
    contract ValidatorShare (0x7e94d6cAbb20114b22a088d828772645f68CC67B) {
    +++ description: None
      sinceBlock:
+        21078712
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      sinceBlock:
+        10735538
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: None
      sinceBlock:
+        10167725
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      sinceBlock:
+        10735465
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      sinceBlock:
+        11839404
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      sinceBlock:
+        10735437
    }
```

```diff
    contract MaticWETH (0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8) {
    +++ description: None
      sinceBlock:
+        10167098
    }
```

```diff
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: None
      sinceBlock:
+        10342572
    }
```

```diff
    contract MerklePatriciaProof (0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa) {
    +++ description: None
      sinceBlock:
+        10735421
    }
```

```diff
    contract ValidatorShareFactory (0xc4FA447A0e77Eff9717b09C057B40570813bb642) {
    +++ description: None
      sinceBlock:
+        10342570
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      sinceBlock:
+        13106903
    }
```

```diff
    contract  (0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861) {
    +++ description: None
      sinceBlock:
+        10166989
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      sinceBlock:
+        13125225
    }
```

```diff
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) {
    +++ description: None
      sinceBlock:
+        10167778
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      sinceBlock:
+        10735454
    }
```

```diff
    contract StakeManagerExtension (0xef49Ea6996073752b6840CDA34773FFA78F78166) {
    +++ description: None
      sinceBlock:
+        12115595
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      sinceBlock:
+        10372536
    }
```

Generated with discovered.json: 0xc6a0e8d5d1c63a2b0f06a5de6aeb7b09ed984a07

# Diff at Mon, 20 Jan 2025 11:46:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@658eb33e9afd98eac45a3037d195357115d19a86 block: 21465440
- current block number: 21665493

## Description

Vali added.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        104
+        105
    }
```

Generated with discovered.json: 0x5ac6c2a515db42f924e38ce0e0e1178c36948115

# Diff at Mon, 20 Jan 2025 11:09:54 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21465440
- current block number: 21465440

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21465440 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      receivedPermissions.9.target:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      receivedPermissions.9.from:
+        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      receivedPermissions.8.target:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      receivedPermissions.8.from:
+        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      receivedPermissions.7.target:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      receivedPermissions.7.from:
+        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      receivedPermissions.6.target:
-        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      receivedPermissions.6.from:
+        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      receivedPermissions.5.target:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      receivedPermissions.5.from:
+        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      receivedPermissions.4.target:
-        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      receivedPermissions.4.from:
+        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      receivedPermissions.3.target:
-        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      receivedPermissions.3.from:
+        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      receivedPermissions.2.target:
-        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      receivedPermissions.2.from:
+        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      receivedPermissions.1.target:
-        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      receivedPermissions.1.from:
+        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      receivedPermissions.0.target:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
      receivedPermissions.0.from:
+        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      issuedPermissions.0.to:
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      issuedPermissions.0.to:
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
      receivedPermissions.0.from:
+        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
    }
```

Generated with discovered.json: 0x8a3b04105fddb96e5e53c6300331eb93145078d0

# Diff at Mon, 23 Dec 2024 13:21:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@18325a975c44684702f30ee366361589e4c2ed8c block: 21141675
- current block number: 21465440

## Description

Slashing Manager reference removed (the contract was unverified and unused).

## Watched changes

```diff
-   Status: DELETED
    contract SlashingManager (0x01F645DcD6C796F6BC6C982159B32fAaaebdC96A)
    +++ description: None
```

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      values.getSlashingManagerAddress:
-        "0x01F645DcD6C796F6BC6C982159B32fAaaebdC96A"
+        "0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.currentValidatorSetSize:
-        105
+        104
    }
```

Generated with discovered.json: 0xc20a91b80a6975330aea8d251983186767413fa3

# Diff at Tue, 05 Nov 2024 14:19:22 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5e6ce51851b57187ccdd52c4944a82e2a8ab1e88 block: 20997846
- current block number: 21121997

## Description

Minor patch upgrade. Removes `drainValidatorShares()` and `drain()` permissioned functions from the StakeManager, the rest are lib changes.

## Watched changes

```diff
-   Status: DELETED
    contract ValidatorShare (0x053FA9b934b83E1E0ffc7e98a41aAdc3640bB462)
    +++ description: None
```

```diff
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: None
      sourceHashes.1:
-        "0xee5a9e827bcc91e480a2d03b37006a7a028e7785a3c351f49251fd7e6521ad30"
+        "0xda0990aeeb22bcf3c867d4f398d00bd7d2f15aef3add8c60800711185b34a09c"
      values.$implementation:
-        "0x31f9c8c786aD7cc70ad10cF136B36681d340b792"
+        "0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168"
      values.implementation:
-        "0x31f9c8c786aD7cc70ad10cF136B36681d340b792"
+        "0x6F8a42cf6f3CE657B66A9d5849f1251dE7a35168"
    }
```

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      values.getValidatorShareAddress:
-        "0x053FA9b934b83E1E0ffc7e98a41aAdc3640bB462"
+        "0x7e94d6cAbb20114b22a088d828772645f68CC67B"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      sourceHashes.1:
-        "0xa084de5be3dc11f2a48e65491394d0ee5c3c2aecf08f90d10c9d1cce6faba01d"
+        "0x5b260eb8b498c90359fa555e522f2fdd615857ea55e37c785de7da84915bfa7d"
      values.$implementation:
-        "0x97a3500083348A147F419b8a65717909762c389f"
+        "0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
      values.$pastUpgrades.8:
+        ["2024-11-04T15:38:47.000Z","0xa6a8a4e53e07aaca3a49c554781538762a1457b47b82e3f4a0edd54b18676f7d",["0x3AD88467E40399dc6Ae10427f8B0842348d9076c"]]
      values.$upgradeCount:
-        8
+        9
      values.implementation:
-        "0x97a3500083348A147F419b8a65717909762c389f"
+        "0x3AD88467E40399dc6Ae10427f8B0842348d9076c"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      sourceHashes.1:
-        "0xdc4360c93969702ab43800fb0154ca71259a30c57fa03a1f9567c3a3937c4b3e"
+        "0x0f4d3951fb826a28e98a0923400b0173d459b26141d47b08227689849ce11141"
      values.$implementation:
-        "0x8F372f5404514cec63A3F88BAac772Cc620F2281"
+        "0x639f13D5f30B47c792b6851238c05D0b623C77DE"
      values.$pastUpgrades.11:
+        ["2024-11-04T15:38:47.000Z","0xa6a8a4e53e07aaca3a49c554781538762a1457b47b82e3f4a0edd54b18676f7d",["0x639f13D5f30B47c792b6851238c05D0b623C77DE"]]
      values.$upgradeCount:
-        11
+        12
      values.implementation:
-        "0x8F372f5404514cec63A3F88BAac772Cc620F2281"
+        "0x639f13D5f30B47c792b6851238c05D0b623C77DE"
    }
```

```diff
+   Status: CREATED
    contract ValidatorShare (0x7e94d6cAbb20114b22a088d828772645f68CC67B)
    +++ description: None
```

## Source code changes

```diff
.../RootChainManager/RootChainManager.sol          |  11 +-
 .../StakeManager/StakeManager.sol                  | 364 ------------------
 .../{.flat@20997846 => .flat}/ValidatorShare.sol   |   6 +-
 .../WithdrawManager/WithdrawManager.sol            | 419 +++++++++++----------
 4 files changed, 218 insertions(+), 582 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20997846 (main branch discovery), not current.

```diff
    contract ValidatorShare (0x053FA9b934b83E1E0ffc7e98a41aAdc3640bB462) {
    +++ description: None
      errors:
+        {"getRewardPerShare":"Execution reverted"}
    }
```

Generated with discovered.json: 0x309a4e2bee30381821c09e8248ae6b71a78d1cb7

# Diff at Mon, 21 Oct 2024 11:09:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20997846
- current block number: 20997846

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20997846 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      values.$pastUpgrades.3.2:
+        ["0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"]
      values.$pastUpgrades.3.1:
-        ["0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.2.2:
+        ["0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"]
      values.$pastUpgrades.2.1:
-        ["0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.1.2:
+        ["0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"]
      values.$pastUpgrades.1.1:
-        ["0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"]
+        "0xbacffdae190eb0d874ee203c3b9724675ba2ec9bd3e4718e3f10ddf6a3829750"
      values.$pastUpgrades.0.2:
+        ["0x46cA157573005281774be9be9a4187cce4ec1871"]
      values.$pastUpgrades.0.1:
-        ["0x46cA157573005281774be9be9a4187cce4ec1871"]
+        "0x424a5ef265f26225861f6abb808c5663ee9f161d135511324c59975917f2fd97"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      values.$pastUpgrades.5.2:
+        ["0xFD47E7d657b07B071C3362bBCe908a70895EE747"]
      values.$pastUpgrades.5.1:
-        ["0xFD47E7d657b07B071C3362bBCe908a70895EE747"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.4.2:
+        ["0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"]
      values.$pastUpgrades.4.1:
-        ["0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.3.2:
+        ["0xDb161A896Be50a020B636D6B60DA7c59817412a5"]
      values.$pastUpgrades.3.1:
-        ["0xDb161A896Be50a020B636D6B60DA7c59817412a5"]
+        "0xf4a819f461ffc47417d7518d9a1a5c669bf2ea4eb8b6b0d2ffd14b7a35098671"
      values.$pastUpgrades.2.2:
+        ["0x4c2aA63BF1d867fbAD14f1d505481c16e4862201"]
      values.$pastUpgrades.2.1:
-        ["0x4c2aA63BF1d867fbAD14f1d505481c16e4862201"]
+        "0x8e3021aef9032d2bf227d7b767d066ba56b38426551091a8367249b152e548d0"
      values.$pastUpgrades.1.2:
+        ["0x62414D03084EeB269E18C970a21f45D2967F0170"]
      values.$pastUpgrades.1.1:
-        ["0x62414D03084EeB269E18C970a21f45D2967F0170"]
+        "0x1c0ec24ac7547012063a49ad15a5c06fc66e57c43620cefa10c1627ebcaa60b5"
      values.$pastUpgrades.0.2:
+        ["0xbf3d5d13b3Cb79A6173394046973C34A60Ac8A41"]
      values.$pastUpgrades.0.1:
-        ["0xbf3d5d13b3Cb79A6173394046973C34A60Ac8A41"]
+        "0x9f3a72e8679d06a77159d7689969c418b94569774d1d6ba1774f496ca2b15535"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      values.$pastUpgrades.3.2:
+        ["0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"]
      values.$pastUpgrades.3.1:
-        ["0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.2.2:
+        ["0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"]
      values.$pastUpgrades.2.1:
-        ["0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.1.2:
+        ["0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"]
      values.$pastUpgrades.1.1:
-        ["0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"]
+        "0xbacffdae190eb0d874ee203c3b9724675ba2ec9bd3e4718e3f10ddf6a3829750"
      values.$pastUpgrades.0.2:
+        ["0xC760DefB87E5194E62b282c2a76CBCe4766d7345"]
      values.$pastUpgrades.0.1:
-        ["0xC760DefB87E5194E62b282c2a76CBCe4766d7345"]
+        "0xd7497c770cd4812ca146b91a14ba1bac4198ff8dc7b9e5c3444906d297f275a1"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.$pastUpgrades.7.2:
+        ["0x97a3500083348A147F419b8a65717909762c389f"]
      values.$pastUpgrades.7.1:
-        ["0x97a3500083348A147F419b8a65717909762c389f"]
+        "0x74d19c35b5b4e6be7946db761b9365e3feb2c1914ae281ac7f6943c4d36e4bd5"
      values.$pastUpgrades.6.2:
+        ["0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"]
      values.$pastUpgrades.6.1:
-        ["0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"]
+        "0xa60b52f74a37a43795e7e04abb7de4059e5f32e54e80d197128d0b3de5cd46b9"
      values.$pastUpgrades.5.2:
+        ["0x644A0A4a4a9892f57Af7dFF1Db23cE2A235A255e"]
      values.$pastUpgrades.5.1:
-        ["0x644A0A4a4a9892f57Af7dFF1Db23cE2A235A255e"]
+        "0xed78a9b4198f37563e5ba20f2596eb04400dca7ec921b8de3cfa014cead6629f"
      values.$pastUpgrades.4.2:
+        ["0xd6F5c46d4E1a02f9D145cEe41d2F8AF30D8d2d76"]
      values.$pastUpgrades.4.1:
-        ["0xd6F5c46d4E1a02f9D145cEe41d2F8AF30D8d2d76"]
+        "0xa939d22dafe9a2c271fc4a1cee1dadd3a79f5694b4ab9cf5341a8de0bc7b8373"
      values.$pastUpgrades.3.2:
+        ["0xd8EeB76bf9FEc7Efe3772383d5f38fd02243E56C"]
      values.$pastUpgrades.3.1:
-        ["0xd8EeB76bf9FEc7Efe3772383d5f38fd02243E56C"]
+        "0xaf367e1e4e24042e20ce96416275d4224cdc5d92a2c9b56a61ac812f4213c3ab"
      values.$pastUpgrades.2.2:
+        ["0xB955EE20A7F1D6F9bD68805e6EefE2cBc5d8220D"]
      values.$pastUpgrades.2.1:
-        ["0xB955EE20A7F1D6F9bD68805e6EefE2cBc5d8220D"]
+        "0x8f97d868f67d22169634a7033183b2cdaef15be181748a4e9d5e5a822b94384d"
      values.$pastUpgrades.1.2:
+        ["0xf58Ec2F599EC32f2aE104984F41C1fB1377ECEBa"]
      values.$pastUpgrades.1.1:
-        ["0xf58Ec2F599EC32f2aE104984F41C1fB1377ECEBa"]
+        "0xa7c483e80f2b9cf86703aca7d2b6ee8251b10f7ecc271f954bb05d89abef0a1d"
      values.$pastUpgrades.0.2:
+        ["0x9a6bC66Ce2E008D59654bc0053Ce2d01f09C8B90"]
      values.$pastUpgrades.0.1:
-        ["0x9a6bC66Ce2E008D59654bc0053Ce2d01f09C8B90"]
+        "0x8ea380d0c2c5c3ae9758aa459f6420eeb02aa25f38a5e1c4c471574780119f31"
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x0672777617CAA1E778083a4f74eBC997262C9EdD"]
      values.$pastUpgrades.1.1:
-        ["0x0672777617CAA1E778083a4f74eBC997262C9EdD"]
+        "0x56107de4b0cfb9f1e22a05f4f4e3b6b18331288256f68001c2a90f0c4a43ce5f"
      values.$pastUpgrades.0.2:
+        ["0x762540dB57aBdB6d32E5B5b8856986C0418A3b82"]
      values.$pastUpgrades.0.1:
-        ["0x762540dB57aBdB6d32E5B5b8856986C0418A3b82"]
+        "0xa059a7a9e6d3a970d4c560decf0a819ffb712d5b0042f65a4a1d7fa288bc2aea"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      values.$pastUpgrades.4.2:
+        ["0xeB185ED8f664D105903EF434E5becd214a8AC874"]
      values.$pastUpgrades.4.1:
-        ["0xeB185ED8f664D105903EF434E5becd214a8AC874"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.3.2:
+        ["0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"]
      values.$pastUpgrades.3.1:
-        ["0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.2.2:
+        ["0x54006763154c764da4AF42a8c3cfc25Ea29765D5"]
      values.$pastUpgrades.2.1:
-        ["0x54006763154c764da4AF42a8c3cfc25Ea29765D5"]
+        "0x8e3021aef9032d2bf227d7b767d066ba56b38426551091a8367249b152e548d0"
      values.$pastUpgrades.1.2:
+        ["0x499a865ac595e6167482d2bd5A224876baB85ab4"]
      values.$pastUpgrades.1.1:
-        ["0x499a865ac595e6167482d2bd5A224876baB85ab4"]
+        "0xbacffdae190eb0d874ee203c3b9724675ba2ec9bd3e4718e3f10ddf6a3829750"
      values.$pastUpgrades.0.2:
+        ["0xb6a508B418d49080Ce4AE4F140e585A0f95C1326"]
      values.$pastUpgrades.0.1:
-        ["0xb6a508B418d49080Ce4AE4F140e585A0f95C1326"]
+        "0x9c64c32cd9c5ce9902b43fda233d5a9aa7a40659521c2a2e440831269b65758c"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      values.$pastUpgrades.7.2:
+        ["0xba31389292f7EdfC7b60B937b97014b4C354689b"]
      values.$pastUpgrades.7.1:
-        ["0xba31389292f7EdfC7b60B937b97014b4C354689b"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.6.2:
+        ["0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"]
      values.$pastUpgrades.6.1:
-        ["0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.5.2:
+        ["0x7FBd00c577cAA70318BCF1c6c11e23732823b387"]
      values.$pastUpgrades.5.1:
-        ["0x7FBd00c577cAA70318BCF1c6c11e23732823b387"]
+        "0x22aa641fbd0fc20230781b518e1fe62be838bbc986a871b24c2c0a3927d0663f"
      values.$pastUpgrades.4.2:
+        ["0x58aDFa7960bf7Cf39965B46D796Fe66CD8f38283"]
      values.$pastUpgrades.4.1:
-        ["0x58aDFa7960bf7Cf39965B46D796Fe66CD8f38283"]
+        "0xc4e0c5300312a42a502b986a5fd38356e94ef487efde8a15ec2a7009dae3e11e"
      values.$pastUpgrades.3.2:
+        ["0x71A1666727Ea5A9B32C23cB09ABa29954e7a4a78"]
      values.$pastUpgrades.3.1:
-        ["0x71A1666727Ea5A9B32C23cB09ABa29954e7a4a78"]
+        "0x3de47d3d49b1b06f2d2619fa3668781a1bea74ba06f30cf9c747a728510eea6a"
      values.$pastUpgrades.2.2:
+        ["0xa0451a72f243A5173ea604B43B5F61EE76376551"]
      values.$pastUpgrades.2.1:
-        ["0xa0451a72f243A5173ea604B43B5F61EE76376551"]
+        "0x47d11331b2586042cab56fe36a6e49ef431e0f90a5f4f5ac446ce18ed8f328dc"
      values.$pastUpgrades.1.2:
+        ["0x9b02a268fBb66Eb24AC9557DAEbA7aa6f04A89c2"]
      values.$pastUpgrades.1.1:
-        ["0x9b02a268fBb66Eb24AC9557DAEbA7aa6f04A89c2"]
+        "0xbacffdae190eb0d874ee203c3b9724675ba2ec9bd3e4718e3f10ddf6a3829750"
      values.$pastUpgrades.0.2:
+        ["0x3Bf44AD2e36f39572175C72C1D0Fa85933c6E0b6"]
      values.$pastUpgrades.0.1:
-        ["0x3Bf44AD2e36f39572175C72C1D0Fa85933c6E0b6"]
+        "0xa2fda0fb21389302bd7944ebd376a6cf44f6d206a19ffae4354c025363a290a0"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      values.$pastUpgrades.3.2:
+        ["0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"]
      values.$pastUpgrades.3.1:
-        ["0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.2.2:
+        ["0xab00328234bC22430c78847094A68a6836574fFB"]
      values.$pastUpgrades.2.1:
-        ["0xab00328234bC22430c78847094A68a6836574fFB"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.1.2:
+        ["0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"]
      values.$pastUpgrades.1.1:
-        ["0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"]
+        "0x8e3021aef9032d2bf227d7b767d066ba56b38426551091a8367249b152e548d0"
      values.$pastUpgrades.0.2:
+        ["0xFdc26CDA2d2440d0E83CD1DeE8E8bE48405806DC"]
      values.$pastUpgrades.0.1:
-        ["0xFdc26CDA2d2440d0E83CD1DeE8E8bE48405806DC"]
+        "0x7e108d7b6c1a76278a8270dceaeff6ac65029a12cef33d12b6b83c848f5a8609"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      values.$pastUpgrades.10.2:
+        ["0x8F372f5404514cec63A3F88BAac772Cc620F2281"]
      values.$pastUpgrades.10.1:
-        ["0x8F372f5404514cec63A3F88BAac772Cc620F2281"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.9.2:
+        ["0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"]
      values.$pastUpgrades.9.1:
-        ["0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.8.2:
+        ["0x37D26DC2890b35924b40574BAc10552794771997"]
      values.$pastUpgrades.8.1:
-        ["0x37D26DC2890b35924b40574BAc10552794771997"]
+        "0x537afb3b705a7458e31ea0b4ec7e317dbad36645460676ff6171fac0516093a0"
      values.$pastUpgrades.7.2:
+        ["0x6aBB753C1893194DE4a83c6e8B4EadFc105Fd5f5"]
      values.$pastUpgrades.7.1:
-        ["0x6aBB753C1893194DE4a83c6e8B4EadFc105Fd5f5"]
+        "0x8e3021aef9032d2bf227d7b767d066ba56b38426551091a8367249b152e548d0"
      values.$pastUpgrades.6.2:
+        ["0x6866FE89723713282BF6aB2fb8f03b0ee1833ABE"]
      values.$pastUpgrades.6.1:
-        ["0x6866FE89723713282BF6aB2fb8f03b0ee1833ABE"]
+        "0x8e3021aef9032d2bf227d7b767d066ba56b38426551091a8367249b152e548d0"
      values.$pastUpgrades.5.2:
+        ["0x7CfA0f105a4922E89666D7D63689d9C9b1eA7a19"]
      values.$pastUpgrades.5.1:
-        ["0x7CfA0f105a4922E89666D7D63689d9C9b1eA7a19"]
+        "0x481ab61601843d6186c15a98f078ab273cf654b476e62a96d25fbe5ab3fcdf08"
      values.$pastUpgrades.4.2:
+        ["0x296AC8fb39279BbcFF6eDc9FddF1d2f4aEa1631b"]
      values.$pastUpgrades.4.1:
-        ["0x296AC8fb39279BbcFF6eDc9FddF1d2f4aEa1631b"]
+        "0x54f5399ff524598d12940be626bbfe5a407f288981f2ed7912f42a51da160516"
      values.$pastUpgrades.3.2:
+        ["0xEcFdefe1D67f93d3C154B67FD9d4ba62aB820DeA"]
      values.$pastUpgrades.3.1:
-        ["0xEcFdefe1D67f93d3C154B67FD9d4ba62aB820DeA"]
+        "0x8d16d130b5625edf8f807ce8c02303fa7a09154c4127e38b5c7e612658e67272"
      values.$pastUpgrades.2.2:
+        ["0x4015ccad9218b109d3339B356392C6EE8438e5d0"]
      values.$pastUpgrades.2.1:
-        ["0x4015ccad9218b109d3339B356392C6EE8438e5d0"]
+        "0x818eaf233a292714599882e5de3d254de791a15c5d5d2033d6f61e5ba1f76e18"
      values.$pastUpgrades.1.2:
+        ["0x0BfF34272aF650632236703a3D6d8e3c133421Cb"]
      values.$pastUpgrades.1.1:
-        ["0x0BfF34272aF650632236703a3D6d8e3c133421Cb"]
+        "0xbacffdae190eb0d874ee203c3b9724675ba2ec9bd3e4718e3f10ddf6a3829750"
      values.$pastUpgrades.0.2:
+        ["0xD4888faB8bd39A663B63161F5eE1Eae31a25B653"]
      values.$pastUpgrades.0.1:
-        ["0xD4888faB8bd39A663B63161F5eE1Eae31a25B653"]
+        "0x1457a23862a321795074e16b0e48a9a9d90bcdd480c35061a20b8ad977e55617"
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"]
      values.$pastUpgrades.0.1:
-        ["0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"]
+        "0xa96acd8eab1fb85f8bd428f313baa2f35806157a6fe4629440ccee84c8089a98"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      values.$pastUpgrades.6.2:
+        ["0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"]
      values.$pastUpgrades.6.1:
-        ["0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"]
+        "0xf81d8f7db4694015fc14426465cc2936dc03e3a07da3a879dcea009ef2cf384a"
      values.$pastUpgrades.5.2:
+        ["0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"]
      values.$pastUpgrades.5.1:
-        ["0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"]
+        "0x0524bb8a888d645cfd326c307cf4503d6fa859add7f36433aac7410e1a8727d0"
      values.$pastUpgrades.4.2:
+        ["0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"]
      values.$pastUpgrades.4.1:
-        ["0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"]
+        "0x79038ddbcd8e8bf815e8b8b924661952838ebc2a58707cd6867a18e7b1481b7f"
      values.$pastUpgrades.3.2:
+        ["0xB272B6D99858B0EfB079946942006727fe105201"]
      values.$pastUpgrades.3.1:
-        ["0xB272B6D99858B0EfB079946942006727fe105201"]
+        "0xc4e0c5300312a42a502b986a5fd38356e94ef487efde8a15ec2a7009dae3e11e"
      values.$pastUpgrades.2.2:
+        ["0x637315199D6dcB7190BbfAcFB1E1cCe7f9632714"]
      values.$pastUpgrades.2.1:
-        ["0x637315199D6dcB7190BbfAcFB1E1cCe7f9632714"]
+        "0x3de47d3d49b1b06f2d2619fa3668781a1bea74ba06f30cf9c747a728510eea6a"
      values.$pastUpgrades.1.2:
+        ["0xf3f08b74B63d0C008Cea903ee59b346bF1d5e4Cd"]
      values.$pastUpgrades.1.1:
-        ["0xf3f08b74B63d0C008Cea903ee59b346bF1d5e4Cd"]
+        "0xbacffdae190eb0d874ee203c3b9724675ba2ec9bd3e4718e3f10ddf6a3829750"
      values.$pastUpgrades.0.2:
+        ["0x9aaae29879c95eD732babaBEa4cAe20A6D931DbB"]
      values.$pastUpgrades.0.1:
-        ["0x9aaae29879c95eD732babaBEa4cAe20A6D931DbB"]
+        "0xba65388f71f83d9630a8d9c213fc40068a246f48cbfc4f2ded6b1088ba64cd11"
    }
```

Generated with discovered.json: 0xcb681ca4317de943ca4f068767a49e573b4b070d

# Diff at Sat, 19 Oct 2024 06:33:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@493c96785a6a32c6417182bb9548d3a990297dbe block: 20862639
- current block number: 20997846

## Description

CHECKPOINT_REWARD (the base from which PoS validator reward is calculated) decreased by 25%.

## Watched changes

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.CHECKPOINT_REWARD:
-        "71795000000000000000000"
+        "53870967741900000000000"
    }
```

Generated with discovered.json: 0xd2ee1543eab281682ade13334c5bb0f3a6773e32

# Diff at Mon, 14 Oct 2024 10:54:21 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20862639
- current block number: 20862639

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20862639 (main branch discovery), not current.

```diff
    contract ValidatorShare (0x053FA9b934b83E1E0ffc7e98a41aAdc3640bB462) {
    +++ description: None
      sourceHashes:
+        ["0xa285ec05fa42906a15190dac19b3737d705cec2feac2e84aaa9666c40bd8f336"]
    }
```

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      sourceHashes:
+        ["0x428926e63c344a25fc6e1854be10f620c64143f66904314e15837a6734e132b1","0xda2db56264809ae744116955fe8ee8083707b093633a4d3aa1713a6d5fc0ee1c"]
    }
```

```diff
    contract CustomPredicate (0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) {
    +++ description: None
      sourceHashes:
+        ["0xd873771bacc2ec458452d650f61ff1f7907e3a4fe09888ae8b93cd61125511fa"]
    }
```

```diff
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      sourceHashes:
+        ["0x66815b2f8b05e9960d6f4c23ca95251145298d7577c32c5e029b90f9a4e38bbb"]
    }
```

```diff
    contract StateSender (0x28e4F3a7f651294B9564800b2D01f35189A5bFbE) {
    +++ description: None
      sourceHashes:
+        ["0x2f6878db7119cba5b64851fc04d0bd822ce210db74bf11ca1255f000eb88065f"]
    }
```

```diff
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: None
      sourceHashes:
+        ["0x05029129ea02d46e1d659b46c83ec5822b7d15f5d332a3dd100436ebeabb01b4","0xee5a9e827bcc91e480a2d03b37006a7a028e7785a3c351f49251fd7e6521ad30"]
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      sourceHashes:
+        ["0xe451506fc197d18a883ecbc36c3792de9fb5966cf3ed7031a09148cb12b7f8fe","0x6bcd5917763490ae131f09d4c3a6866f1af10ca4a99f233b8965efaa8c358b6a"]
    }
```

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      sourceHashes:
+        ["0x918d93a767fea4cb4801e9046bb76680284c46253d3d3f38614e9999be36e5e8"]
    }
```

```diff
    contract ERC721PredicateBurnOnly (0x36C2503d53C6948331144b85D1e74a3B96731d1b) {
    +++ description: None
      sourceHashes:
+        ["0xf09e81f94877953f148b12864ec341367f4708956fbcd7803208c364bce87f8d"]
    }
```

```diff
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b) {
    +++ description: None
      sourceHashes:
+        ["0x56357b4fdb898e49aff0370db0c900b81a28004a5c5932d0cbe0f8ac8e017b39","0xc5b5f88996b07c7bbc95a43cde9d9dd36d460beb6780e633858131ed36e1cbc9"]
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      sourceHashes:
+        ["0x63f5481a49da196498b6cd77450d4e12da12c7608ab022b417dbed836935e0f7","0xdb2c7a7688883aa90817563334c9613daee6ccad8d086ff273d6b484340444ab"]
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      sourceHashes:
+        ["0x802005602f9307c4394cd8cee610c3c1373e6876b348605733983a5d3d5b9248"]
    }
```

```diff
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      sourceHashes:
+        ["0x3d5900e83820883d56342fee2c6ac21046702b686ae86d2ce5d2ac1beafe8b9e"]
    }
```

```diff
    contract RootChainInitialImplementation (0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84) {
    +++ description: None
      sourceHashes:
+        ["0xd8261395dc342e63946716f52052725e094de2da9b6dca487e1f7cf3cecd797f"]
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      sourceHashes:
+        ["0xb67879bcf8a6042a86ae7689dda6879e93241b0d8a0a4f82adb4d00ab828cd13","0xa084de5be3dc11f2a48e65491394d0ee5c3c2aecf08f90d10c9d1cce6faba01d"]
    }
```

```diff
    contract ERC20PredicateBurnOnly (0x626fb210bf50e201ED62cA2705c16DE2a53DC966) {
    +++ description: None
      sourceHashes:
+        ["0x092f79b45e87c85adda18907fcbba7aed8e404cfabc82f58091060b80b179a2c"]
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      sourceHashes:
+        ["0x66fd0eba29db6a9a912c2986bcbdbd0e2dbef00e6507132ecf8a9e358d9ce7bd","0x6739012cebcf9f8a3b471a230adc99bb3840a605867d4f20a9c11bf6e7a05d96"]
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: None
      sourceHashes:
+        ["0x0df18be01283a9eaa99600142abf19bdd63f71974788d53044022ba32643a2f7","0x5a4efa55552545ebc05194d3649859f5731b5beb3358f26dadb38330cec78719"]
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      sourceHashes:
+        ["0xcd0a12ca9277d60031fd022482b8174c79dabb5d731b80609041c6778a899455","0x366c91202d3a2d7866e03ca63c5642da8ae32252a79ec9f171a4ddb75437df71"]
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: None
      sourceHashes:
+        ["0xf3a9eafd244e85252bdcfb1873e8503ed1e03781a220e97d71c01fa9dc3a5b33","0xd35b67d8f30e644710988f565f06bbc06eee75ae1ed4b4d46c3e193266e7163c"]
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      sourceHashes:
+        ["0x378a22860f926f5ba4dd478549ef1dc9f126335557b56556444e5c1393bdbfef","0x4dcf96c463738c373c6726e2304e718115843041080f89a520d8d6fb2f357820"]
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      sourceHashes:
+        ["0x34f85d595f0b3aa60f0923146a83aa86f341f7af1ef6f77e26c1a270622921d8","0x32f8c95c75000ff3e167903d7561c542e4365588e0a7c4cdc6651b3891a40591"]
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      sourceHashes:
+        ["0xbbbf27b3fdffff6edc7bb78c7f8d8b0e49e427ea37c77f6c0ee0824742a1480a","0xdc4360c93969702ab43800fb0154ca71259a30c57fa03a1f9567c3a3937c4b3e"]
    }
```

```diff
    contract MaticWETH (0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8) {
    +++ description: None
      sourceHashes:
+        ["0x0d48a92770ee4436f7954622fc986c7382432501a9ff5b4753d102af8ae18c0f"]
    }
```

```diff
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: None
      sourceHashes:
+        ["0x6f083446e02260d9c548d8b66bfe0bf437ae747e1e7163a71a5f1a6c4cabcd54"]
    }
```

```diff
    contract MerklePatriciaProof (0xA6FA4fB5f76172d178d61B04b0ecd319C5d1C0aa) {
    +++ description: None
      sourceHashes:
+        ["0x4ed456a42fb2d64a519655fec3e48ae6f791f0dbd06960ead61664e86828a82b"]
    }
```

```diff
    contract ValidatorShareFactory (0xc4FA447A0e77Eff9717b09C057B40570813bb642) {
    +++ description: None
      sourceHashes:
+        ["0xe388adb0a2a9179ef6156bc2aff8d97746405656abea331f24a11da4b622a864"]
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      sourceHashes:
+        ["0x8dc59ef7baa1bce6bb67f6ec23ed1ceaebe480311b8e2a82f989d89be1b410f6"]
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      sourceHashes:
+        ["0x75b6f36e579b7ca292618007259914df1193b03e1d05204fea00bc8e4d2eec83","0xbde7c4ae6d29f2d5ac51feeb27ed9d65ea22f779fda4a41e97f24622dcf84a46"]
    }
```

```diff
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca) {
    +++ description: None
      sourceHashes:
+        ["0x8ab86a61175e5d05a7397611f3be4b4979a70b9c498bf772de63c31455e9393d"]
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      sourceHashes:
+        ["0x1d84e4aa2ca9808f7866a5d3c6c804956136d56a985525328da76b85a63238f3","0xfb5adba76f3e09db109bb95a396cf305bba6d711df04b5bfd12b226816fc5556"]
    }
```

```diff
    contract StakeManagerExtension (0xef49Ea6996073752b6840CDA34773FFA78F78166) {
    +++ description: None
      sourceHashes:
+        ["0x0efa258772085a1651cde756807a2fa451169f701ccba9eae9d4e25cb85fa558"]
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      sourceHashes:
+        ["0xd5a33441170541b7df25812e0e3dff6562b2f09ab835a6b431cb9e7198a47605","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

Generated with discovered.json: 0x18c74dd8f4b2dd18238d0c729a359b450b099e75

# Diff at Tue, 01 Oct 2024 10:54:10 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20862639
- current block number: 20862639

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20862639 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-08-26T10:28:42.000Z",["0x46cA157573005281774be9be9a4187cce4ec1871"]],["2020-11-18T07:48:02.000Z",["0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"]],["2024-08-25T16:11:47.000Z",["0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"]],["2024-08-27T11:02:23.000Z",["0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"]]]
      values.$upgradeCount:
+        4
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-02-12T05:32:55.000Z",["0xbf3d5d13b3Cb79A6173394046973C34A60Ac8A41"]],["2021-04-21T11:45:46.000Z",["0x62414D03084EeB269E18C970a21f45D2967F0170"]],["2021-09-26T07:01:07.000Z",["0x4c2aA63BF1d867fbAD14f1d505481c16e4862201"]],["2022-03-02T10:12:36.000Z",["0xDb161A896Be50a020B636D6B60DA7c59817412a5"]],["2024-08-25T16:11:47.000Z",["0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"]],["2024-08-27T11:02:23.000Z",["0xFD47E7d657b07B071C3362bBCe908a70895EE747"]]]
      values.$upgradeCount:
+        6
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-08-26T10:11:21.000Z",["0xC760DefB87E5194E62b282c2a76CBCe4766d7345"]],["2020-11-18T07:48:02.000Z",["0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"]],["2024-08-25T16:11:47.000Z",["0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"]],["2024-08-27T11:02:23.000Z",["0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"]]]
      values.$upgradeCount:
+        4
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-07-16T12:32:01.000Z",["0x9a6bC66Ce2E008D59654bc0053Ce2d01f09C8B90"]],["2020-10-27T11:43:55.000Z",["0xf58Ec2F599EC32f2aE104984F41C1fB1377ECEBa"]],["2021-03-26T16:24:09.000Z",["0xB955EE20A7F1D6F9bD68805e6EefE2cBc5d8220D"]],["2021-03-26T17:05:24.000Z",["0xd8EeB76bf9FEc7Efe3772383d5f38fd02243E56C"]],["2021-06-18T13:08:09.000Z",["0xd6F5c46d4E1a02f9D145cEe41d2F8AF30D8d2d76"]],["2022-01-26T07:47:11.000Z",["0x644A0A4a4a9892f57Af7dFF1Db23cE2A235A255e"]],["2022-11-15T16:28:23.000Z",["0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"]],["2024-09-04T16:31:35.000Z",["0x97a3500083348A147F419b8a65717909762c389f"]]]
      values.$upgradeCount:
+        8
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-03-26T16:01:24.000Z",["0x762540dB57aBdB6d32E5B5b8856986C0418A3b82"]],["2021-12-02T06:09:51.000Z",["0x0672777617CAA1E778083a4f74eBC997262C9EdD"]]]
      values.$upgradeCount:
+        2
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-08-26T10:33:28.000Z",["0xb6a508B418d49080Ce4AE4F140e585A0f95C1326"]],["2020-11-18T07:48:02.000Z",["0x499a865ac595e6167482d2bd5A224876baB85ab4"]],["2021-09-26T07:01:07.000Z",["0x54006763154c764da4AF42a8c3cfc25Ea29765D5"]],["2024-08-25T16:11:47.000Z",["0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"]],["2024-08-27T11:02:23.000Z",["0xeB185ED8f664D105903EF434E5becd214a8AC874"]]]
      values.$upgradeCount:
+        5
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-08-26T10:15:37.000Z",["0x3Bf44AD2e36f39572175C72C1D0Fa85933c6E0b6"]],["2020-11-18T07:48:02.000Z",["0x9b02a268fBb66Eb24AC9557DAEbA7aa6f04A89c2"]],["2021-02-24T11:40:48.000Z",["0xa0451a72f243A5173ea604B43B5F61EE76376551"]],["2021-03-12T06:45:22.000Z",["0x71A1666727Ea5A9B32C23cB09ABa29954e7a4a78"]],["2021-04-09T07:18:40.000Z",["0x58aDFa7960bf7Cf39965B46D796Fe66CD8f38283"]],["2022-11-15T05:50:59.000Z",["0x7FBd00c577cAA70318BCF1c6c11e23732823b387"]],["2024-08-25T16:11:47.000Z",["0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"]],["2024-08-27T11:02:23.000Z",["0xba31389292f7EdfC7b60B937b97014b4C354689b"]]]
      values.$upgradeCount:
+        8
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-02-12T03:43:02.000Z",["0xFdc26CDA2d2440d0E83CD1DeE8E8bE48405806DC"]],["2021-09-26T07:01:07.000Z",["0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"]],["2024-08-25T16:11:47.000Z",["0xab00328234bC22430c78847094A68a6836574fFB"]],["2024-08-27T11:02:23.000Z",["0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"]]]
      values.$upgradeCount:
+        4
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-08-26T10:09:10.000Z",["0xD4888faB8bd39A663B63161F5eE1Eae31a25B653"]],["2020-11-18T07:48:02.000Z",["0x0BfF34272aF650632236703a3D6d8e3c133421Cb"]],["2021-01-22T18:50:08.000Z",["0x4015ccad9218b109d3339B356392C6EE8438e5d0"]],["2021-02-24T11:42:20.000Z",["0xEcFdefe1D67f93d3C154B67FD9d4ba62aB820DeA"]],["2021-04-28T11:52:47.000Z",["0x296AC8fb39279BbcFF6eDc9FddF1d2f4aEa1631b"]],["2021-08-05T09:27:28.000Z",["0x7CfA0f105a4922E89666D7D63689d9C9b1eA7a19"]],["2021-09-26T07:01:07.000Z",["0x6866FE89723713282BF6aB2fb8f03b0ee1833ABE"]],["2021-09-26T07:01:07.000Z",["0x6aBB753C1893194DE4a83c6e8B4EadFc105Fd5f5"]],["2022-08-21T07:40:43.000Z",["0x37D26DC2890b35924b40574BAc10552794771997"]],["2024-08-25T16:11:47.000Z",["0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"]],["2024-08-27T11:02:23.000Z",["0x8F372f5404514cec63A3F88BAac772Cc620F2281"]]]
      values.$upgradeCount:
+        11
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      values.$pastUpgrades:
+        [["2021-08-30T06:28:28.000Z",["0xf17461C73d32f7545ADfdd478a6eC5a382F5A58f"]]]
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      values.$pastUpgrades:
+        [["2020-08-26T10:13:28.000Z",["0x9aaae29879c95eD732babaBEa4cAe20A6D931DbB"]],["2020-11-18T07:48:02.000Z",["0xf3f08b74B63d0C008Cea903ee59b346bF1d5e4Cd"]],["2021-03-12T06:45:22.000Z",["0x637315199D6dcB7190BbfAcFB1E1cCe7f9632714"]],["2021-04-09T07:18:40.000Z",["0xB272B6D99858B0EfB079946942006727fe105201"]],["2022-05-26T10:17:23.000Z",["0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"]],["2024-08-25T16:11:47.000Z",["0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"]],["2024-08-27T11:02:23.000Z",["0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"]]]
      values.$upgradeCount:
+        7
    }
```

Generated with discovered.json: 0xc9692571aec67bd25ab9438b82272a7c15a33947

# Diff at Mon, 30 Sep 2024 09:42:21 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@eec6993b988ab9a9f325d04da2e9717ed24ad0b9 block: 20719990
- current block number: 20862639

## Description

1 Polygon validator unstaked (removed).

## Watched changes

```diff
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      values.totalSupply:
-        127
+        126
    }
```

Generated with discovered.json: 0x3d35e33e8d7c7a42b99c510b19d0ecafea220295

# Diff at Tue, 10 Sep 2024 11:43:09 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@07425576ea2ee80a2328e3024a4ec30d3118550a block: 20685291
- current block number: 20719990

## Description

Merge polygonpos and -plasma discoveries into this one.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20685291 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract CustomPredicate (0x10ebE6EC94922F1c213E4C363C3BB66D4A9E9d35) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":[]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x63ec5767F54F6943750A70eB6117EA2D9Ca77313","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
      template:
+        "polygonposbridge/predicate"
    }
```

```diff
+   Status: CREATED
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DepositManager (0x401F6c983eA34274ec46f84D70b31C151321188b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootChainInitialImplementation (0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca)
    +++ description: None
```

Generated with discovered.json: 0x791f279bb075629857db0e605c5766289c93b59c

# Diff at Thu, 05 Sep 2024 15:30:36 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d01da0bcdde8e77051659c9718e449a44f5f957a block: 20669997
- current block number: 20685291

## Description

[PIP-42](https://github.com/maticnetwork/Polygon-Improvement-Proposals/blob/63c54e7cf534bed44e034fe32a05ff0fafe75a47/PIPs/PIP-42.md) is executed onchain. This upgrade adds POL as a staking token in a backwards-compatible way.

### ValidatorShare.sol
- POL compatibility via new functions like `buyVoucherPOL()` and `sellVoucher_newPOL()`
- permit compatibility (POL supports permit)

### StakeManager.sol
- POL compatibility via new functions with -POL suffix
- contract can convert POL to MATIC and vice versa within a call via the new migration contract
- `slash()` now just always reverts

## Watched changes

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      values.getValidatorShareAddress:
-        "0xf98864DA30a5bd657B13e70A57f5718aBf7BAB31"
+        "0x053FA9b934b83E1E0ffc7e98a41aAdc3640bB462"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.$implementation:
-        "0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"
+        "0x97a3500083348A147F419b8a65717909762c389f"
      values.implementation:
-        "0xbA9Ac3C9983a3e967f0f387c75cCbD38Ad484963"
+        "0x97a3500083348A147F419b8a65717909762c389f"
      values.token:
-        "0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0"
+        "0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6"
      values.migration:
+        "0x29e7DF7b6A1B2b07b731457f499E1696c60E2C4e"
      values.tokenMatic:
+        "0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0"
    }
```

```diff
-   Status: DELETED
    contract ValidatorShareImpl (0xf98864DA30a5bd657B13e70A57f5718aBf7BAB31)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorShare (0x053FA9b934b83E1E0ffc7e98a41aAdc3640bB462)
    +++ description: None
```

## Source code changes

```diff
.../StakeManager/StakeManager.sol                  | 586 ++++++++++++---------
 .../ValidatorShare.sol}                            | 197 +++++--
 2 files changed, 477 insertions(+), 306 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20669997 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract MaticToken (0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0)
    +++ description: None
```

Generated with discovered.json: 0x6ecd5c52754a9bec3cceb909e212d746d9013042

# Diff at Tue, 03 Sep 2024 12:18:09 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@4aa95146cde1555bcce17311b090748c26bb20f8 block: 20632909
- current block number: 20669997

## Description

TimeLock (with zero minDelay) has been restored

## Watched changes

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.owner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.owner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: None
      values.owner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: None
      values.owner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.$admin:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
      values.proxyOwner:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
+        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.10:
-        {"permission":"upgrade","target":"0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"}
      receivedPermissions.9:
-        {"permission":"upgrade","target":"0xDB2382413bCb9c2F1B6b62B52238558266361D68"}
      receivedPermissions.8:
-        {"permission":"upgrade","target":"0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"}
      receivedPermissions.7:
-        {"permission":"upgrade","target":"0x9923263fA127b3d1484cFD649df8f1831c2A74e4"}
      receivedPermissions.6:
-        {"permission":"upgrade","target":"0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"}
      receivedPermissions.5:
-        {"permission":"upgrade","target":"0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"}
      receivedPermissions.4:
-        {"permission":"upgrade","target":"0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"}
      receivedPermissions.3:
-        {"permission":"upgrade","target":"0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"}
      receivedPermissions.2:
-        {"permission":"upgrade","target":"0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"}
      receivedPermissions.1:
-        {"permission":"upgrade","target":"0x2d641867411650cd05dB93B59964536b1ED5b1B7"}
      receivedPermissions.0.target:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
    }
```

```diff
+   Status: CREATED
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf)
    +++ description: None
```

## Source code changes

```diff
.../polygon-pos/ethereum/.flat/Timelock.sol        | 675 +++++++++++++++++++++
 1 file changed, 675 insertions(+)
```

Generated with discovered.json: 0xd48fcc3b5c0b6352327c6b5763773d9faf2bfd73

# Diff at Fri, 30 Aug 2024 07:54:44 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20632909
- current block number: 20632909

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20632909 (main branch discovery), not current.

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      receivedPermissions.10.via:
-        []
      receivedPermissions.9.via:
-        []
      receivedPermissions.8.via:
-        []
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

Generated with discovered.json: 0x893b501f63dab947ae9659982771bf04d7fb29a1

# Diff at Thu, 29 Aug 2024 09:45:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b4b2da50e6cfefe1b7675065f33cc39284a27e44 block: 20628344
- current block number: 20632909

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20628344 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922)
    +++ description: None
```

```diff
-   Status: DELETED
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca)
    +++ description: None
```

Generated with discovered.json: 0x662970b1bf0b32ad873da4a0f522ee69aef1a773

# Diff at Wed, 28 Aug 2024 16:41:41 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@ec0c665426c9791ef4860f527c8da5a8193eb4c2 block: 20612504
- current block number: 20628344

## Description

Predicates changed as ABI for exits got a new parameter. Insignificant change wrt to risks

## Watched changes

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      values.$implementation:
-        "0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"
+        "0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
      values.implementation:
-        "0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"
+        "0xCFA65db73cB45D458d0a98006d3d558b5e1F021d"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      values.$implementation:
-        "0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"
+        "0xFD47E7d657b07B071C3362bBCe908a70895EE747"
      values.implementation:
-        "0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"
+        "0xFD47E7d657b07B071C3362bBCe908a70895EE747"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      values.$implementation:
-        "0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"
+        "0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
      values.implementation:
-        "0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"
+        "0xB1fd4ae726c64A793588001EB465c46BD1BdF1cB"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      values.$implementation:
-        "0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"
+        "0xeB185ED8f664D105903EF434E5becd214a8AC874"
      values.implementation:
-        "0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"
+        "0xeB185ED8f664D105903EF434E5becd214a8AC874"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      values.$implementation:
-        "0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"
+        "0xba31389292f7EdfC7b60B937b97014b4C354689b"
      values.implementation:
-        "0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"
+        "0xba31389292f7EdfC7b60B937b97014b4C354689b"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      values.$implementation:
-        "0xab00328234bC22430c78847094A68a6836574fFB"
+        "0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
      values.implementation:
-        "0xab00328234bC22430c78847094A68a6836574fFB"
+        "0x94D40724d6aA4AB313065006E4bA8CA448dcDfae"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      values.$implementation:
-        "0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"
+        "0x8F372f5404514cec63A3F88BAac772Cc620F2281"
      values.implementation:
-        "0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"
+        "0x8F372f5404514cec63A3F88BAac772Cc620F2281"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      values.$implementation:
-        "0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"
+        "0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
      values.implementation:
-        "0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"
+        "0x02Bc987f54B54bf18Ca6E20a13e57508ec561072"
    }
```

## Source code changes

```diff
.../{.flat@20612504 => .flat}/ERC1155Predicate/ERC1155Predicate.sol  | 4 ++++
 .../{.flat@20612504 => .flat}/ERC20Predicate/ERC20Predicate.sol      | 4 ++++
 .../{.flat@20612504 => .flat}/ERC721Predicate/ERC721Predicate.sol    | 4 ++++
 .../{.flat@20612504 => .flat}/EtherPredicate/EtherPredicate.sol      | 5 +++++
 .../MintableERC1155Predicate/MintableERC1155Predicate.sol            | 4 ++++
 .../MintableERC20Predicate/MintableERC20Predicate.sol                | 4 ++++
 .../MintableERC721Predicate/MintableERC721Predicate.sol              | 4 ++++
 .../{.flat@20612504 => .flat}/RootChainManager/RootChainManager.sol  | 1 +
 8 files changed, 30 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20612504 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xFa7D2a996aC6350f4b56C043112Da0366a59b74c","via":[]}]
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","0x2d641867411650cd05dB93B59964536b1ED5b1B7","0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","0x9923263fA127b3d1484cFD649df8f1831c2A74e4","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xDB2382413bCb9c2F1B6b62B52238558266361D68","0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","via":[]},{"permission":"upgrade","target":"0x2d641867411650cd05dB93B59964536b1ED5b1B7","via":[]},{"permission":"upgrade","target":"0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","via":[]},{"permission":"upgrade","target":"0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","via":[]},{"permission":"upgrade","target":"0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","via":[]},{"permission":"upgrade","target":"0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","via":[]},{"permission":"upgrade","target":"0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","via":[]},{"permission":"upgrade","target":"0x9923263fA127b3d1484cFD649df8f1831c2A74e4","via":[]},{"permission":"upgrade","target":"0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","via":[]},{"permission":"upgrade","target":"0xDB2382413bCb9c2F1B6b62B52238558266361D68","via":[]},{"permission":"upgrade","target":"0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","via":[]}]
    }
```

Generated with discovered.json: 0x56953e56a39e1e3fb701ecb601d4eda075c91bb0

# Diff at Mon, 26 Aug 2024 11:36:43 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@c6cddecec9c1434aa3f47c8b7a73acab7954bc66 block: 20532676
- current block number: 20612504

## Description

- Timlock has been removed - now Polygon MultiSig is a direct owner
- ERC20PredicateBurnOnly and ERC1155Predicate contracts have been replaced
  by new implementation. We don't track these as escrows (they are burn-only)
  so ignored
- WithdrawManager is only used by the Plasma bridge, so its implementation
  upgrade is ignored here

## Watched changes

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"
+        "0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"
      values.implementation:
-        "0x62D7e87677ac7e3bd02c198e3FABeFFdBc5eB2A3"
+        "0xb86357daD9c3567dD70862a5b49fFFaFb0F094Ac"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
-   Status: DELETED
    contract ERC20PredicateBurnOnly (0x158d5fa3Ef8e4dDA8a5367deCF76b94E7efFCe95)
    +++ description: None
```

```diff
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922) {
    +++ description: None
      values.$implementation:
-        "0x4ef5123a30e4CFeC02B3E2F5Ce97F1328B29f7de"
+        "0xA376680d32Cece9756D9f1087318400DA2fd83dF"
      values.implementation:
-        "0x4ef5123a30e4CFeC02B3E2F5Ce97F1328B29f7de"
+        "0xA376680d32Cece9756D9f1087318400DA2fd83dF"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0xDb161A896Be50a020B636D6B60DA7c59817412a5"
+        "0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"
      values.implementation:
-        "0xDb161A896Be50a020B636D6B60DA7c59817412a5"
+        "0x985Dbac75cf625dD6baB03Da784CF0D51B4bEcef"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71) {
    +++ description: None
      values.erc20Predicate:
-        "0x158d5fa3Ef8e4dDA8a5367deCF76b94E7efFCe95"
+        "0x626fb210bf50e201ED62cA2705c16DE2a53DC966"
      values.erc721Predicate:
-        "0x54150f44c785D412Ec262fe895Cc3B689c72F49B"
+        "0x36C2503d53C6948331144b85D1e74a3B96731d1b"
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"
+        "0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"
      values.implementation:
-        "0x608669d4914Eec1E20408Bc4c9eFFf27BB8cBdE5"
+        "0xb774EBbeF817390483FEA5bEd0F0cB0EDEBE4065"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
-   Status: DELETED
    contract ERC721PredicateBurnOnly (0x54150f44c785D412Ec262fe895Cc3B689c72F49B)
    +++ description: None
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48) {
    +++ description: None
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0x54006763154c764da4AF42a8c3cfc25Ea29765D5"
+        "0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"
      values.implementation:
-        "0x54006763154c764da4AF42a8c3cfc25Ea29765D5"
+        "0x3129B90fB7bF58A0B36226f2e6547B89C0BbdE42"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: None
      values.owner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0x7FBd00c577cAA70318BCF1c6c11e23732823b387"
+        "0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"
      values.implementation:
-        "0x7FBd00c577cAA70318BCF1c6c11e23732823b387"
+        "0x34AF15A166def1d89D38a70120Ea33CD8cc10C45"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.TRANSFER_WITH_METADATA_EVENT_SIG:
+        "0xf94915c6d1fd521cee85359239227480c7e8776d7caf1fc3bacad5c269b66a14"
      values.WITHDRAW_BATCH_EVENT_SIG:
+        "0xf871896b17e9cb7a64941c62c188a4f5c621b86800e3d15452ece01ce56073df"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"
+        "0xab00328234bC22430c78847094A68a6836574fFB"
      values.implementation:
-        "0x0f92D459B20D21F6bf9E02056EA9165d3f78bA62"
+        "0xab00328234bC22430c78847094A68a6836574fFB"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0x37D26DC2890b35924b40574BAc10552794771997"
+        "0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"
      values.implementation:
-        "0x37D26DC2890b35924b40574BAc10552794771997"
+        "0x1633012a2cB27eFBC2944f2E43b9197Bc3964359"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
-   Status: DELETED
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf)
    +++ description: None
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      values.$admin:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.$implementation:
-        "0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"
+        "0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"
      values.implementation:
-        "0xd515C8fF03eC79e7d5B3410c036f738e7f396C90"
+        "0x9F5B43C0d6d57a76E5B24CE05E11b70C3C7eA8Ec"
      values.proxyOwner:
-        "0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      assignedPermissions:
+        {"upgrade":["0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","0x2d641867411650cd05dB93B59964536b1ED5b1B7","0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","0x9923263fA127b3d1484cFD649df8f1831c2A74e4","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xDB2382413bCb9c2F1B6b62B52238558266361D68","0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"]}
    }
```

```diff
+   Status: CREATED
    contract ERC721PredicateBurnOnly (0x36C2503d53C6948331144b85D1e74a3B96731d1b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20PredicateBurnOnly (0x626fb210bf50e201ED62cA2705c16DE2a53DC966)
    +++ description: None
```

## Source code changes

```diff
.../ERC1155Predicate/ERC1155Predicate.sol          | 338 +++++++----
 .../ERC20Predicate/ERC20Predicate.sol              | 331 ++++++----
 .../ERC20PredicateBurnOnly.sol                     | 248 ++++----
 .../ERC721Predicate/ERC721Predicate.sol            |  23 +-
 .../ERC721PredicateBurnOnly.sol                    | 248 ++++----
 .../EtherPredicate/EtherPredicate.sol              |  17 +-
 .../MintableERC1155Predicate.sol                   |  39 +-
 .../MintableERC20Predicate.sol                     |  25 +-
 .../MintableERC721Predicate.sol                    | 142 ++++-
 .../RootChainManager/RootChainManager.sol          |  51 +-
 .../.flat@20532676/Timelock.sol => /dev/null       | 675 ---------------------
 .../WithdrawManager/WithdrawManager.sol            | 250 ++++----
 12 files changed, 1112 insertions(+), 1275 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20532676 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","via":[]},{"permission":"upgrade","target":"0x2d641867411650cd05dB93B59964536b1ED5b1B7","via":[]},{"permission":"upgrade","target":"0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","via":[]},{"permission":"upgrade","target":"0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","via":[]},{"permission":"upgrade","target":"0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","via":[]},{"permission":"upgrade","target":"0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","via":[]},{"permission":"upgrade","target":"0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","via":[]},{"permission":"upgrade","target":"0x9923263fA127b3d1484cFD649df8f1831c2A74e4","via":[]},{"permission":"upgrade","target":"0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","via":[]},{"permission":"upgrade","target":"0xDB2382413bCb9c2F1B6b62B52238558266361D68","via":[]},{"permission":"upgrade","target":"0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","via":[]}]
      assignedPermissions:
+        {"upgrade":["0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","0x2d641867411650cd05dB93B59964536b1ED5b1B7","0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","0x9923263fA127b3d1484cFD649df8f1831c2A74e4","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xDB2382413bCb9c2F1B6b62B52238558266361D68","0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"]}
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

Generated with discovered.json: 0x01458911ac13541e146efb27aa563c6ac7b285d0

# Diff at Wed, 21 Aug 2024 10:05:04 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20532676
- current block number: 20532676

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20532676 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC1155Predicate (0x2d641867411650cd05dB93B59964536b1ED5b1B7) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract ERC20Predicate (0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract RootChainManager (0xA0c68C638235ee32657e8f720a23ceC1bFc77C77) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","0x2d641867411650cd05dB93B59964536b1ED5b1B7","0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","0x9923263fA127b3d1484cFD649df8f1831c2A74e4","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xDB2382413bCb9c2F1B6b62B52238558266361D68","0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","via":[]},{"permission":"upgrade","target":"0x2d641867411650cd05dB93B59964536b1ED5b1B7","via":[]},{"permission":"upgrade","target":"0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","via":[]},{"permission":"upgrade","target":"0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","via":[]},{"permission":"upgrade","target":"0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","via":[]},{"permission":"upgrade","target":"0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","via":[]},{"permission":"upgrade","target":"0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","via":[]},{"permission":"upgrade","target":"0x9923263fA127b3d1484cFD649df8f1831c2A74e4","via":[]},{"permission":"upgrade","target":"0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","via":[]},{"permission":"upgrade","target":"0xDB2382413bCb9c2F1B6b62B52238558266361D68","via":[]},{"permission":"upgrade","target":"0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","via":[]}]
    }
```

```diff
    contract ChainExitERC1155Predicate (0xDB2382413bCb9c2F1B6b62B52238558266361D68) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

```diff
    contract ERC721Predicate (0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf","via":[]}]
    }
```

Generated with discovered.json: 0x364bd3d2dcb91f84b0d8b117701e0b905c60133f

# Diff at Fri, 09 Aug 2024 12:01:26 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20476663
- current block number: 20476663

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20476663 (main branch discovery), not current.

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      assignedPermissions.upgrade.10:
-        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
+        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      assignedPermissions.upgrade.9:
-        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
+        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
      assignedPermissions.upgrade.8:
-        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
+        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      assignedPermissions.upgrade.7:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      assignedPermissions.upgrade.6:
-        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
+        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      assignedPermissions.upgrade.5:
-        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
+        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      assignedPermissions.upgrade.4:
-        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
+        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      assignedPermissions.upgrade.3:
-        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
+        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
      assignedPermissions.upgrade.2:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf"
      assignedPermissions.upgrade.1:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "0x2d641867411650cd05dB93B59964536b1ED5b1B7"
      assignedPermissions.upgrade.0:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f"
    }
```

Generated with discovered.json: 0xaacfa15e83d69426247c4a4ffb59e3c243023805

# Diff at Fri, 09 Aug 2024 10:11:28 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20476663
- current block number: 20476663

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20476663 (main branch discovery), not current.

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","0x2d641867411650cd05dB93B59964536b1ED5b1B7","0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b","0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","0x9923263fA127b3d1484cFD649df8f1831c2A74e4","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0xDB2382413bCb9c2F1B6b62B52238558266361D68","0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"]
      assignedPermissions.upgrade:
+        ["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77","0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30","0x9923263fA127b3d1484cFD649df8f1831c2A74e4","0x2d641867411650cd05dB93B59964536b1ED5b1B7","0xDB2382413bCb9c2F1B6b62B52238558266361D68","0x40ec5B33f54e0E8A33A975908C5BA1c14e5BbbDf","0x0B9020d4E32990D67559b1317c7BF0C15D6EB88f","0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD","0x932532aA4c0174b8453839A6E44eE09Cc615F2b7","0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908","0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"]
    }
```

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      values.$multisigThreshold:
-        "5 of 9 (56%)"
      values.getOwners:
-        ["0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc","0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529","0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03","0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a","0x39415255619783A2E71fcF7d8f708A951d92e1b6","0xb771380f912E4b5F6beDdf81314C383c13F16ab5","0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25","0x80D63799b1e08a80f73FB7a83264b5c31600bF3a","0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"]
      values.getThreshold:
-        5
      values.$members:
+        ["0xA7499Aa6464c078EeB940da2fc95C6aCd010c3Cc","0x1aE033D45ce93bbB0dDBF71a0Da9de01FeFD8529","0x0D2600C228D9Bcc9757B64bBb232F86A912B7b03","0xD0FD9303fe99EdFAF5eD4A2c1657a347d8053C9a","0x39415255619783A2E71fcF7d8f708A951d92e1b6","0xb771380f912E4b5F6beDdf81314C383c13F16ab5","0x803B74766D8f79195D4DaeCF6f2aac31Dba78F25","0x80D63799b1e08a80f73FB7a83264b5c31600bF3a","0x8Eab5aEfe2755E1bAD2052944Ea096AEbdA1d602"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 9 (56%)"
    }
```

Generated with discovered.json: 0xfe133444b6608c15f9e11dfb4d0676627004fd3b

# Diff at Wed, 07 Aug 2024 12:22:45 GMT:

- chain: ethereum
- author: Bartek Kiepuszewski (<bkiepuszewski@gmail.com>)
- comparing to: main@048ee50ddf07f7a442b6e0eff57ad2af666cf872 block: 20175273
- current block number: 20476663

## Description

Provide description of changes. This section will be preserved.

## Watched changes

```diff
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F) {
    +++ description: None
      values.totalSupply:
-        126
+        127
    }
```

```diff
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908) {
    +++ description: None
      values.NFTCounter:
-        174
+        175
      values.totalHeimdallFee:
-        "10101939209428901681108"
+        "10132939209428901681108"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      values.accessControl.DEFAULT_ADMIN_ROLE.members.1:
-        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
      values.accessControl.MANAGER_ROLE.members.1:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0x63ec5767F54F6943750A70eB6117EA2D9Ca77313"
+        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
    }
```

```diff
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B) {
    +++ description: None
      values.owner:
-        "0xA2D9846c352cA61dCb20D6AaD40Cec1d1b228a78"
+        "0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20175273 (main branch discovery), not current.

```diff
    contract ERC20EscrowPredicate (0x21ada4D8A799c4b0ADF100eB597a6f1321bCD3E4) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":[]}}
    }
```

```diff
    contract PolygonERC20MintBurnPredicate (0x436f5Ba0DCf22f991475fC7A6DE75DAAE2f40cB5) {
    +++ description: None
      name:
-        "ERC20MintBurnPredicate"
+        "PolygonERC20MintBurnPredicate"
    }
```

```diff
    contract EtherPredicate (0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
    }
```

```diff
    contract RootChain (0x86E4Dc95c7FBdBf52e33D563BbDB00823894C287) {
    +++ description: None
      values.constructorArgs:
+        {"_proxyTo":"0x5A09cD4601b66bc107D377AB81E0dbb5dFABaA84","_registry":"0x33a02E6cC863D393d6Bf231B697b82F6e499cA71","_heimdallId":"heimdall-137"}
    }
```

```diff
    contract MintableERC721Predicate (0x932532aA4c0174b8453839A6E44eE09Cc615F2b7) {
    +++ description: None
      name:
-        "UnstoppableDomainsPredicate"
+        "MintableERC721Predicate"
    }
```

```diff
    contract MintableERC20Predicate (0x9923263fA127b3d1484cFD649df8f1831c2A74e4) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x63ec5767F54F6943750A70eB6117EA2D9Ca77313","0xFa7D2a996aC6350f4b56C043112Da0366a59b74c"]},"MANAGER_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0x63ec5767F54F6943750A70eB6117EA2D9Ca77313","0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"]}}
    }
```

```diff
    contract Timelock (0xCaf0aa768A3AE1297DF20072419Db8Bb8b5C8cEf) {
    +++ description: None
      assignedPermissions.admin.10:
+        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
      assignedPermissions.admin.9:
+        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
      assignedPermissions.admin.8:
-        "0xE6F45376f64e1F568BD1404C155e5fFD2F80F7AD"
+        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
      assignedPermissions.admin.7:
-        "0xDB2382413bCb9c2F1B6b62B52238558266361D68"
+        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
      assignedPermissions.admin.6:
-        "0xA0c68C638235ee32657e8f720a23ceC1bFc77C77"
+        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
      assignedPermissions.admin.5:
-        "0x9923263fA127b3d1484cFD649df8f1831c2A74e4"
+        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
      assignedPermissions.admin.4:
-        "0x932532aA4c0174b8453839A6E44eE09Cc615F2b7"
+        "0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b"
      assignedPermissions.admin.3:
-        "0x8484Ef722627bf18ca5Ae6BcF031c23E6e922B30"
+        "0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908"
    }
```

```diff
+   Status: CREATED
    contract SlashingManager (0x01F645DcD6C796F6BC6C982159B32fAaaebdC96A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20PredicateBurnOnly (0x158d5fa3Ef8e4dDA8a5367deCF76b94E7efFCe95)
    +++ description: None
```

```diff
+   Status: CREATED
    contract WithdrawManager (0x2A88696e0fFA76bAA1338F2C74497cC013495922)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Registry (0x33a02E6cC863D393d6Bf231B697b82F6e499cA71)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingNFT (0x47Cbe25BbDB40a774cC37E1dA92d10C2C7Ec897F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC721PredicateBurnOnly (0x54150f44c785D412Ec262fe895Cc3B689c72F49B)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManager (0x5e3Ef299fDDf15eAa0432E6e66473ace8c13D908)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EventsHub (0x6dF5CB08d3f0193C768C8A01f42ac4424DC5086b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (0x6e7a5820baD6cebA8Ef5ea69c0C92EbbDAc9CE48)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MaticToken (0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MaticWETH (0xa45b966996374E9e65ab991C6FE4Bfce3a56DDe8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingInfo (0xa59C847Bd5aC0172Ff4FE912C5d29E5A71A7512B)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorShareFactory (0xc4FA447A0e77Eff9717b09C057B40570813bb642)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0xD9c7C4ED4B66858301D0cb28Cc88bf655Fe34861)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ExitNFT (0xDF74156420Bd57ab387B195ed81EcA36F9fABAca)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManagerExtension (0xef49Ea6996073752b6840CDA34773FFA78F78166)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorShareImpl (0xf98864DA30a5bd657B13e70A57f5718aBf7BAB31)
    +++ description: None
```

Generated with discovered.json: 0x84a918c8ec832eda854b0e2559e0f0fc7b33ca2f

# Diff at Wed, 26 Jun 2024 10:30:17 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb9200e010745e10244c0b3851b3acf21fe41f31 block: 19532088
- current block number: 20175273

## Description

The implementation of the GnosisSafe is upgraded to version 1.3.0.

## Watched changes

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      upgradeability.masterCopy:
-        "0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
+        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      implementations.0:
-        "0x34CfAC646f301356fAa8B21e94227e3583Fe3F5F"
+        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.domainSeparator:
-        "0x3bc292918071cc597c13d3994268d3c83097b8388d750481c8cbce67a284ed5c"
+        "0x1fedebc30994a7dba640edeed88b9bdc774c9f02b3797c8a6d3a2f17399477f4"
      values.getModules:
-        []
      values.NAME:
-        "Gnosis Safe"
      values.VERSION:
-        "1.1.1"
+        "1.3.0"
      values.getChainId:
+        1
    }
```

## Source code changes

```diff
.../PolygonMultisig/GnosisSafe.sol                 | 932 ++++++++++-----------
 1 file changed, 463 insertions(+), 469 deletions(-)
```

Generated with discovered.json: 0xc189443ef5863f0d6d62094fa2495d76a066f101

# Diff at Thu, 28 Mar 2024 10:43:30 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@dd32bb06b292cc8459fb09925454ee3a90f5c27e block: 17770180
- current block number: 19532088

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17770180 (main branch discovery), not current.

```diff
    contract PolygonMultisig (0xFa7D2a996aC6350f4b56C043112Da0366a59b74c) {
    +++ description: None
      upgradeability.threshold:
+        "5 of 9 (56%)"
    }
```
