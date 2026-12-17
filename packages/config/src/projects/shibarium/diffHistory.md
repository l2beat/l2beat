Generated with discovered.json: 0x46d1738103d0d04bc7e153857cc3c35dda83ff87

# Diff at Mon, 14 Dec 2026 23:36:45 GMT:

- id: 4b7c684a
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@fb8312e76045c0ba2ae86b5df4bc2093a3d83b89 block: 1782392290
- current timestamp: 1782392290

## Description

Add missing verified upgrade and verifier-update permissions on axelar, polygon-pos, shibarium, and scroll.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782392290 (main branch discovery), not current.

```diff
    EOA (eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) {
    +++ description: None
      receivedPermissions.13:
+        {"permission":"interact","from":"eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB","description":"update any address in the Registry's contract map, add or remove exit predicates, and map tokens (a registered predicate can move tokens out of the DepositManager, and the registered slashing manager can move staked tokens out of the StakeManager).","role":".governance","via":[{"address":"eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"}]}
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      directlyReceivedPermissions.1:
+        {"permission":"interact","from":"eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB","description":"update any address in the Registry's contract map, add or remove exit predicates, and map tokens (a registered predicate can move tokens out of the DepositManager, and the registered slashing manager can move staked tokens out of the StakeManager).","role":".governance"}
    }
```

Generated with discovered.json: 0xdc076f9c86b7185671434f4ce80c443ad2c8f9e1

# Diff at Mon, 14 Dec 2026 17:53:18 GMT:

- id: 5d328012
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1782392290
- current timestamp: 1782392290

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782392290 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576"]
    }
```

```diff
    contract MintableERC721Predicate (eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576"]
    }
```

```diff
    contract RootChainManager (eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) [polygonposbridge/RootChainManager] {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      values.$bytecodeAddresses:
+        ["eth:0x092dceCC2D8d2C840E0e4DEDecC40d8CADCcee8d","eth:0x20766572696679696e67436f6E74726163742C62","eth:0x616374696F6e2875696e74323536206e6F6e6365","eth:0x616374696f6E3A20494E56414C49445F5349474E","eth:0x7420626520616E2061646D696e20746F20726576","eth:0x7472696e672076657273696f6e2c616464726573","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract EventsHub (eth:0x12185669Dac70749f717247971E0B8819b2e472e) [polygonposbridge/EventsHub] {
    +++ description: Emits staking events on behalf of the StakeManager and the validator share contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StakeManagerExtension (eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e) [polygonposbridge/StakeManagerExtension_shibarium] {
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
      values.$bytecodeAddresses:
+        ["eth:0x416C726561647920757365642061646472657373"]
    }
```

```diff
    contract StateSender (eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C) [polygonposbridge/StateSender] {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StakingNFT (eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) [polygonposbridge/StakingNFT] {
    +++ description: NFT that represents each validator slot. The holder controls the validator.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract StakingInfo (eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE) [polygonposbridge/StakingInfo] {
    +++ description: Contains logging and getter functions about staking.
      values.$bytecodeAddresses:
+        ["eth:0x0C2E4Cee640d8cADcceE8d040DAD2E6dac2E8c6d"]
    }
```

```diff
    contract ValidatorRegistry (eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6) [polygonposbridge/ValidatorRegistry] {
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract WithdrawalManager (eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) [shibarium/WithdrawManager] {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager. It has blacklisting support.
      values.$bytecodeAddresses:
+        ["eth:0x092dceCC2D8d2C840E0e4DEDecC40d8CADCcee8d","eth:0x494E56414C49445f524F4f545F544f5f4348494C"]
    }
```

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) [polygonposbridge/StakeManager_shibarium] {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06.
      values.$bytecodeAddresses:
+        ["eth:0x092dceCC2D8d2C840E0e4DEDecC40d8CADCcee8d","eth:0x1d1c985b9CD9995C88199c9bdb4819985a5b1959"]
    }
```

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        ["eth:0x7420626520616E2061646D696e20746F20726576","eth:0x756363656564416363657373436F6e74726F6c3A"]
    }
```

```diff
    contract ExitNFT (eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307) [polygonposbridge/ExitNFT] {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract DepositManager (eth:0x885fcE983b6a01633f764325B8c3c5D31032C995) [polygonposbridge/DepositManager] {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      values.$bytecodeAddresses:
+        ["eth:0x732073686f756c64206368616e67654f6e6C7920"]
    }
```

```diff
    contract SlashingManager (eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) [polygonposbridge/SlashingManager] {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      values.$bytecodeAddresses:
+        ["eth:0x0c8bccCAcc48141bDdd95c881C995C5d5a5c9959"]
    }
```

```diff
    contract ERC721Predicate (eth:0x98C831cFB18852f7deB3E3a970e907475b49730f) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract ERC721Predicate (eth:0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract EtherPredicate (eth:0xc3897302aB4B42931cB4857050Fa60f53B775870) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RootChain (eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      values.$bytecodeAddresses:
+        ["eth:0x125B9D985B1a5908189BDc8818DA185A5B881A59"]
    }
```

```diff
    contract ERC20Predicate (eth:0xdaF14950155DF895E9D0fd2521D05477d26F462c) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract Registry (eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB) [polygonposbridge/Registry] {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0x24170e4031859073ad8e2071c3564678d2fa9a45

# Diff at Mon, 07 Dec 2026 10:12:01 GMT:

- id: 3ffe91a9
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1782392290
- current timestamp: 1782392290

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782392290 (main branch discovery), not current.

```diff
    contract RootChainManager (eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) [polygonposbridge/RootChainManager] {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract StakingNFT (eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) [polygonposbridge/StakingNFT] {
    +++ description: NFT that represents each validator slot. The holder controls the validator.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) [polygonposbridge/StakeManager_shibarium] {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06.
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract SlashingManager (eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) [polygonposbridge/SlashingManager] {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x51411027372923b505e28b7175c04a4d5599557d

# Diff at Fri, 16 Oct 2026 15:41:18 GMT:

- id: 095adf9f
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@fb5631b3f310638441a584e1a8740a9dc717c3ca block: 1782392290
- current timestamp: 1782392290

## Description

Config-only: shared polygonposbridge templates gained descriptions and categories. The proxy owner of RootChain, DepositManager and Governance now gets the upgrade permission it holds. RLPReader is no longer discovered: it was reached through `childChainManagerAddress`, an address on the child chain.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1782392290 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract MintableERC721Predicate (eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract EventsHub (eth:0x12185669Dac70749f717247971E0B8819b2e472e) [polygonposbridge/EventsHub] {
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
    contract StakingNFT (eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) [polygonposbridge/StakingNFT] {
    +++ description: NFT that represents each validator slot. The holder controls the validator.
      description:
+        "NFT that represents each validator slot. The holder controls the validator."
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract StakingInfo (eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE) [polygonposbridge/StakingInfo] {
    +++ description: Contains logging and getter functions about staking.
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ExitNFT (eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307) [polygonposbridge/ExitNFT] {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      category:
+        {"name":"Non-Critical","priority":0}
    }
```

```diff
    contract DepositManager (eth:0x885fcE983b6a01633f764325B8c3c5D31032C995) [polygonposbridge/DepositManager] {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ERC721Predicate (eth:0x98C831cFB18852f7deB3E3a970e907475b49730f) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    EOA (eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) {
    +++ description: None
      receivedPermissions.19:
+        {"permission":"upgrade","from":"eth:0x885fcE983b6a01633f764325B8c3c5D31032C995","role":".owner"}
      receivedPermissions.22:
+        {"permission":"upgrade","from":"eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06","role":".owner"}
      receivedPermissions.23:
+        {"permission":"upgrade","from":"eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9","role":".owner"}
    }
```

```diff
-   Status: DELETED
    contract RLPReader (eth:0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4) [polygonposbridge/RLPReader]
    +++ description: None
```

```diff
    contract EtherPredicate (eth:0xc3897302aB4B42931cB4857050Fa60f53B775870) [polygonposbridge/predicate] {
    +++ description: Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits.
      description:
+        "Escrow (predicate) for one token type. The RootChainManager locks deposits here and releases them on proven exits."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract RootChain (eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      fieldMeta.owner:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Registry (eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB) [polygonposbridge/Registry] {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0xbc6e30cbee8272f199bd5f9e3e89fe235783eeaa

# Diff at Thu, 25 Jun 2026 12:59:23 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8df370c30d58cf2a24a9fe5df1aafba41971f447 block: 1772615972
- current timestamp: 1782392290

## Description

Config: Add details.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772615972 (main branch discovery), not current.

```diff
    contract RootChain (eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      fieldMeta:
+        {"heimdallId":{"description":"Fork identifier for the heimdall state bridge to bor (polygon execution). Changes with hard forks."}}
    }
```

Generated with discovered.json: 0x0e8a325a209cfe0b435858a7d178bf154b217fa0

# Diff at Fri, 12 Jun 2026 10:19:03 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1772615972
- current timestamp: 1772615972

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772615972 (main branch discovery), not current.

```diff
    EOA  (eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
-        true
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x238cc378a7ba937c4a5bd491a522792e10b4ae90

# Diff at Thu, 28 May 2026 13:09:28 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@66dc249f7108a6fbf8b6581aed0b7625deeebb2a block: 1772615972
- current timestamp: 1772615972

## Description

config: format values.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772615972 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract Merkle (eth:0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2) [polygonposbridge/Merkle]
    +++ description: None
```

Generated with discovered.json: 0xc18f7111a304365459da93ad0980b4b04302abb3

# Diff at Fri, 08 May 2026 07:52:20 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1772615972
- current timestamp: 1772615972

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772615972 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0xd4be21971e93432f8a4269386f5c2dfa288dff859600b0a3c8d8f17fdfd895e6"
+        "0x84df19fc70189e52a6b9abb51deea95810e9d50db67af9db1820e2ec214a5ee7"
    }
```

```diff
    contract MintableERC721Predicate (eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0x6e1b7753cf25b1dc926ed1048285f85b9cc596dbcebdadc1fdabd6830ac08f1e"
+        "0x4de77467566a14c793a7bca0af81e918e20243968002febe717ff1f21830a907"
    }
```

```diff
    contract RootChainManager (eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) [polygonposbridge/RootChainManager] {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      sourceHashes.1:
-        "0x8e1112329013d39a3a696d494a2238f100b58f447fef589f88c6ad0cf0f90fee"
+        "0xcd889fd14e5179e2b6d3dabcbe104f028f164f0788a2ba61714fe397ee08c4c3"
    }
```

```diff
    contract StakeManagerExtension (eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e) [polygonposbridge/StakeManagerExtension_shibarium] {
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
      sourceHashes.0:
-        "0x6c5643dd27ff09baeb85b5fb025f64da4c191a2c42e30f5b72c33b0b8d74dbf4"
+        "0x9bdaeb8e515c332cee3b8e70fe11a27c691138bb07c09f194265c4c7e7523292"
    }
```

```diff
    contract StateSender (eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C) [polygonposbridge/StateSender] {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      sourceHashes.0:
-        "0x2f6878db7119cba5b64851fc04d0bd822ce210db74bf11ca1255f000eb88065f"
+        "0x8122ee5d6f35571649314df7645c999b72a6e3e9cd4c3d1c5959b8dc6b4e625e"
    }
```

```diff
    contract StakingNFT (eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) [polygonposbridge/StakingNFT] {
    +++ description: None
      sourceHashes.0:
-        "0x3d5900e83820883d56342fee2c6ac21046702b686ae86d2ce5d2ac1beafe8b9e"
+        "0x2f8aae1745ceefd7a79c9084c0f5e89a6b621a77d901454f54a62f56fdc147c6"
    }
```

```diff
    contract StakingInfo (eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE) [polygonposbridge/StakingInfo] {
    +++ description: Contains logging and getter functions about staking.
      sourceHashes.0:
-        "0x6f083446e02260d9c548d8b66bfe0bf437ae747e1e7163a71a5f1a6c4cabcd54"
+        "0xea1573aa122981cf085a3aaaabcb1f9813d1d6ba6001cb885c34eb170e66b6d4"
    }
```

```diff
    contract WithdrawalManager (eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) [shibarium/WithdrawManager] {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager. It has blacklisting support.
      sourceHashes.0:
-        "0x7ff7f5fd1ef5fec15bf32c69a0cdd350dc14edf95e739c32035dddde5009e3c0"
+        "0x7d9cc2eae010b1f498918d01b2eb8b9e4fcc606442dd88a19c886eb87305bc33"
      sourceHashes.1:
-        "0xcdde166e8888dfe4fae172f6008fe3fbc0bcb1db2e5be1ca6519f3eff028ba7b"
+        "0x883c701a7230f42f3ad022a67f3b51bd010115e6457062c888ae73a372697cb6"
    }
```

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) [polygonposbridge/StakeManager_shibarium] {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06.
      sourceHashes.1:
-        "0xe2522e34d47444e7e217e066534ccc56536e24f4f582f8585897230965360291"
+        "0x8d135820d68f1d401fbda02ade8912687d304e46108e8045eb923c5e3a208a49"
    }
```

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0x093a1d884a048e1f39d3bb4ebd1bab3f52d07ed9cfd823099f6ddb87098f2de2"
+        "0x1aeec81d1a7fc1dd5a972199d7c93530a87696b5811daaf2412e90d588798951"
    }
```

```diff
    contract ExitNFT (eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307) [polygonposbridge/ExitNFT] {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      sourceHashes.0:
-        "0x8ab86a61175e5d05a7397611f3be4b4979a70b9c498bf772de63c31455e9393d"
+        "0x79ca55a0bab6b9581de67f17b6e3027ed214d46de02ad0ed742bbb843be00cfc"
    }
```

```diff
    contract DepositManager (eth:0x885fcE983b6a01633f764325B8c3c5D31032C995) [polygonposbridge/DepositManager] {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      sourceHashes.0:
-        "0x5a03169cc01515b7d5ddd8f76da3641dcf8ffd451fc1d8edede0459191021835"
+        "0x19534e37270df38e4dd1fc53dbecd7cb23bee20aaea9f3b5182e828143c16e48"
      sourceHashes.1:
-        "0x6abce1ddeb9ae9c18a0e3da61c77df366e4fc7b1837de5dbc51cdbd50fb6004c"
+        "0x1665f22aa8d67d519ab1fd8019a1d2e32034555c0c5debd24c850f166616a992"
    }
```

```diff
    contract SlashingManager (eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) [polygonposbridge/SlashingManager] {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      sourceHashes.0:
-        "0x64d3fd0840fb5d9eedf5977cce8c443d31adfc2323458db3d2d9461d889ea994"
+        "0xb1f4fd0152227e756814840696dd4c53ec9ebb14dd1fd31b7185376ceaa2aa7c"
    }
```

```diff
    contract ERC721Predicate (eth:0x98C831cFB18852f7deB3E3a970e907475b49730f) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0x4731842b5a3a9367e3a748bcccb6280c89c1e5428139b7cca48ed566ed74709a"
+        "0x5be5014eac44b4ee39f1fc952058fa3eda671630dca68f9f60e762ba457052f7"
    }
```

```diff
    contract ERC721Predicate (eth:0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xd28d2832fa5e35e810073b99fcec18faf119bfc95223abc05bfb353a1f90dfd3"
+        "0xa4f6708edf44f0bd8496c3844b3cfc77d2c6860509ea95e13456e55936ca5aae"
    }
```

```diff
    contract EtherPredicate (eth:0xc3897302aB4B42931cB4857050Fa60f53B775870) [polygonposbridge/predicate] {
    +++ description: None
      sourceHashes.1:
-        "0xa949b42c0c7697496d06fe3d513ba1663e62f99796bacd265ab50e6453e4dcbb"
+        "0xb1fe0a5b7da9e556c98bcc8646ae2e8430131c3fdc5a5322b2a775ffcc034ea9"
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) [polygonposbridge/Governance] {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      sourceHashes.1:
-        "0x5a4efa55552545ebc05194d3649859f5731b5beb3358f26dadb38330cec78719"
+        "0xc574edf94d4eba85f85272edeca4466cf7e76f8b74a96462bcc5f165d91fa30a"
    }
```

```diff
    contract RootChain (eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) [polygonposbridge/RootChain] {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      sourceHashes.0:
-        "0x561d13767c8364feca3a6af598f52c824a2ce67ac37855df5d2f678e5fa13410"
+        "0x107a4a302c3d873b2be09f4f39cf685d001c79e4afb787ef542b1747c78cf686"
      sourceHashes.1:
-        "0x53df93798909c51b914d7f286a3fb02bd08bbc999d189bb089c2a7bb6f273426"
+        "0x1d7673ce565b6c666b6c06891c8e2b8febcdee3a3bf0da6312de698e5af809ad"
    }
```

```diff
    contract ERC20Predicate (eth:0xdaF14950155DF895E9D0fd2521D05477d26F462c) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xbcd7eec85265625afbc2eb9dda85d5f9134b5a206a965d8f040be01a92d12299"
+        "0x0add99f8a97a4574486143c004fb187c7914819c2ab0d242704a6009e292294a"
    }
```

Generated with discovered.json: 0x3e7e8bf6a5d141cb7df1028b6bf5b6b03f549f2d

# Diff at Tue, 05 May 2026 10:23:06 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1772615972
- current timestamp: 1772615972

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772615972 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract MintableERC721Predicate (eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract RootChainManager (eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract EventsHub (eth:0x12185669Dac70749f717247971E0B8819b2e472e) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract StakeManagerExtension (eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e) {
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract Merkle (eth:0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract StateSender (eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract StakingNFT (eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract StakingInfo (eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE) {
    +++ description: Contains logging and getter functions about staking.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract ValidatorRegistry (eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6) {
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract WithdrawalManager (eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager. It has blacklisting support.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract ExitNFT (eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307) {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract DepositManager (eth:0x885fcE983b6a01633f764325B8c3c5D31032C995) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract SlashingManager (eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract ERC721Predicate (eth:0x98C831cFB18852f7deB3E3a970e907475b49730f) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract ERC721Predicate (eth:0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract RLPReader (eth:0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract EtherPredicate (eth:0xc3897302aB4B42931cB4857050Fa60f53B775870) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract RootChain (eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract ERC20Predicate (eth:0xdaF14950155DF895E9D0fd2521D05477d26F462c) {
    +++ description: None
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract Registry (eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB) {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      deployerAddress:
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

Generated with discovered.json: 0x0918dd0d67c16cef451b0ff0e258a0955e12281c

# Diff at Wed, 04 Mar 2026 09:20:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6a30ad0d296eab5cfae7df5ce6dbeea89f168dc4 block: 1772461789
- current timestamp: 1772615972

## Description

minus one vali.

## Watched changes

```diff
    contract StakingNFT (eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) {
    +++ description: None
      values.totalSupply:
-        12
+        11
    }
```

Generated with discovered.json: 0x7e7fd3b54b1fb93b37bce40ac7a5c2e7e8d7d0cd

# Diff at Mon, 02 Mar 2026 14:31:35 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5ab64a0fd4565502c09ba45d0cdeaafd479dc9b8 block: 1769674846
- current timestamp: 1772461789

## Description

vali added.

## Watched changes

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06.
      values.currentValidatorSetSize:
-        12
+        11
    }
```

Generated with discovered.json: 0x6c2253374ff25d8456927b5135e21ba2ddacef56

# Diff at Thu, 29 Jan 2026 08:21:57 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c9622efccc03e90f3e3da4283b4873ee6b8197d6 block: 1760536727
- current timestamp: 1769674846

## Description

Add comment about plasma bridge.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1760536727 (main branch discovery), not current.

```diff
    contract Registry (eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB) {
    +++ description: Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'.
      description:
-        "Maintains the addresses of the contracts used in the system."
+        "Maintains the addresses of the contracts used in the system, part of the old 'plasma bridge'."
    }
```

Generated with discovered.json: 0xaa1bae773635ee31aeefbee378b1b4e993a5ff7a

# Diff at Wed, 15 Oct 2025 14:11:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3b2c8898ebe0c61228f50617e2de65973094dd39 block: 1759763659
- current timestamp: 1760536727

## Description

WithdrawalManager upgrade with support for blacklisting.

## Watched changes

```diff
    contract WithdrawalManager (eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager. It has blacklisting support.
      template:
-        "polygonposbridge/WithdrawManager"
+        "shibarium/WithdrawManager"
      sourceHashes.1:
-        "0xda0990aeeb22bcf3c867d4f398d00bd7d2f15aef3add8c60800711185b34a09c"
+        "0xcdde166e8888dfe4fae172f6008fe3fbc0bcb1db2e5be1ca6519f3eff028ba7b"
      description:
-        "Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager."
+        "Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager. It has blacklisting support."
      values.$implementation:
-        "eth:0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3"
+        "eth:0xD12B1d5f28736cE0Bfd9330F5595d3fFE6e01A97"
      values.HALF_EXIT_PERIOD:
-        864000
+        302400
      values.implementation:
-        "eth:0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3"
+        "eth:0xD12B1d5f28736cE0Bfd9330F5595d3fFE6e01A97"
      implementationNames.eth:0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3:
-        "WithdrawManager"
      implementationNames.eth:0xD12B1d5f28736cE0Bfd9330F5595d3fFE6e01A97:
+        "WithdrawManager"
    }
```

```diff
    EOA  (eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"interact","from":"eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0","description":"manage critical config values like the exit period and the blacklist.","role":".owner"}
    }
```

## Source code changes

```diff
.../WithdrawalManager/WithdrawManager.sol          | 67 +++++++++++++++++++---
 1 file changed, 59 insertions(+), 8 deletions(-)
```

Generated with discovered.json: 0x6f9ba0ab84c084ca12fcde474716e18e54bfddc5

# Diff at Mon, 06 Oct 2025 15:21:58 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e58bd9f0913161b35e2a2c65f233464591d4f28b block: 1758802197
- current timestamp: 1759763659

## Description

AccountStateRoot change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1758802197 (main branch discovery), not current.

```diff
    contract StakingInfo (eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE) {
    +++ description: Contains logging and getter functions about staking.
      fieldMeta:
+        {"getAccountStateRoot":{"description":"Merkle root of a tree of validator balances."}}
    }
```

Generated with discovered.json: 0xa1d125af6e4cf4ade4902c1381c65681e339fa12

# Diff at Thu, 25 Sep 2025 12:24:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0baa1255a33ce1a02b431265f21e07fd28f2de49 block: 1757911207
- current timestamp: 1758802197

## Description

stakeManager upgrade. here is the diff to the non-reverting stakeManager before the hack: https://disco.l2beat.com/diff/eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6/eth:0x269C0ebb7a39995dB531Ccd61D015e431530b87A

the main addition is the blacklist. the reverts from the interim implementation have been removed.

## Watched changes

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06.
      template:
-        "polygonposbridge/StakeManager_shibarium_revert"
+        "polygonposbridge/StakeManager_shibarium"
      sourceHashes.1:
-        "0x9394ab61559718a01471ac508777c2be71a11c31bd14a7c7b5dc14ee61efbd3b"
+        "0xe2522e34d47444e7e217e066534ccc56536e24f4f582f8585897230965360291"
      description:
-        "Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. This version of the contract has most critical validator management functions blocked (`transferFunds`, `unstakeClaim`, `withdrawDelegatorsReward`, `_transferToken`, `_transferTokenFrom`) and 'rescue' functions added after the shibarium hack."
+        "Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. After the shibarium hack, this contract also includes a validator blacklist managed by eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06."
      values.$implementation:
-        "eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207"
+        "eth:0x269C0ebb7a39995dB531Ccd61D015e431530b87A"
      values.$pastUpgrades.5:
+        ["2025-09-24T19:46:35.000Z","0xa214ba95a5640e38fdbae0e1e9fb12b38fea89906efa333f37ae2f65d56bfd7c",["eth:0x269C0ebb7a39995dB531Ccd61D015e431530b87A"]]
      values.$upgradeCount:
-        5
+        6
      values.auctionPeriod:
-        0
+        7
      values.dynasty:
-        1
+        30
      values.implementation:
-        "eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207"
+        "eth:0x269C0ebb7a39995dB531Ccd61D015e431530b87A"
      values.replacementCoolDown:
-        13608
+        29342
      values.rescuer:
-        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.WITHDRAWAL_DELAY:
-        1
+        30
      values.withdrawalDelay:
-        1
+        30
      implementationNames.eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207:
-        "StakeManager"
      implementationNames.eth:0x269C0ebb7a39995dB531Ccd61D015e431530b87A:
+        "StakeManager"
    }
```

```diff
    EOA  (eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) {
    +++ description: None
      receivedPermissions.4.via:
+        [{"address":"eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"}]
      receivedPermissions.4.role:
-        ".rescuer"
+        ".governance"
      receivedPermissions.4.description:
-        "can move any ERC20 tokens out of the contract."
+        "can manage the validator blacklist and change other critical settings related to staking."
      receivedPermissions.5.description:
-        "can replace all validators."
+        "can replace all validators and change the root chain address."
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      directlyReceivedPermissions:
+        [{"permission":"interact","from":"eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064","description":"can manage the validator blacklist and change other critical settings related to staking.","role":".governance"}]
    }
```

```diff
    contract Registry (eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB) {
    +++ description: Maintains the addresses of the contracts used in the system.
      values.getValidatorShareAddress:
-        "eth:0xe99f1001c8afD34AcF0CEd6aD33137DeE8D81dE6"
+        "eth:0xaB8FB5E1A9777f2A98E86004980A4fCdcd655a04"
    }
```

## Source code changes

```diff
.../StakeManager/StakeManager.sol                  | 612 ++++++---------------
 1 file changed, 179 insertions(+), 433 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1757911207 (main branch discovery), not current.

```diff
    EOA  (eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) {
    +++ description: None
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06","role":".owner"}]
    }
```

Generated with discovered.json: 0x39091287b079e101e36e1e36c984b610497bbeb1

# Diff at Mon, 15 Sep 2025 11:00:30 GMT:

- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@6c1c52a7c5bf7afb46c533c8458204a4d9ae2a5f block: 1757661357
- current timestamp: 1757911207

## Description

Shibarium hack upgrades and changes

malicious root finalized (10/12 validators signed):
- https://x.com/TikkalaResearch/status/1966610862149665126
- https://app.blocksec.com/explorer/tx/eth/0x50228355eaf263320eed31c1d700acd0294b658a04b3d4313c9f8cb739accda9

StakeManager upgrade after [the shibarium hack](https://x.com/buzzdefi0x/status/1966658844517421132).
- transferFunds, unstakeClaim, withdrawDelegatorsReward, _transferToken, _transferTokenFrom: added reverts
- rescueBone() added: allows a hardcoded address to move ERC-20s out of the contract (permission added)
- [diff](https://disco.l2beat.com/diff/eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6/eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207)

Owner/permission changes:
- [unverified manager](https://etherscan.io/address/0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB) removed (was not part of the hack, seems to have been some ccip adapter: https://app.blocksec.com/explorer/tx/eth/0x3a45b367cd3ca13dc77ef8859110a0d84571db8326ac82909d6eac414972acc9)
- one EOA has been replaced by another one (0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96) for most system contracts apart from predicates

Config change:
- WithdrawalManager.HALF_EXIT_PERIOD: 1 -> 864000

still EOA governed of course.

## Watched changes

```diff
    contract ERC1155Predicate (eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8) {
    +++ description: None
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.defaultAdminAC.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.proxyOwner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract MintableERC721Predicate (eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) {
    +++ description: None
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.defaultAdminAC.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.proxyOwner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract RootChainManager (eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.proxyOwner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa","description":"move any tokens to or from the escrow.","role":".managersAC"}
    }
```

```diff
    contract EventsHub (eth:0x12185669Dac70749f717247971E0B8819b2e472e) {
    +++ description: None
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract StakeManagerExtension (eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e) {
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract StateSender (eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract StakingInfo (eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE) {
    +++ description: Contains logging and getter functions about staking.
      values.getAccountStateRoot:
-        "0x76afb575e9c27e66d74045cd8a4c879dc244fb7b9657783249f62e57da12042d"
+        "0x3dc29b6164c27e66d74045cd8a4c879dc244fb7b9657783249f62e57da12042d"
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract ValidatorRegistry (eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6) {
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract WithdrawalManager (eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      values.HALF_EXIT_PERIOD:
-        1
+        864000
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract StakeManager (eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. This version of the contract has most critical validator management functions blocked (`transferFunds`, `unstakeClaim`, `withdrawDelegatorsReward`, `_transferToken`, `_transferTokenFrom`) and 'rescue' functions added after the shibarium hack.
      template:
-        "polygonposbridge/StakeManager_shibarium"
+        "polygonposbridge/StakeManager_shibarium_revert"
      sourceHashes.1:
-        "0x315e4278520bf097047cc2be4371ac60125bba1043fa4e97e7054988fe3ba503"
+        "0x9394ab61559718a01471ac508777c2be71a11c31bd14a7c7b5dc14ee61efbd3b"
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.$implementation:
-        "eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6"
+        "eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207"
      values.$pastUpgrades.2:
+        ["2025-09-12T23:15:11.000Z","0xd279065a7d358769b5ad90287789af79eadc3575d56c97f69ffe723e42da2ee6",["eth:0xA56607Ef5C9713cA667730E9Dbb61156B64d26D6"]]
      values.$pastUpgrades.3:
+        ["2025-09-13T00:57:35.000Z","0x474dad78a461d4a14303b22644ee0187662be48801886610b267f828cf1e163e",["eth:0xb9aFe620ba061d37b1C1A785B48e6b691fFdd580"]]
      values.$pastUpgrades.4:
+        ["2025-09-13T06:40:11.000Z","0xb29de7fcedb239478107bc733122b48e0b61a6b9c65dee54284eff1c20f5ebf3",["eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207"]]
      values.$upgradeCount:
-        2
+        5
      values.implementation:
-        "eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6"
+        "eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207"
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.rescuer:
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      implementationNames.eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6:
-        "StakeManager"
      implementationNames.eth:0x94e5C17983cf1631e7135C33CF0e6206FF995207:
+        "StakeManager"
      description:
+        "Main configuration contract to manage stakers and their voting power and validate checkpoint signatures. This version of the contract has most critical validator management functions blocked (`transferFunds`, `unstakeClaim`, `withdrawDelegatorsReward`, `_transferToken`, `_transferTokenFrom`) and 'rescue' functions added after the shibarium hack."
    }
```

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) {
    +++ description: None
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.accessControl.MANAGER_ROLE.members.1:
-        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.accessControl.MANAGER_ROLE.members.2:
-        "eth:0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB"
      values.defaultAdminAC.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.managersAC.1:
-        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.managersAC.2:
-        "eth:0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB"
      values.proxyOwner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    EOA  (eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"interact","from":"eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.2:
-        {"permission":"interact","from":"eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.4:
-        {"permission":"interact","from":"eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e","description":"can update the validator registry address used to check whitelist inclusion.","role":".owner"}
      receivedPermissions.5:
-        {"permission":"interact","from":"eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6","description":"can update the whitelist of validators","role":".owner"}
      receivedPermissions.6:
-        {"permission":"interact","from":"eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064","description":"can replace all validators.","role":".owner"}
      receivedPermissions.7:
-        {"permission":"interact","from":"eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.9:
-        {"permission":"interact","from":"eth:0x885fcE983b6a01633f764325B8c3c5D31032C995","description":"can update the root chain it references.","role":".owner"}
      receivedPermissions.10:
-        {"permission":"interact","from":"eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce","description":"can update how much of the slashed funds go to the proposer and reporter.","role":".owner"}
      receivedPermissions.11:
-        {"permission":"interact","from":"eth:0x98C831cFB18852f7deB3E3a970e907475b49730f","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.13:
-        {"permission":"interact","from":"eth:0xc3897302aB4B42931cB4857050Fa60f53B775870","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.15:
-        {"permission":"interact","from":"eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9","description":"can delete arbitrary checkpoints.","role":".owner"}
      receivedPermissions.16:
-        {"permission":"upgrade","from":"eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8","role":"admin"}
      receivedPermissions.17:
-        {"permission":"upgrade","from":"eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665","role":"admin"}
      receivedPermissions.18:
-        {"permission":"upgrade","from":"eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82","role":"admin"}
      receivedPermissions.19:
-        {"permission":"upgrade","from":"eth:0x12185669Dac70749f717247971E0B8819b2e472e","role":"admin"}
      receivedPermissions.20:
-        {"permission":"upgrade","from":"eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064","role":"admin"}
      receivedPermissions.21:
-        {"permission":"upgrade","from":"eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa","role":"admin"}
      receivedPermissions.22:
-        {"permission":"upgrade","from":"eth:0x98C831cFB18852f7deB3E3a970e907475b49730f","role":"admin"}
      receivedPermissions.23:
-        {"permission":"upgrade","from":"eth:0xc3897302aB4B42931cB4857050Fa60f53B775870","role":"admin"}
      controlsMajorityOfUpgradePermissions:
-        true
    }
```

```diff
    contract DepositManager (eth:0x885fcE983b6a01633f764325B8c3c5D31032C995) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract SlashingManager (eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract ERC721Predicate (eth:0x98C831cFB18852f7deB3E3a970e907475b49730f) {
    +++ description: None
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.defaultAdminAC.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.proxyOwner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract EtherPredicate (eth:0xc3897302aB4B42931cB4857050Fa60f53B775870) {
    +++ description: None
      values.$admin:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.defaultAdminAC.0:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
      values.proxyOwner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract Governance (eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
    contract RootChain (eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      values.owner:
-        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0xBab4F3e701F6d2e009Af3C7f1eF2e7dD68225E96"
    }
```

```diff
-   Status: DELETED
    contract managerContract (eth:0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB)
    +++ description: None
```

Generated with discovered.json: 0xabe77b505efd6106cf24a8a40a783d5c4e02526f

# Diff at Fri, 12 Sep 2025 08:16:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2848a07919ddccf9d9ca1c6779dbcc184bdeb3b3 block: 1745483963
- current timestamp: 1757661357

## Description

Add a new unverified contract as manager for the ERC20 escrow (can steal).

## Watched changes

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) {
    +++ description: None
      values.accessControl.MANAGER_ROLE.members.2:
+        "eth:0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB"
      values.managersAC.2:
+        "eth:0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB"
    }
```

```diff
+   Status: CREATED
    contract managerContract (eth:0xda9CE7617EcFfDeC55c860A651611ef273a3D1dB)
    +++ description: None
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1745483963 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"]
      values.managersAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004","eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"]
    }
```

```diff
    contract MintableERC721Predicate (eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"]
      values.managersAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004","eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"]
    }
```

```diff
    contract RootChainManager (eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0x98C831cFB18852f7deB3E3a970e907475b49730f","description":"move any tokens to or from the escrow.","role":".managersAC"},{"permission":"interact","from":"eth:0xc3897302aB4B42931cB4857050Fa60f53B775870","description":"move any tokens to or from the escrow.","role":".managersAC"}]
    }
```

```diff
    contract ERC20Predicate (eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"]
      values.managersAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004","eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"]
    }
```

```diff
    EOA  (eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"interact","from":"eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.1:
+        {"permission":"interact","from":"eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.2:
+        {"permission":"interact","from":"eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.7:
+        {"permission":"interact","from":"eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.8:
+        {"permission":"interact","from":"eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.11:
+        {"permission":"interact","from":"eth:0x98C831cFB18852f7deB3E3a970e907475b49730f","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.12:
+        {"permission":"interact","from":"eth:0x98C831cFB18852f7deB3E3a970e907475b49730f","description":"move any tokens to or from the escrow.","role":".managersAC"}
      receivedPermissions.13:
+        {"permission":"interact","from":"eth:0xc3897302aB4B42931cB4857050Fa60f53B775870","description":"assign any access control roles that can access the escrow.","role":".defaultAdminAC"}
      receivedPermissions.14:
+        {"permission":"interact","from":"eth:0xc3897302aB4B42931cB4857050Fa60f53B775870","description":"move any tokens to or from the escrow.","role":".managersAC"}
    }
```

```diff
    contract ERC721Predicate (eth:0x98C831cFB18852f7deB3E3a970e907475b49730f) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"]
      values.managersAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004","eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"]
    }
```

```diff
    contract EtherPredicate (eth:0xc3897302aB4B42931cB4857050Fa60f53B775870) {
    +++ description: None
      values.defaultAdminAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"]
      values.managersAC:
+        ["eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004","eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"]
    }
```

Generated with discovered.json: 0xa871f72d29a4a64bb4699f3d0a82396d451455e2

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x723bea25c2996807dc0ab3a2955d7aa57aafbc5c

# Diff at Mon, 14 Jul 2025 12:46:16 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22337733
- current block number: 22337733

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337733 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0057bed57066F61c64DACB395B38c6E1792e03B8) {
    +++ description: None
      address:
-        "0x0057bed57066F61c64DACB395B38c6E1792e03B8"
+        "eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610"
+        "eth:0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610"
      values.$pastUpgrades.0.2.0:
-        "0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610"
+        "eth:0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.1:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.implementation:
-        "0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610"
+        "eth:0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610"
      values.proxyOwner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0x0057bed57066F61c64DACB395B38c6E1792e03B8:
-        "ERC1155PredicateProxy"
      implementationNames.0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610:
-        "ERC1155Predicate"
      implementationNames.eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8:
+        "ERC1155PredicateProxy"
      implementationNames.eth:0xCbb0D2eCBEDBF2D0F0D5616dFE25bC286D8F8610:
+        "ERC1155Predicate"
    }
```

```diff
    contract MintableERC721Predicate (0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) {
    +++ description: None
      address:
-        "0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
+        "eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b"
+        "eth:0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b"
      values.$pastUpgrades.0.2.0:
-        "0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b"
+        "eth:0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.1:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.implementation:
-        "0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b"
+        "eth:0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b"
      values.proxyOwner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665:
-        "MintableERC721PredicateProxy"
      implementationNames.0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b:
-        "MintableERC721Predicate"
      implementationNames.eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665:
+        "MintableERC721PredicateProxy"
      implementationNames.eth:0x37A9b4e7c327c449858dba9F5e39CE6771cBc31b:
+        "MintableERC721Predicate"
    }
```

```diff
    contract RootChainManager (0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      address:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925"
+        "eth:0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925"
      values.$pastUpgrades.0.2.0:
-        "0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925"
+        "eth:0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925"
      values.checkpointManagerAddress:
-        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
+        "eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      values.childChainManagerAddress:
-        "0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4"
+        "eth:0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4"
      values.ETHER_ADDRESS:
-        "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
+        "eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"
      values.implementation:
-        "0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925"
+        "eth:0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925"
      values.PREDICATES.0:
-        "0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
+        "eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
      values.PREDICATES.1:
-        "0x98C831cFB18852f7deB3E3a970e907475b49730f"
+        "eth:0x98C831cFB18852f7deB3E3a970e907475b49730f"
      values.PREDICATES.2:
-        "0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
+        "eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
      values.PREDICATES.3:
-        "0x0057bed57066F61c64DACB395B38c6E1792e03B8"
+        "eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8"
      values.PREDICATES.4:
-        "0xc3897302aB4B42931cB4857050Fa60f53B775870"
+        "eth:0xc3897302aB4B42931cB4857050Fa60f53B775870"
      values.proxyOwner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.stateSenderAddress:
-        "0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
+        "eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
      implementationNames.0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82:
-        "RootChainManagerProxy"
      implementationNames.0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925:
-        "RootChainManager"
      implementationNames.eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82:
+        "RootChainManagerProxy"
      implementationNames.eth:0x1b50d902F01ad1e6358FD6116BC115E0a43Fe925:
+        "RootChainManager"
    }
```

```diff
    contract EventsHub (0x12185669Dac70749f717247971E0B8819b2e472e) {
    +++ description: None
      address:
-        "0x12185669Dac70749f717247971E0B8819b2e472e"
+        "eth:0x12185669Dac70749f717247971E0B8819b2e472e"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0x01E988D4b8E86496a45C842E60155a9472541266"
+        "eth:0x01E988D4b8E86496a45C842E60155a9472541266"
      values.implementation:
-        "0x01E988D4b8E86496a45C842E60155a9472541266"
+        "eth:0x01E988D4b8E86496a45C842E60155a9472541266"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.registry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      implementationNames.0x12185669Dac70749f717247971E0B8819b2e472e:
-        "EventsHubProxy"
      implementationNames.0x01E988D4b8E86496a45C842E60155a9472541266:
-        "EventsHub"
      implementationNames.eth:0x12185669Dac70749f717247971E0B8819b2e472e:
+        "EventsHubProxy"
      implementationNames.eth:0x01E988D4b8E86496a45C842E60155a9472541266:
+        "EventsHub"
    }
```

```diff
    contract StakeManagerExtension (0x17174796E0eF24330aed565c87Ba5e85431DE19e) {
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
      address:
-        "0x17174796E0eF24330aed565c87Ba5e85431DE19e"
+        "eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e"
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
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.registry:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.rootChain:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.token:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.validatorRegistry:
-        "0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
+        "eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
      values.validatorShareFactory:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      implementationNames.0x17174796E0eF24330aed565c87Ba5e85431DE19e:
-        "StakeManagerExtension"
      implementationNames.eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e:
+        "StakeManagerExtension"
    }
```

```diff
    contract Merkle (0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2) {
    +++ description: None
      address:
-        "0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2"
+        "eth:0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2"
      implementationNames.0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2:
-        "Merkle"
      implementationNames.eth:0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2:
+        "Merkle"
    }
```

```diff
    contract StateSender (0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      address:
-        "0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
+        "eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.REGISTRATIONS.0:
-        "0x885fcE983b6a01633f764325B8c3c5D31032C995"
+        "eth:0x885fcE983b6a01633f764325B8c3c5D31032C995"
      values.REGISTRATIONS.1:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      implementationNames.0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C:
-        "StateSender"
      implementationNames.eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C:
+        "StateSender"
    }
```

```diff
    contract StakingNFT (0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0) {
    +++ description: None
      address:
-        "0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0"
+        "eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0"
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
-        "0x65218A41Fb92637254B4f8c97448d3dF343A3064"
+        "eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
      values.ownerOf.0:
-        "0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"
+        "eth:0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"
      values.ownerOf.1:
-        "0xb5f7d2A522cB918C3364529b65440a83fab7407C"
+        "eth:0xb5f7d2A522cB918C3364529b65440a83fab7407C"
      values.ownerOf.2:
-        "0xF41a8315531d225AcC889C207aF7638adDCcf948"
+        "eth:0xF41a8315531d225AcC889C207aF7638adDCcf948"
      values.ownerOf.3:
-        "0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F"
+        "eth:0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F"
      implementationNames.0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0:
-        "StakingNFT"
      implementationNames.eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0:
+        "StakingNFT"
    }
```

```diff
    contract StakingInfo (0x539964b3d225194717fb896D26c8b3E635b8A1aE) {
    +++ description: Contains logging and getter functions about staking.
      address:
-        "0x539964b3d225194717fb896D26c8b3E635b8A1aE"
+        "eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE"
      values.getStakerDetails.0.4:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.registry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      implementationNames.0x539964b3d225194717fb896D26c8b3E635b8A1aE:
-        "StakingInfo"
      implementationNames.eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE:
+        "StakingInfo"
    }
```

```diff
    contract ValidatorRegistry (0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6) {
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
      address:
-        "0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
+        "eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6:
-        "ValidatorRegistry"
      implementationNames.eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6:
+        "ValidatorRegistry"
    }
```

```diff
    contract WithdrawalManager (0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      address:
-        "0x5F683665ca87dbC3D1358913da80e3C71c328Fb0"
+        "eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0"
      values.$implementation:
-        "0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3"
+        "eth:0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3"
      values.exitNft:
-        "0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307"
+        "eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307"
      values.implementation:
-        "0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3"
+        "eth:0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0x5F683665ca87dbC3D1358913da80e3C71c328Fb0:
-        "WithdrawManagerProxy"
      implementationNames.0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3:
-        "WithdrawManager"
      implementationNames.eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0:
+        "WithdrawManagerProxy"
      implementationNames.eth:0xA5E0bD9dc1F1d55e53ca87496731aE6B768094D3:
+        "WithdrawManager"
    }
```

```diff
    contract StakeManager (0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: None
      address:
-        "0x65218A41Fb92637254B4f8c97448d3dF343A3064"
+        "eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0x1be79AED4088A55f5ED249a14f777758d9F888c6"
+        "eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6"
      values.$pastUpgrades.0.2.0:
-        "0xa5eeE6a1478c9c1b80f6f242D230C309107Cc584"
+        "eth:0xa5eeE6a1478c9c1b80f6f242D230C309107Cc584"
      values.$pastUpgrades.1.2.0:
-        "0x1be79AED4088A55f5ED249a14f777758d9F888c6"
+        "eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6"
      values.eventsHub:
-        "0x12185669Dac70749f717247971E0B8819b2e472e"
+        "eth:0x12185669Dac70749f717247971E0B8819b2e472e"
      values.extensionCode:
-        "0x17174796E0eF24330aed565c87Ba5e85431DE19e"
+        "eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e"
      values.getRegistry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.governance:
-        "0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
+        "eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
      values.implementation:
-        "0x1be79AED4088A55f5ED249a14f777758d9F888c6"
+        "eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6"
      values.logger:
-        "0x539964b3d225194717fb896D26c8b3E635b8A1aE"
+        "eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE"
      values.NFTContract:
-        "0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0"
+        "eth:0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.ownerOf.0:
-        "0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"
+        "eth:0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"
      values.ownerOf.1:
-        "0xb5f7d2A522cB918C3364529b65440a83fab7407C"
+        "eth:0xb5f7d2A522cB918C3364529b65440a83fab7407C"
      values.ownerOf.2:
-        "0xF41a8315531d225AcC889C207aF7638adDCcf948"
+        "eth:0xF41a8315531d225AcC889C207aF7638adDCcf948"
      values.ownerOf.3:
-        "0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F"
+        "eth:0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F"
      values.registry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.rootChain:
-        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
+        "eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      values.token:
-        "0x9813037ee2218799597d83D4a5B6F3b6778218d9"
+        "eth:0x9813037ee2218799597d83D4a5B6F3b6778218d9"
      values.validatorShareFactory:
-        "0x6113E0FDBe8EAE2e95F4a35cB0a6530c518881fD"
+        "eth:0x6113E0FDBe8EAE2e95F4a35cB0a6530c518881fD"
      implementationNames.0x65218A41Fb92637254B4f8c97448d3dF343A3064:
-        "StakeManagerProxy"
      implementationNames.0x1be79AED4088A55f5ED249a14f777758d9F888c6:
-        "StakeManager"
      implementationNames.eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064:
+        "StakeManagerProxy"
      implementationNames.eth:0x1be79AED4088A55f5ED249a14f777758d9F888c6:
+        "StakeManager"
    }
```

```diff
    contract ERC20Predicate (0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) {
    +++ description: None
      address:
-        "0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
+        "eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd"
+        "eth:0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd"
      values.$pastUpgrades.0.2.0:
-        "0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd"
+        "eth:0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.1:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.implementation:
-        "0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd"
+        "eth:0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd"
      values.proxyOwner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa:
-        "ERC20PredicateProxy"
      implementationNames.0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd:
-        "ERC20Predicate"
      implementationNames.eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa:
+        "ERC20PredicateProxy"
      implementationNames.eth:0xfffC2D781999F09A8b127f8Ef419a3EeD2EDa1dd:
+        "ERC20Predicate"
    }
```

```diff
    contract ExitNFT (0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307) {
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
      address:
-        "0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307"
+        "eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307"
      implementationNames.0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307:
-        "ExitNFT"
      implementationNames.eth:0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307:
+        "ExitNFT"
    }
```

```diff
    EOA  (0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      address:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
    }
```

```diff
    contract DepositManager (0x885fcE983b6a01633f764325B8c3c5D31032C995) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      address:
-        "0x885fcE983b6a01633f764325B8c3c5D31032C995"
+        "eth:0x885fcE983b6a01633f764325B8c3c5D31032C995"
      values.$implementation:
-        "0x79a674D373551e6CfD22b2ed65cc1Ac09250F430"
+        "eth:0x79a674D373551e6CfD22b2ed65cc1Ac09250F430"
      values.childChain:
-        "0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2"
+        "eth:0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2"
      values.governance:
-        "0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
+        "eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
      values.implementation:
-        "0x79a674D373551e6CfD22b2ed65cc1Ac09250F430"
+        "eth:0x79a674D373551e6CfD22b2ed65cc1Ac09250F430"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.registry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.rootChain:
-        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
+        "eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      values.stateSender:
-        "0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
+        "eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
      implementationNames.0x885fcE983b6a01633f764325B8c3c5D31032C995:
-        "DepositManagerProxy"
      implementationNames.0x79a674D373551e6CfD22b2ed65cc1Ac09250F430:
-        "DepositManager"
      implementationNames.eth:0x885fcE983b6a01633f764325B8c3c5D31032C995:
+        "DepositManagerProxy"
      implementationNames.eth:0x79a674D373551e6CfD22b2ed65cc1Ac09250F430:
+        "DepositManager"
    }
```

```diff
    contract SlashingManager (0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      address:
-        "0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
+        "eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
      values.logger:
-        "0x539964b3d225194717fb896D26c8b3E635b8A1aE"
+        "eth:0x539964b3d225194717fb896D26c8b3E635b8A1aE"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.registry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      implementationNames.0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce:
-        "SlashingManager"
      implementationNames.eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce:
+        "SlashingManager"
    }
```

```diff
    contract ERC721Predicate (0x98C831cFB18852f7deB3E3a970e907475b49730f) {
    +++ description: None
      address:
-        "0x98C831cFB18852f7deB3E3a970e907475b49730f"
+        "eth:0x98C831cFB18852f7deB3E3a970e907475b49730f"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0xe0f4555Fcffb181B1D7566d89200105226F29580"
+        "eth:0xe0f4555Fcffb181B1D7566d89200105226F29580"
      values.$pastUpgrades.0.2.0:
-        "0x67281E19c31B19f5450d1F218AA29e036C606fC0"
+        "eth:0x67281E19c31B19f5450d1F218AA29e036C606fC0"
      values.$pastUpgrades.1.2.0:
-        "0xe0f4555Fcffb181B1D7566d89200105226F29580"
+        "eth:0xe0f4555Fcffb181B1D7566d89200105226F29580"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.1:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.implementation:
-        "0xe0f4555Fcffb181B1D7566d89200105226F29580"
+        "eth:0xe0f4555Fcffb181B1D7566d89200105226F29580"
      values.proxyOwner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0x98C831cFB18852f7deB3E3a970e907475b49730f:
-        "ERC721PredicateProxy"
      implementationNames.0xe0f4555Fcffb181B1D7566d89200105226F29580:
-        "ERC721Predicate"
      implementationNames.eth:0x98C831cFB18852f7deB3E3a970e907475b49730f:
+        "ERC721PredicateProxy"
      implementationNames.eth:0xe0f4555Fcffb181B1D7566d89200105226F29580:
+        "ERC721Predicate"
    }
```

```diff
    contract ERC721Predicate (0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3) {
    +++ description: None
      address:
-        "0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3"
+        "eth:0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3"
      implementationNames.0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3:
-        "ERC721PredicateBurnOnly"
      implementationNames.eth:0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3:
+        "ERC721PredicateBurnOnly"
    }
```

```diff
    EOA  (0xb5f7d2A522cB918C3364529b65440a83fab7407C) {
    +++ description: None
      address:
-        "0xb5f7d2A522cB918C3364529b65440a83fab7407C"
+        "eth:0xb5f7d2A522cB918C3364529b65440a83fab7407C"
    }
```

```diff
    contract RLPReader (0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4) {
    +++ description: None
      address:
-        "0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4"
+        "eth:0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4"
      implementationNames.0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4:
-        "RLPReader"
      implementationNames.eth:0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4:
+        "RLPReader"
    }
```

```diff
    contract EtherPredicate (0xc3897302aB4B42931cB4857050Fa60f53B775870) {
    +++ description: None
      address:
-        "0xc3897302aB4B42931cB4857050Fa60f53B775870"
+        "eth:0xc3897302aB4B42931cB4857050Fa60f53B775870"
      values.$admin:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.$implementation:
-        "0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA"
+        "eth:0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA"
      values.$pastUpgrades.0.2.0:
-        "0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA"
+        "eth:0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.0:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      values.accessControl.MANAGER_ROLE.members.1:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      values.implementation:
-        "0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA"
+        "eth:0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA"
      values.proxyOwner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0xc3897302aB4B42931cB4857050Fa60f53B775870:
-        "EtherPredicateProxy"
      implementationNames.0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA:
-        "EtherPredicate"
      implementationNames.eth:0xc3897302aB4B42931cB4857050Fa60f53B775870:
+        "EtherPredicateProxy"
      implementationNames.eth:0x3f3bF9Ce73CE5a152561f4BF0306de3E3526f8FA:
+        "EtherPredicate"
    }
```

```diff
    contract Governance (0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      address:
-        "0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
+        "eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
      values.$implementation:
-        "0x3ca9770a30c61e6cF0a4bDD66A26Cee61AE51e65"
+        "eth:0x3ca9770a30c61e6cF0a4bDD66A26Cee61AE51e65"
      values.implementation:
-        "0x3ca9770a30c61e6cF0a4bDD66A26Cee61AE51e65"
+        "eth:0x3ca9770a30c61e6cF0a4bDD66A26Cee61AE51e65"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0xC476E20c2F7FA3B35aC242aBE71B59e902242f06:
-        "GovernanceProxy"
      implementationNames.0x3ca9770a30c61e6cF0a4bDD66A26Cee61AE51e65:
-        "Governance"
      implementationNames.eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06:
+        "GovernanceProxy"
      implementationNames.eth:0x3ca9770a30c61e6cF0a4bDD66A26Cee61AE51e65:
+        "Governance"
    }
```

```diff
    contract RootChain (0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      address:
-        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
+        "eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      values.$implementation:
-        "0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA"
+        "eth:0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA"
      values.constructorArgs._proxyTo:
-        "0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA"
+        "eth:0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA"
      values.constructorArgs._registry:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.implementation:
-        "0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA"
+        "eth:0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA"
      values.owner:
-        "0x80Cc222EA02F4334F67e9E55E7412fed62599004"
+        "eth:0x80Cc222EA02F4334F67e9E55E7412fed62599004"
      implementationNames.0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9:
-        "RootChainProxy"
      implementationNames.0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA:
-        "RootChain"
      implementationNames.eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9:
+        "RootChainProxy"
      implementationNames.eth:0xb3bfb2aE369a0e9D9735ac679e4A14eD81E837fA:
+        "RootChain"
    }
```

```diff
    contract ERC20Predicate (0xdaF14950155DF895E9D0fd2521D05477d26F462c) {
    +++ description: None
      address:
-        "0xdaF14950155DF895E9D0fd2521D05477d26F462c"
+        "eth:0xdaF14950155DF895E9D0fd2521D05477d26F462c"
      implementationNames.0xdaF14950155DF895E9D0fd2521D05477d26F462c:
-        "ERC20PredicateBurnOnly"
      implementationNames.eth:0xdaF14950155DF895E9D0fd2521D05477d26F462c:
+        "ERC20PredicateBurnOnly"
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
    EOA  (0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F) {
    +++ description: None
      address:
-        "0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F"
+        "eth:0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F"
    }
```

```diff
    EOA  (0xF41a8315531d225AcC889C207aF7638adDCcf948) {
    +++ description: None
      address:
-        "0xF41a8315531d225AcC889C207aF7638adDCcf948"
+        "eth:0xF41a8315531d225AcC889C207aF7638adDCcf948"
    }
```

```diff
    contract Registry (0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB) {
    +++ description: Maintains the addresses of the contracts used in the system.
      address:
-        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
+        "eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.erc20Predicate:
-        "0xdaF14950155DF895E9D0fd2521D05477d26F462c"
+        "eth:0xdaF14950155DF895E9D0fd2521D05477d26F462c"
      values.erc721Predicate:
-        "0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3"
+        "eth:0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3"
      values.getChildChainAndStateSender.0:
-        "0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2"
+        "eth:0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2"
      values.getChildChainAndStateSender.1:
-        "0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
+        "eth:0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C"
      values.getDepositManagerAddress:
-        "0x885fcE983b6a01633f764325B8c3c5D31032C995"
+        "eth:0x885fcE983b6a01633f764325B8c3c5D31032C995"
      values.getSlashingManagerAddress:
-        "0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
+        "eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
      values.getStakeManagerAddress:
-        "0x65218A41Fb92637254B4f8c97448d3dF343A3064"
+        "eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
      values.getValidatorShareAddress:
-        "0xe99f1001c8afD34AcF0CEd6aD33137DeE8D81dE6"
+        "eth:0xe99f1001c8afD34AcF0CEd6aD33137DeE8D81dE6"
      values.getWethTokenAddress:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.getWithdrawManagerAddress:
-        "0x5F683665ca87dbC3D1358913da80e3C71c328Fb0"
+        "eth:0x5F683665ca87dbC3D1358913da80e3C71c328Fb0"
      values.governance:
-        "0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
+        "eth:0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
      implementationNames.0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB:
-        "Registry"
      implementationNames.eth:0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB:
+        "Registry"
    }
```

```diff
    EOA  (0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd) {
    +++ description: None
      address:
-        "0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"
+        "eth:0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"
    }
```

```diff
+   Status: CREATED
    contract ERC1155Predicate (0x0057bed57066F61c64DACB395B38c6E1792e03B8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MintableERC721Predicate (0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootChainManager (0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82)
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
```

```diff
+   Status: CREATED
    contract EventsHub (0x12185669Dac70749f717247971E0B8819b2e472e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManagerExtension (0x17174796E0eF24330aed565c87Ba5e85431DE19e)
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
```

```diff
+   Status: CREATED
    contract Merkle (0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StateSender (0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C)
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
```

```diff
+   Status: CREATED
    contract StakingNFT (0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakingInfo (0x539964b3d225194717fb896D26c8b3E635b8A1aE)
    +++ description: Contains logging and getter functions about staking.
```

```diff
+   Status: CREATED
    contract ValidatorRegistry (0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6)
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
```

```diff
+   Status: CREATED
    contract WithdrawalManager (0x5F683665ca87dbC3D1358913da80e3C71c328Fb0)
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
```

```diff
+   Status: CREATED
    contract StakeManager (0x65218A41Fb92637254B4f8c97448d3dF343A3064)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20Predicate (0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ExitNFT (0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307)
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
```

```diff
+   Status: CREATED
    contract DepositManager (0x885fcE983b6a01633f764325B8c3c5D31032C995)
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
```

```diff
+   Status: CREATED
    contract SlashingManager (0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce)
    +++ description: Contract that allows the consensus supermajority to slash validators.
```

```diff
+   Status: CREATED
    contract ERC721Predicate (0x98C831cFB18852f7deB3E3a970e907475b49730f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC721Predicate (0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RLPReader (0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EtherPredicate (0xc3897302aB4B42931cB4857050Fa60f53B775870)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (0xC476E20c2F7FA3B35aC242aBE71B59e902242f06)
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
```

```diff
+   Status: CREATED
    contract RootChain (0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9)
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
```

```diff
+   Status: CREATED
    contract ERC20Predicate (0xdaF14950155DF895E9D0fd2521D05477d26F462c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Registry (0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB)
    +++ description: Maintains the addresses of the contracts used in the system.
```

Generated with discovered.json: 0x9cc15bc1b954366d8116b38baf19b382be7a8dec

# Diff at Fri, 04 Jul 2025 12:19:20 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22337733
- current block number: 22337733

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337733 (main branch discovery), not current.

```diff
    EOA  (0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x17174796E0eF24330aed565c87Ba5e85431DE19e"
+        "eth:0x17174796E0eF24330aed565c87Ba5e85431DE19e"
      receivedPermissions.1.from:
-        "ethereum:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
+        "eth:0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
      receivedPermissions.2.from:
-        "ethereum:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
+        "eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
      receivedPermissions.3.from:
-        "ethereum:0x885fcE983b6a01633f764325B8c3c5D31032C995"
+        "eth:0x885fcE983b6a01633f764325B8c3c5D31032C995"
      receivedPermissions.4.from:
-        "ethereum:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
+        "eth:0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
      receivedPermissions.5.from:
-        "ethereum:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
+        "eth:0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      receivedPermissions.6.from:
-        "ethereum:0x0057bed57066F61c64DACB395B38c6E1792e03B8"
+        "eth:0x0057bed57066F61c64DACB395B38c6E1792e03B8"
      receivedPermissions.7.from:
-        "ethereum:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
+        "eth:0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
      receivedPermissions.8.from:
-        "ethereum:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "eth:0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      receivedPermissions.9.from:
-        "ethereum:0x12185669Dac70749f717247971E0B8819b2e472e"
+        "eth:0x12185669Dac70749f717247971E0B8819b2e472e"
      receivedPermissions.10.from:
-        "ethereum:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
+        "eth:0x65218A41Fb92637254B4f8c97448d3dF343A3064"
      receivedPermissions.11.from:
-        "ethereum:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
+        "eth:0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
      receivedPermissions.12.from:
-        "ethereum:0x98C831cFB18852f7deB3E3a970e907475b49730f"
+        "eth:0x98C831cFB18852f7deB3E3a970e907475b49730f"
      receivedPermissions.13.from:
-        "ethereum:0xc3897302aB4B42931cB4857050Fa60f53B775870"
+        "eth:0xc3897302aB4B42931cB4857050Fa60f53B775870"
    }
```

Generated with discovered.json: 0x6d5b534c34ccd08c50b9cdd591ceda8f79a08dc3

# Diff at Fri, 23 May 2025 09:41:04 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22337733
- current block number: 22337733

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337733 (main branch discovery), not current.

```diff
    EOA  (0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      receivedPermissions.13.role:
+        "admin"
      receivedPermissions.12.role:
+        "admin"
      receivedPermissions.11.role:
+        "admin"
      receivedPermissions.10.role:
+        "admin"
      receivedPermissions.9.role:
+        "admin"
      receivedPermissions.8.role:
+        "admin"
      receivedPermissions.7.role:
+        "admin"
      receivedPermissions.6.role:
+        "admin"
      receivedPermissions.5.role:
+        ".owner"
      receivedPermissions.4.role:
+        ".owner"
      receivedPermissions.3.role:
+        ".owner"
      receivedPermissions.2.role:
+        ".owner"
      receivedPermissions.1.role:
+        ".owner"
      receivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x5f36b4a9ce32e9d3b0a08ab0a31c509bd0dd3c44

# Diff at Tue, 06 May 2025 10:56:56 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@3a394513711f46aa66871603365b6afb40a79057 block: 22337733
- current block number: 22337733

## Description

Marking EOAs if they control the highest number of upgrade permissions in the project.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337733 (main branch discovery), not current.

```diff
    EOA  (0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      controlsMajorityOfUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0x3f85bd4a1efe34151c12907fa962c743e13bd8cc

# Diff at Tue, 29 Apr 2025 08:19:12 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22337733
- current block number: 22337733

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337733 (main branch discovery), not current.

```diff
    contract ERC1155Predicate (0x0057bed57066F61c64DACB395B38c6E1792e03B8) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract MintableERC721Predicate (0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract RootChainManager (0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82) {
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract EventsHub (0x12185669Dac70749f717247971E0B8819b2e472e) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract StakeManagerExtension (0x17174796E0eF24330aed565c87Ba5e85431DE19e) {
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
      issuedPermissions:
-        [{"permission":"interact","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","description":"can update the validator registry address used to check whitelist inclusion.","via":[]}]
    }
```

```diff
    contract ValidatorRegistry (0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6) {
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
      issuedPermissions:
-        [{"permission":"interact","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","description":"can update the whitelist of validators","via":[]}]
    }
```

```diff
    contract StakeManager (0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"interact","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","description":"can replace all validators.","via":[]},{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract ERC20Predicate (0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract DepositManager (0x885fcE983b6a01633f764325B8c3c5D31032C995) {
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
      issuedPermissions:
-        [{"permission":"interact","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","description":"can update the root chain it references.","via":[]}]
    }
```

```diff
    contract SlashingManager (0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce) {
    +++ description: Contract that allows the consensus supermajority to slash validators.
      issuedPermissions:
-        [{"permission":"interact","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","description":"can update how much of the slashed funds go to the proposer and reporter.","via":[]}]
    }
```

```diff
    contract ERC721Predicate (0x98C831cFB18852f7deB3E3a970e907475b49730f) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract EtherPredicate (0xc3897302aB4B42931cB4857050Fa60f53B775870) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}]
    }
```

```diff
    contract RootChain (0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      issuedPermissions:
-        [{"permission":"interact","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","description":"can delete arbitrary checkpoints.","via":[]}]
    }
```

Generated with discovered.json: 0x4001f17ec85b943d1a0c2cf5f8df5214763ca204

# Diff at Tue, 22 Apr 2025 14:34:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@883eec4b9450268891e59913a801e0da5ddff219 block: 22266722
- current block number: 22324571

## Description

Contracts have been verified, mainly the ones regarding StakeManager. Everything is practically identical to Polygon PoS, except that to join the validator set you need to be whitelisted.

## Watched changes

```diff
    contract StakeManager (0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: None
      values.delegatorsReward.3:
-        "137524527461779631638"
+        "109467320641385679508"
      values.delegatorsReward.2:
-        "31505383038278874498"
+        "209217921475560211751"
      values.delegatorsReward.1:
-        "31034346349265424252"
+        "46086307030217220592"
      values.delegatorsReward.0:
-        "311850291839562954995"
+        "86098662800150278851"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22266722 (main branch discovery), not current.

```diff
    contract StateSender (0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C) {
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract WithdrawalManager (0x5F683665ca87dbC3D1358913da80e3C71c328Fb0) {
    +++ description: Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager.
      unverified:
-        true
      template:
+        "polygonposbridge/WithdrawManager"
      sourceHashes:
+        ["0xda0990aeeb22bcf3c867d4f398d00bd7d2f15aef3add8c60800711185b34a09c","0x7ff7f5fd1ef5fec15bf32c69a0cdd350dc14edf95e739c32035dddde5009e3c0"]
      description:
+        "Contract handling users’ withdrawal finalization for tokens escrowed in DepositManager."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract StakeManager (0x65218A41Fb92637254B4f8c97448d3dF343A3064) {
    +++ description: None
      unverified:
-        true
      issuedPermissions.1:
+        {"permission":"upgrade","to":"0x80Cc222EA02F4334F67e9E55E7412fed62599004","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.0.description:
+        "can replace all validators."
      values.auctionPeriod:
+        0
      values.CHECKPOINT_REWARD:
+        "100000000000000000000"
      values.checkPointBlockInterval:
+        1024
      values.checkpointRewardDelta:
+        0
      values.currentValidatorSetSize:
+        12
      values.delegationEnabled:
+        true
      values.delegatorsReward:
+        ["311850291839562954995","31034346349265424252","31505383038278874498","137524527461779631638"]
      values.dynasty:
+        1
      values.eventsHub:
+        "0x12185669Dac70749f717247971E0B8819b2e472e"
      values.extensionCode:
+        "0x17174796E0eF24330aed565c87Ba5e85431DE19e"
      values.getRegistry:
+        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.governance:
+        "0xC476E20c2F7FA3B35aC242aBE71B59e902242f06"
      values.isOwner:
+        false
      values.locked:
+        false
      values.logger:
+        "0x539964b3d225194717fb896D26c8b3E635b8A1aE"
      values.maxRewardedCheckpoints:
+        0
      values.minDeposit:
+        "1000000000000000000"
      values.minHeimdallFee:
+        "1000000000000000000"
      values.NFTContract:
+        "0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0"
      values.ownerOf:
+        ["0xF41a8315531d225AcC889C207aF7638adDCcf948","0xF0Bf9BA7B71646d73a393d805CaF0c7e67C06a0F","0xb5f7d2A522cB918C3364529b65440a83fab7407C","0xf6aA8B10bAA3C228fC94F3344b4a4A3BBf152CCd"]
      values.prevBlockInterval:
+        0
      values.proposerBonus:
+        10
      values.registry:
+        "0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB"
      values.replacementCoolDown:
+        13608
      values.rewardDecreasePerCheckpoint:
+        0
      values.rootChain:
+        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      values.signerUpdateLimit:
+        100
      values.token:
+        "0x9813037ee2218799597d83D4a5B6F3b6778218d9"
      values.totalRewards:
+        0
      values.validatorShareFactory:
+        "0x6113E0FDBe8EAE2e95F4a35cB0a6530c518881fD"
      values.validatorThreshold:
+        15
      values.WITHDRAWAL_DELAY:
+        1
      values.withdrawalDelay:
+        1
      template:
+        "polygonposbridge/StakeManager_shibarium"
      sourceHashes:
+        ["0x315e4278520bf097047cc2be4371ac60125bba1043fa4e97e7054988fe3ba503","0x0e16b120e42fc8b8c6ed46c538b263aa895b463415254eba82cc25e7d104a136"]
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract undefined (0x80Cc222EA02F4334F67e9E55E7412fed62599004) {
    +++ description: None
      receivedPermissions.13:
+        {"permission":"upgrade","from":"0x98C831cFB18852f7deB3E3a970e907475b49730f"}
      receivedPermissions.12:
+        {"permission":"upgrade","from":"0x65218A41Fb92637254B4f8c97448d3dF343A3064"}
      receivedPermissions.11:
+        {"permission":"upgrade","from":"0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"}
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0x12185669Dac70749f717247971E0B8819b2e472e"}
      receivedPermissions.9.from:
-        "0x98C831cFB18852f7deB3E3a970e907475b49730f"
+        "0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
      receivedPermissions.8.from:
-        "0x65218A41Fb92637254B4f8c97448d3dF343A3064"
+        "0xc3897302aB4B42931cB4857050Fa60f53B775870"
      receivedPermissions.7.from:
-        "0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665"
+        "0x0057bed57066F61c64DACB395B38c6E1792e03B8"
      receivedPermissions.6.from:
-        "0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa"
+        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
      receivedPermissions.5.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.5.from:
-        "0xc3897302aB4B42931cB4857050Fa60f53B775870"
+        "0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6"
      receivedPermissions.5.description:
+        "can update the whitelist of validators"
      receivedPermissions.4.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.4.from:
-        "0x0057bed57066F61c64DACB395B38c6E1792e03B8"
+        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
      receivedPermissions.4.description:
+        "can delete arbitrary checkpoints."
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.from:
-        "0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82"
+        "0x17174796E0eF24330aed565c87Ba5e85431DE19e"
      receivedPermissions.3.description:
+        "can update the validator registry address used to check whitelist inclusion."
      receivedPermissions.2.from:
-        "0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9"
+        "0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
      receivedPermissions.2.description:
-        "can delete arbitrary checkpoints."
+        "can update how much of the slashed funds go to the proposer and reporter."
      receivedPermissions.1.from:
-        "0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce"
+        "0x65218A41Fb92637254B4f8c97448d3dF343A3064"
      receivedPermissions.1.description:
-        "can update how much of the slashed funds go to the proposer and reporter."
+        "can replace all validators."
    }
```

```diff
    contract ERC721Predicate (0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3) {
    +++ description: None
      unverified:
-        true
      values.CHAINID:
+        109
      values.networkId:
+        "0x6d"
      sourceHashes:
+        ["0xd28d2832fa5e35e810073b99fcec18faf119bfc95223abc05bfb353a1f90dfd3"]
    }
```

```diff
    contract Governance (0xC476E20c2F7FA3B35aC242aBE71B59e902242f06) {
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract RootChain (0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9) {
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

```diff
    contract ERC20Predicate (0xdaF14950155DF895E9D0fd2521D05477d26F462c) {
    +++ description: None
      unverified:
-        true
      values.CHAINID:
+        109
      values.networkId:
+        "0x6d"
      sourceHashes:
+        ["0xbcd7eec85265625afbc2eb9dda85d5f9134b5a206a965d8f040be01a92d12299"]
    }
```

```diff
-   Status: DELETED
    contract ValidatorShare (0xe99f1001c8afD34AcF0CEd6aD33137DeE8D81dE6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EventsHub (0x12185669Dac70749f717247971E0B8819b2e472e)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManagerExtension (0x17174796E0eF24330aed565c87Ba5e85431DE19e)
    +++ description: Contract primarily used to check whether a validator is whitelisted or not. It also provides the ability to update the validator registry address.
```

```diff
+   Status: CREATED
    contract StakingNFT (0x495eea66B0f8b636D441dC6a98d8F5C3D455C4c0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorRegistry (0x53D63B9523Ab13399e2071BB4056bbc7Bf98e6A6)
    +++ description: Defines the whitelist of validators that can stake and therefore participate in the PoS consensus protocol.
```

Generated with discovered.json: 0xd0d871211e1987eadd1af7cec3f1aeb8bcb9654d

# Diff at Mon, 14 Apr 2025 10:46:54 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 22266722

## Description

Polygon PoS fork controlled by EOA and lots of unverified contracts.

## Initial discovery

```diff
+   Status: CREATED
    contract ERC1155Predicate (0x0057bed57066F61c64DACB395B38c6E1792e03B8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MintableERC721Predicate (0x03c77e03dB8183C8a9eFC178eC1Dfd98c1EfD665)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootChainManager (0x08C4b60fda8aA6239b7de7d165BCF6F1686Cad82)
    +++ description: Main configuration contract to manage tokens, token types, escrows (predicates) for given token types. It also serves as an entry point for deposits and withdrawals effectively acting as a token router.
```

```diff
+   Status: CREATED
    contract Merkle (0x32262DDD01fFF9bb367586317A5e40Dbe2bCcbe2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StateSender (0x3a122785bC4d951D132B2CAD31FC187D6DC7A21C)
    +++ description: Smart contract allowing whitelisted addresses to send messages to contracts on the child chain.
```

```diff
+   Status: CREATED
    contract StakingInfo (0x539964b3d225194717fb896D26c8b3E635b8A1aE)
    +++ description: Contains logging and getter functions about staking.
```

```diff
+   Status: CREATED
    contract WithdrawalManager (0x5F683665ca87dbC3D1358913da80e3C71c328Fb0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract StakeManager (0x65218A41Fb92637254B4f8c97448d3dF343A3064)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC20Predicate (0x6Aca26bFCE7675FF71C734BF26C8c0aC4039A4Fa)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ExitNFT (0x7ad7f98f229c5C1EA5161bEd952c3007DBE1F307)
    +++ description: NFTs used to represent a withdrawal in the withdrawal PriorityQueue (Only used for tokens initially deposited via DepositManager).
```

```diff
+   Status: CREATED
    contract DepositManager (0x885fcE983b6a01633f764325B8c3c5D31032C995)
    +++ description: Contract to deposit and escrow ETH, ERC20 or ERC721 tokens.
```

```diff
+   Status: CREATED
    contract SlashingManager (0x8ed7d143Ef452316Ab1123d28Ab302dC3b80d3ce)
    +++ description: Contract that allows the consensus supermajority to slash validators.
```

```diff
+   Status: CREATED
    contract ERC721Predicate (0x98C831cFB18852f7deB3E3a970e907475b49730f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ERC721Predicate (0x9df56e63CD340F0f3D811dd2aAAEEa42ec27D5a3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RLPReader (0xc107664eeEEA2c84e51D56F1B7a479EbCf9541c4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EtherPredicate (0xc3897302aB4B42931cB4857050Fa60f53B775870)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (0xC476E20c2F7FA3B35aC242aBE71B59e902242f06)
    +++ description: Simple contract that allows the owner to call an `update` function on arbitrary contracts.
```

```diff
+   Status: CREATED
    contract RootChain (0xd46042f503B8Ec0A166af8C0BFbB0a3C562353F9)
    +++ description: Contract storing chain checkpoints. Note that validity of these checkpoints is not verified, it is assumed to be valid if signed by 2/3 of the validators.
```

```diff
+   Status: CREATED
    contract ERC20Predicate (0xdaF14950155DF895E9D0fd2521D05477d26F462c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorShare (0xe99f1001c8afD34AcF0CEd6aD33137DeE8D81dE6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Registry (0xF486e3B6A432Bdd6EDaAe85a565CD7682A7862BB)
    +++ description: Maintains the addresses of the contracts used in the system.
```

