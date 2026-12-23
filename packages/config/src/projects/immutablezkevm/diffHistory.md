Generated with discovered.json: 0x9013abb4d982f37d0d1a4f6c2e2858cc975975d3

# Diff at Thu, 17 Dec 2026 14:15:47 GMT:

- id: d73123c9
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3b8d25022de66cba8b5d575cd61f34f130fbc4f0 block: 1772614819
- current timestamp: 1797504976

## Description

Refresh `immutablezkevm` discovery to pick up the upgraded `AxelarGateway`, `AxelarServiceGovernance`, and `AxelarAuthWeighted`, modeled through the shared `axelar/*` templates.

## Watched changes

```diff
    contract AxelarGateway (eth:0x4F4495243837681061C4743b74B3eEdf548D56A5) [axelar/AxelarGateway] {
    +++ description: Cross-chain gateway contract that verifies validator-signed commands through its authModule and allows governance to upgrade its implementation.
      sourceHashes.1:
-        "0xc1a528b419310a96bdf3cdd6e8c3ae0ca76414a6c47559e9b39381cae14fbe12"
+        "0xce0f50f9511a7175bf9206e9246ddb0df93d584c77cabcae67b1542245f7ae7c"
      values.$bytecodeAddresses.0:
-        "eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"
+        "eth:0x16C22cbDD77350b1AC88AdDA344F691c12f41960"
      values.$bytecodeAddresses.1:
-        "eth:0xE3B83f79Fbf01B25659f8A814945aB82186A8AD0"
+        "eth:0x3d3C73E91B1b0C243f1437F2d8363b1D5B093BD0"
      values.$implementation:
-        "eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"
+        "eth:0x16C22cbDD77350b1AC88AdDA344F691c12f41960"
      values.$pastUpgrades.9:
+        ["2026-11-12T00:07:35.000Z","0x412a5698beb96a03e4927b8cbedf35e3399699e0312a9d3b2bbaeab4dc1fd169",["eth:0x16C22cbDD77350b1AC88AdDA344F691c12f41960"]]
      values.$upgradeCount:
-        9
+        10
      values.authModule:
-        "eth:0xE3B83f79Fbf01B25659f8A814945aB82186A8AD0"
+        "eth:0x3d3C73E91B1b0C243f1437F2d8363b1D5B093BD0"
      values.governance:
-        "eth:0xfDF36A30070ea0241d69052ea85ff44Ad0476a66"
+        "eth:0x7Acbae6CBa67d78AAf69e47000884aE00F9B2525"
      values.implementation:
-        "eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"
+        "eth:0x16C22cbDD77350b1AC88AdDA344F691c12f41960"
      values.paused:
+        false
      values.pauser:
+        "eth:0x72164D4448fe6cfA472946feDC71e83b4628B1aF"
      implementationNames.eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098:
-        "AxelarGateway"
      implementationNames.eth:0x16C22cbDD77350b1AC88AdDA344F691c12f41960:
+        "AxelarGateway"
      template:
+        "axelar/AxelarGateway"
      description:
+        "Cross-chain gateway contract that verifies validator-signed commands through its authModule and allows governance to upgrade its implementation."
    }
```

```diff
-   Status: DELETED
    contract AxelarAuthWeighted (eth:0xE3B83f79Fbf01B25659f8A814945aB82186A8AD0) [N/A]
    +++ description: None
```

```diff
-   Status: DELETED
    contract InterchainGovernance (eth:0xfDF36A30070ea0241d69052ea85ff44Ad0476a66) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AxelarAuthWeighted (eth:0x3d3C73E91B1b0C243f1437F2d8363b1D5B093BD0) [axelar/AxelarAuthWeighted]
    +++ description: Weighted validator signature verification module used by the Axelar Gateway.
```

```diff
+   Status: CREATED
    contract AxelarServiceGovernance (eth:0x7Acbae6CBa67d78AAf69e47000884aE00F9B2525) [axelar/AxelarServiceGovernance]
    +++ description: Governance executor that receives cross-chain proposals from the governance chain and executes them after the configured minimum timelock delay or immediately through the operator.
```

## Source code changes

```diff
.../AxelarAuthWeighted.sol                         |   2 +-
 .../AxelarGateway/AxelarGateway.sol                | 196 +++++--
 .../AxelarServiceGovernance.sol}                   | 587 +++++++++++----------
 3 files changed, 482 insertions(+), 303 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract AxelarGateway (eth:0x4F4495243837681061C4743b74B3eEdf548D56A5) [N/A] {
    +++ description: None
      name:
-        "AxelarGatewayProxyMultisig"
+        "AxelarGateway"
      sourceHashes.1:
+        "0xc1a528b419310a96bdf3cdd6e8c3ae0ca76414a6c47559e9b39381cae14fbe12"
      proxyType:
-        "immutable"
+        "Axelar proxy"
      values.$bytecodeAddresses.0:
+        "eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"
      values.$bytecodeAddresses.1:
+        "eth:0xE3B83f79Fbf01B25659f8A814945aB82186A8AD0"
      values.$bytecodeAddresses.2:
+        "eth:0xb28478319B64f8D47e19A120209A211D902F8b8f"
      values.$immutable:
-        true
      values.$implementation:
+        "eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"
      values.$pastUpgrades:
+        [["2022-03-02T19:54:40.000Z","0x680f83631a2288b45997619247b9b8f385dcf80fdec5bba479c4fce26ea8e6e7",["eth:0x59C38B3A349BCf7e46b024Cddfb4778229609C28"]],["2022-04-28T16:27:39.000Z","0x50848f5e6afe00c30b6911c95de896725aa453e51f5bf941d484c5eee113cb33",["eth:0xBD3e8d41874bC123fB6913a2a6c6C8984c71876c"]],["2022-05-09T17:27:03.000Z","0x78ced8b5edfc79dad979666b40c5c19224c265fcf8e559bea2078f69c2d1ee3f",["eth:0xBc421722aDd7AD3cF23e7BbEFE709330bbfD6188"]],["2022-06-09T01:50:50.000Z","0x5344ca726c0a87185bb2e124398f230cb3353765834f554b32539e22dd71a12e",["eth:0x46E1F8E746ee9037fA42b3a718dcE6c36CB3f16f"]],["2022-08-29T17:23:40.000Z","0x7d2d73f72a273a7f8995744d8a4737c14b128d2df15318d632bb7452a1ef5fc2",["eth:0x212207006e5Ae344481Fa34a6F4960EB0f302Ff5"]],["2022-12-08T00:29:47.000Z","0xa75765b7fbdc94a8625940f66bcce34423d5ed463e6cc5cc129770814b5f3e98",["eth:0xEd9938294aCF9EE52D097133CA2cAafF0C804F16"]],["2023-10-23T21:13:23.000Z","0x23e155b748b569a1c7b26692ccef22da39a65a0cc7b3214e7a5bd1a8bfb518a9",["eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"]],["2023-10-24T06:02:35.000Z","0x4b3d43d30af4c0ceafe04e65253a137f8c7cfe58c266bc4f9b580b122621d17b",["eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"]],["2023-10-29T02:12:23.000Z","0x5f29d6eccb046d7d92d563231170f817e8a942f76106a86e5defe79d9d00ff19",["eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"]]]
      values.$upgradeCount:
+        9
      values.allTokensFrozen:
+        false
      values.authModule:
+        "eth:0xE3B83f79Fbf01B25659f8A814945aB82186A8AD0"
      values.contractId:
+        "0xad2ae48b4d93c587cd1f0f8f269b84f57dbe98bbe5c61c4b6d324e6a667b3625"
      values.governance:
+        "eth:0xfDF36A30070ea0241d69052ea85ff44Ad0476a66"
      values.implementation:
+        "eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098"
      values.mintLimiter:
+        "eth:0xCC940AE49C78F20E3F13F3cF37e996b98Ac3EC68"
      values.tokenDeployer:
+        "eth:0xb28478319B64f8D47e19A120209A211D902F8b8f"
      implementationNames.eth:0x99B5FA03a5ea4315725c43346e55a6A6fbd94098:
+        "AxelarGateway"
    }
```

```diff
+   Status: CREATED
    contract TokenDeployer (eth:0xb28478319B64f8D47e19A120209A211D902F8b8f) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract Multisig (eth:0xCC940AE49C78F20E3F13F3cF37e996b98Ac3EC68) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract AxelarAuthWeighted (eth:0xE3B83f79Fbf01B25659f8A814945aB82186A8AD0) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract InterchainGovernance (eth:0xfDF36A30070ea0241d69052ea85ff44Ad0476a66) [N/A]
    +++ description: None
```

Generated with discovered.json: 0x427e7da706a8acd67634073de38cb84a75fc8422

# Diff at Mon, 14 Dec 2026 17:52:59 GMT:

- id: 4fba27ce
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1772614819
- current timestamp: 1772614819

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract AxelarGatewayProxyMultisig (eth:0x4F4495243837681061C4743b74B3eEdf548D56A5) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract RootAxelarBridgeAdaptor (eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x4F4495243837681061C4743b74B3eEdf548D56A5","eth:0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"]
    }
```

```diff
    contract ChildERC20 (eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) [N/A] {
    +++ description: None
      values.$bytecodeAddresses:
+        ["eth:0x616374696F6e2875696e74323536206e6F6e6365"]
    }
```

```diff
    contract Bridge (eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0x3D602d80600A3D3981F3363d3d373d3D3D363d73","eth:0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"]
    }
```

```diff
    contract OwnerMultisig (eth:0xD2C37fC6fD89563187f3679304975655e448D192) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ProxyAdmin (eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

Generated with discovered.json: 0xdb214503fccd4cd4e4778360fedf424aa102db37

# Diff at Mon, 07 Dec 2026 10:10:58 GMT:

- id: f31bb945
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1772614819
- current timestamp: 1772614819

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract ChildERC20 (eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) [N/A] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract OwnerMultisig (eth:0xD2C37fC6fD89563187f3679304975655e448D192) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x471e8f1166827c752149c7365b67b0c4c9ab133d

# Diff at Tue, 03 Nov 2026 11:23:05 GMT:

- id: ca9decd3
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@fc159c853c5f8d531c99eea56f0d0e8595b6625f block: 1772614819
- current timestamp: 1772614819

## Description

Flattener now keeps contracts whose bytecode is read with type(C).creationCode instead of turning them into interfaces. Only source hashes and flat files change.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract AxelarGatewayProxyMultisig (eth:0x4F4495243837681061C4743b74B3eEdf548D56A5) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x59e958a0783ea169acb1f9451299a6eeecdfa1db1257cafe5c948a919117c2fc"
+        "0x822a5c606e9714df1be7958cc596ec9a0032cdf3678cb174f99339501ec7889e"
    }
```

Generated with discovered.json: 0x592b8afa42693c331b3b14873425aafc148e6bb4

# Diff at Fri, 16 Oct 2026 05:36:50 GMT:

- id: 0c33a57a
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1772614819
- current timestamp: 1772614819

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x52fba9ef0fea83d19622e1dc4e86d987a7b6b8d0

# Diff at Wed, 23 Sep 2026 05:46:54 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1772614819
- current timestamp: 1772614819

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x4869cd7f664ee215f0daf5c19814c0593a37f06b

# Diff at Mon, 21 Sep 2026 11:24:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1772614819
- current timestamp: 1772614819

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x1c288284739baae67575531924a3d69e1ca7b708

# Diff at Fri, 18 Sep 2026 10:24:50 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1772614819
- current timestamp: 1772614819

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract ProxyAdmin (eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x1e807313e89657ddca434667e7af939eea4ba328

# Diff at Fri, 08 May 2026 07:51:25 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1772614819
- current timestamp: 1772614819

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract AxelarGatewayProxyMultisig (eth:0x4F4495243837681061C4743b74B3eEdf548D56A5) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xe65732e356e64373f949ce1e543c2af7a89f91a8e3e8337cf9b83a3cd6ae9082"
+        "0x59e958a0783ea169acb1f9451299a6eeecdfa1db1257cafe5c948a919117c2fc"
    }
```

```diff
    contract RootAxelarBridgeAdaptor (eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x3bbb1bbee722c566a76a1dbd006c8014bc97e10583a6ff7cc69a72725948746e"
+        "0xe498a176e6620285eb1bc16ee6ba312e3b318fa19456b75c7ca16b7ad8c5831e"
    }
```

```diff
    contract ChildERC20 (eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x444c835c000c2401ad8e7d4d0a67fe0a11cf78d3eccdb105ed7c591296c4cf30"
+        "0x1ed7a6c9cd91cbe088228ad6f80aeef0cff6e6e6e5fa1755de007712dd18dc2d"
    }
```

```diff
    contract Bridge (eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0xe3da0044c1cc2966f6a45573c47d38d8a1b647879b25570db9b2b8c6efe43e45"
+        "0x8006c5cd43a5c9e33abab127731da890af58bc4dc1e9c8281bc6b4b033ab44c1"
    }
```

```diff
    contract OwnerMultisig (eth:0xD2C37fC6fD89563187f3679304975655e448D192) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

Generated with discovered.json: 0x6de4a720fb95d6c117798e14e7a3f533be6ef0fe

# Diff at Tue, 05 May 2026 10:22:15 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1772614819
- current timestamp: 1772614819

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1772614819 (main branch discovery), not current.

```diff
    contract AxelarGatewayProxyMultisig (eth:0x4F4495243837681061C4743b74B3eEdf548D56A5) {
    +++ description: None
      deployerAddress:
+        "eth:0xA57ADCE1d2fE72949E4308867D894CD7E7DE0ef2"
    }
```

```diff
    contract RootAxelarBridgeAdaptor (eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      deployerAddress:
+        "eth:0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
    }
```

```diff
    contract ChildERC20 (eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) {
    +++ description: None
      deployerAddress:
+        "eth:0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
    }
```

```diff
    contract Bridge (eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      deployerAddress:
+        "eth:0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
    }
```

```diff
    contract OwnerMultisig (eth:0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      deployerAddress:
+        "eth:0x5F1A23A3baB949D7264AfA4E6fbfEB245685E6B5"
    }
```

```diff
    contract ProxyAdmin (eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      deployerAddress:
+        "eth:0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
    }
```

Generated with discovered.json: 0xa893b13f43a5921361d55533ef455acfed20fe61

# Diff at Wed, 04 Mar 2026 09:01:27 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6a30ad0d296eab5cfae7df5ce6dbeea89f168dc4 block: 1741355351
- current timestamp: 1772614819

## Description

ms member change.

## Watched changes

```diff
    contract OwnerMultisig (eth:0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      values.$members.5:
-        "eth:0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB"
+        "eth:0x94e97260182B9537822687Dd3c301225c6f87a5e"
    }
```

Generated with discovered.json: 0x8e33f6da3bcf70b3b71d2d8598bf9c9cdfab7d04

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x8c2f3640955f98beed8cad1743a73bd648ec44b2

# Diff at Mon, 14 Jul 2025 12:45:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 21995404
- current block number: 21995404

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995404 (main branch discovery), not current.

```diff
    EOA  (0x000000000000000000000000000000000000007B) {
    +++ description: None
      address:
-        "0x000000000000000000000000000000000000007B"
+        "eth:0x000000000000000000000000000000000000007B"
    }
```

```diff
    EOA  (0x0000000000000000000000000000000000000Eee) {
    +++ description: None
      address:
-        "0x0000000000000000000000000000000000000Eee"
+        "eth:0x0000000000000000000000000000000000000Eee"
    }
```

```diff
    EOA  (0x0000000000000000000000000000000000000FfF) {
    +++ description: None
      address:
-        "0x0000000000000000000000000000000000000FfF"
+        "eth:0x0000000000000000000000000000000000000FfF"
    }
```

```diff
    EOA  (0x296A19A4e87F5824DBE8DEd53415A4704538bB30) {
    +++ description: None
      address:
-        "0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
+        "eth:0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
    }
```

```diff
    EOA  (0x37AC4a9Bf184aa1130016525631f3Daec11f7b26) {
    +++ description: None
      address:
-        "0x37AC4a9Bf184aa1130016525631f3Daec11f7b26"
+        "eth:0x37AC4a9Bf184aa1130016525631f3Daec11f7b26"
    }
```

```diff
    EOA  (0x3d395f623D8954d71132F5caC10778CA275806e0) {
    +++ description: None
      address:
-        "0x3d395f623D8954d71132F5caC10778CA275806e0"
+        "eth:0x3d395f623D8954d71132F5caC10778CA275806e0"
    }
```

```diff
    contract AxelarGatewayProxyMultisig (0x4F4495243837681061C4743b74B3eEdf548D56A5) {
    +++ description: None
      address:
-        "0x4F4495243837681061C4743b74B3eEdf548D56A5"
+        "eth:0x4F4495243837681061C4743b74B3eEdf548D56A5"
      implementationNames.0x4F4495243837681061C4743b74B3eEdf548D56A5:
-        "AxelarGatewayProxyMultisig"
      implementationNames.eth:0x4F4495243837681061C4743b74B3eEdf548D56A5:
+        "AxelarGatewayProxyMultisig"
    }
```

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      address:
-        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
+        "eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      values.$admin:
-        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
      values.$implementation:
-        "0xE2E91C1Ae2873720C3b975a8034e887A35323345"
+        "eth:0xE2E91C1Ae2873720C3b975a8034e887A35323345"
      values.$pastUpgrades.0.2.0:
-        "0xE2E91C1Ae2873720C3b975a8034e887A35323345"
+        "eth:0xE2E91C1Ae2873720C3b975a8034e887A35323345"
      values.accessControl.DEFAULT_ADMIN_ROLE.members.0:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
+        "eth:0xD2C37fC6fD89563187f3679304975655e448D192"
      values.accessControl.0x77eacfcb6207f26b72edc4f15c48e5518843e7e98ccfd7e0d6c16f92ed1fef8d.members.0:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
+        "eth:0xD2C37fC6fD89563187f3679304975655e448D192"
      values.accessControl.0x2b5bda39c23731c6890b6a6f985ff1c326c66dc20aa14dc2e50fc5ec656ecc35.members.0:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
+        "eth:0xD2C37fC6fD89563187f3679304975655e448D192"
      values.accessControl.0x28a0840e09502c63ed1e83b95421995a3ea654657390bb15ac27b2b85aef53b2.members.0:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
+        "eth:0xD2C37fC6fD89563187f3679304975655e448D192"
      values.childBridgeAdaptor:
-        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
+        "eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      values.gasService:
-        "0x2d5d7d31F671F86C782533cc367F14109a082712"
+        "eth:0x2d5d7d31F671F86C782533cc367F14109a082712"
      values.gateway:
-        "0x4F4495243837681061C4743b74B3eEdf548D56A5"
+        "eth:0x4F4495243837681061C4743b74B3eEdf548D56A5"
      values.initializerAddress:
-        "0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"
+        "eth:0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"
      values.rootBridge:
-        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
+        "eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      implementationNames.0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932:
-        "TransparentUpgradeableProxy"
      implementationNames.0xE2E91C1Ae2873720C3b975a8034e887A35323345:
-        "RootAxelarBridgeAdaptor"
      implementationNames.eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0xE2E91C1Ae2873720C3b975a8034e887A35323345:
+        "RootAxelarBridgeAdaptor"
    }
```

```diff
    EOA  (0x52A6c53869Ce09a731CD772f245b97A4401d3348) {
    +++ description: None
      address:
-        "0x52A6c53869Ce09a731CD772f245b97A4401d3348"
+        "eth:0x52A6c53869Ce09a731CD772f245b97A4401d3348"
    }
```

```diff
    contract ChildERC20 (0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) {
    +++ description: None
      address:
-        "0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1"
+        "eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1"
      values.bridge:
-        "0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
+        "eth:0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
      values.rootToken:
-        "0x000000000000000000000000000000000000007B"
+        "eth:0x000000000000000000000000000000000000007B"
      implementationNames.0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1:
-        "ChildERC20"
      implementationNames.eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1:
+        "ChildERC20"
    }
```

```diff
    EOA  (0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7) {
    +++ description: None
      address:
-        "0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
+        "eth:0x9EA46f553de064ac0A2418ED5f50e85E087D8Fd7"
    }
```

```diff
    EOA  (0xA28A84676E3Cec39e6F1D06CD0EEF6cAAa2F7f7b) {
    +++ description: None
      address:
-        "0xA28A84676E3Cec39e6F1D06CD0EEF6cAAa2F7f7b"
+        "eth:0xA28A84676E3Cec39e6F1D06CD0EEF6cAAa2F7f7b"
    }
```

```diff
    EOA  (0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB) {
    +++ description: None
      address:
-        "0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB"
+        "eth:0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB"
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      address:
-        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
+        "eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      values.$admin:
-        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
      values.$implementation:
-        "0x177EaFe0f1F3359375B1728dae0530a75C83E154"
+        "eth:0x177EaFe0f1F3359375B1728dae0530a75C83E154"
      values.$pastUpgrades.0.2.0:
-        "0x177EaFe0f1F3359375B1728dae0530a75C83E154"
+        "eth:0x177EaFe0f1F3359375B1728dae0530a75C83E154"
      values.childERC20Bridge:
-        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
+        "eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      values.childETHToken:
-        "0x52A6c53869Ce09a731CD772f245b97A4401d3348"
+        "eth:0x52A6c53869Ce09a731CD772f245b97A4401d3348"
      values.childTokenTemplate:
-        "0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1"
+        "eth:0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1"
      values.initializerAddress:
-        "0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"
+        "eth:0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"
      values.NATIVE_ETH:
-        "0x0000000000000000000000000000000000000Eee"
+        "eth:0x0000000000000000000000000000000000000Eee"
      values.NATIVE_IMX:
-        "0x0000000000000000000000000000000000000FfF"
+        "eth:0x0000000000000000000000000000000000000FfF"
      values.rootBridgeAdaptor:
-        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
+        "eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      values.rootIMXToken:
-        "0xF57e7e7C23978C3cAEC3C3548E3D615c346e79fF"
+        "eth:0xF57e7e7C23978C3cAEC3C3548E3D615c346e79fF"
      values.rootWETHToken:
-        "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
+        "eth:0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"
      implementationNames.0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6:
-        "TransparentUpgradeableProxy"
      implementationNames.0x177EaFe0f1F3359375B1728dae0530a75C83E154:
-        "RootERC20BridgeFlowRate"
      implementationNames.eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x177EaFe0f1F3359375B1728dae0530a75C83E154:
+        "RootERC20BridgeFlowRate"
    }
```

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      address:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
+        "eth:0xD2C37fC6fD89563187f3679304975655e448D192"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x37AC4a9Bf184aa1130016525631f3Daec11f7b26"
+        "eth:0x37AC4a9Bf184aa1130016525631f3Daec11f7b26"
      values.$members.1:
-        "0x3d395f623D8954d71132F5caC10778CA275806e0"
+        "eth:0x3d395f623D8954d71132F5caC10778CA275806e0"
      values.$members.2:
-        "0xdb6c271060571A96A62E3947E373395C89f765Ba"
+        "eth:0xdb6c271060571A96A62E3947E373395C89f765Ba"
      values.$members.3:
-        "0xA28A84676E3Cec39e6F1D06CD0EEF6cAAa2F7f7b"
+        "eth:0xA28A84676E3Cec39e6F1D06CD0EEF6cAAa2F7f7b"
      values.$members.4:
-        "0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
+        "eth:0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
      values.$members.5:
-        "0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB"
+        "eth:0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB"
      implementationNames.0xD2C37fC6fD89563187f3679304975655e448D192:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xD2C37fC6fD89563187f3679304975655e448D192:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0xdb6c271060571A96A62E3947E373395C89f765Ba) {
    +++ description: None
      address:
-        "0xdb6c271060571A96A62E3947E373395C89f765Ba"
+        "eth:0xdb6c271060571A96A62E3947E373395C89f765Ba"
    }
```

```diff
    EOA  (0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333) {
    +++ description: None
      address:
-        "0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"
+        "eth:0xdDA0d9448Ebe3eA43aFecE5Fa6401F5795c19333"
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      address:
-        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
      values.owner:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
+        "eth:0xD2C37fC6fD89563187f3679304975655e448D192"
      implementationNames.0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8:
-        "ProxyAdmin"
      implementationNames.eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8:
+        "ProxyAdmin"
    }
```

```diff
+   Status: CREATED
    contract AxelarGatewayProxyMultisig (0x4F4495243837681061C4743b74B3eEdf548D56A5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ChildERC20 (0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8)
    +++ description: None
```

Generated with discovered.json: 0x2f5cccde02c834b7ccec85f0e136bf969eda3d4a

# Diff at Fri, 04 Jul 2025 12:19:04 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 21995404
- current block number: 21995404

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995404 (main branch discovery), not current.

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "ethereum:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
      receivedPermissions.0.from:
-        "ethereum:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
+        "eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      receivedPermissions.1.via.0.address:
-        "ethereum:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
      receivedPermissions.1.from:
-        "ethereum:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
+        "eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      directlyReceivedPermissions.0.from:
-        "ethereum:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "eth:0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
+        "eth:0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      directlyReceivedPermissions.1.from:
-        "ethereum:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
+        "eth:0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
    }
```

Generated with discovered.json: 0x3c0d06c8501b07678c60d3108cf0844ad61f5351

# Diff at Fri, 23 May 2025 09:40:57 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 21995404
- current block number: 21995404

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995404 (main branch discovery), not current.

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      directlyReceivedPermissions.1.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0xd114f501790c5afea11c52df12cfcac458228d8a

# Diff at Mon, 12 May 2025 13:18:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@5e25d362b71032c18a3417a2307d6923e1b5a519 block: 21995404
- current block number: 21995404

## Description

replace medium severity everywhere.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995404 (main branch discovery), not current.

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      fieldMeta.withdrawalDelay.severity:
-        "MEDIUM"
+        "HIGH"
    }
```

Generated with discovered.json: 0x58034f3aa66aadf0630ddff0fcc9b5a3a24ca473

# Diff at Tue, 29 Apr 2025 08:19:04 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 21995404
- current block number: 21995404

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21995404 (main branch discovery), not current.

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xD2C37fC6fD89563187f3679304975655e448D192","via":[{"address":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"}]}]
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xD2C37fC6fD89563187f3679304975655e448D192","via":[{"address":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"}]}]
    }
```

Generated with discovered.json: 0x45bae0c61443fae97cfc51b4112b33e31c8f47d6

# Diff at Fri, 07 Mar 2025 13:49:22 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c5dbe2ef6b8273c834507deba40dda8a1affce55 block: 20977341
- current block number: 21995404

## Description

MS: single member change.

## Watched changes

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      values.$members.5:
-        "0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"
+        "0xb3538EDB1cD74AE43e0aD25eac6F03553657E3fB"
    }
```

Generated with discovered.json: 0x935be18fc176b80550b19d0fe8fc99bac0d75b05

# Diff at Tue, 04 Mar 2025 10:39:17 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 20977341
- current block number: 20977341

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20977341 (main branch discovery), not current.

```diff
    contract AxelarGatewayProxyMultisig (0x4F4495243837681061C4743b74B3eEdf548D56A5) {
    +++ description: None
      sinceBlock:
+        13857570
    }
```

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      sinceBlock:
+        18817837
    }
```

```diff
    contract ChildERC20 (0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) {
    +++ description: None
      sinceBlock:
+        18817824
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      sinceBlock:
+        18817832
    }
```

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      sinceBlock:
+        18816399
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      sinceBlock:
+        18817829
    }
```

Generated with discovered.json: 0x702376d7ffd74ea708030fced753dd88d32e006f

# Diff at Mon, 20 Jan 2025 11:09:36 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 20977341
- current block number: 20977341

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20977341 (main branch discovery), not current.

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xD2C37fC6fD89563187f3679304975655e448D192"
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xD2C37fC6fD89563187f3679304975655e448D192"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0xD2C37fC6fD89563187f3679304975655e448D192"
    }
```

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      receivedPermissions.1.from:
+        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      receivedPermissions.0.target:
-        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      receivedPermissions.0.from:
+        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      directlyReceivedPermissions.0.target:
-        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
      directlyReceivedPermissions.0.from:
+        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      directlyReceivedPermissions.1.target:
-        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      directlyReceivedPermissions.1.from:
+        "0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"
      directlyReceivedPermissions.0.target:
-        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
      directlyReceivedPermissions.0.from:
+        "0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"
    }
```

Generated with discovered.json: 0x6684e4d8d8f29b27ac9964bf0b6f9bc8e5792d1b

# Diff at Mon, 20 Jan 2025 09:24:52 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@82d3b5c180381f7d2d0e30406b2ac10025d0614f block: 20977341
- current block number: 20977341

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20977341 (main branch discovery), not current.

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      fieldMeta.withdrawalDelay.type:
+        "RISK_PARAMETER"
      fieldMeta.withdrawalQueueActivated.type:
+        "RISK_PARAMETER"
    }
```

Generated with discovered.json: 0x7e6442db55ead0c5549d6a7ce89ac9e53bde5f8b

# Diff at Mon, 21 Oct 2024 11:06:40 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20977341
- current block number: 20977341

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20977341 (main branch discovery), not current.

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xE2E91C1Ae2873720C3b975a8034e887A35323345"]
      values.$pastUpgrades.0.1:
-        ["0xE2E91C1Ae2873720C3b975a8034e887A35323345"]
+        "0x39c068494cbb3daa564a918bda53218f86d781976e6a8235c1c89a03dc9ec182"
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x177EaFe0f1F3359375B1728dae0530a75C83E154"]
      values.$pastUpgrades.0.1:
-        ["0x177EaFe0f1F3359375B1728dae0530a75C83E154"]
+        "0x2e14d2e7f495b17f93c4c839315cfedfd5ee28df540e6433ccc6abb0206b0775"
    }
```

Generated with discovered.json: 0x0a567d5c5a277adb982d59344253adcf0d7c0405

# Diff at Wed, 16 Oct 2024 09:51:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b6ff61526cf3d704839d0155008ae72cc9070de8 block: 20691264
- current block number: 20977341

## Description

Signer change.

## Watched changes

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      values.$members.3:
-        "0xB3669C058ddF26171Fd131D80C801AaEeb1519b8"
+        "0xA28A84676E3Cec39e6F1D06CD0EEF6cAAa2F7f7b"
    }
```

Generated with discovered.json: 0xe59c199d16c2b67bda5e774e36a718e4b7ed8028

# Diff at Mon, 14 Oct 2024 10:51:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20691264
- current block number: 20691264

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20691264 (main branch discovery), not current.

```diff
    contract AxelarGatewayProxyMultisig (0x4F4495243837681061C4743b74B3eEdf548D56A5) {
    +++ description: None
      sourceHashes:
+        ["0xe65732e356e64373f949ce1e543c2af7a89f91a8e3e8337cf9b83a3cd6ae9082"]
    }
```

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "0xD2C37fC6fD89563187f3679304975655e448D192"
      issuedPermissions.0.via.0:
+        {"address":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8","delay":0}
      sourceHashes:
+        ["0x993403059c5620e6c91110514f9f4a2f2331c55dab587699c67c19edddab92ad","0x3bbb1bbee722c566a76a1dbd006c8014bc97e10583a6ff7cc69a72725948746e"]
    }
```

```diff
    contract ChildERC20 (0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) {
    +++ description: None
      sourceHashes:
+        ["0x444c835c000c2401ad8e7d4d0a67fe0a11cf78d3eccdb105ed7c591296c4cf30"]
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"
+        "0xD2C37fC6fD89563187f3679304975655e448D192"
      issuedPermissions.0.via.0:
+        {"address":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8","delay":0}
      sourceHashes:
+        ["0x993403059c5620e6c91110514f9f4a2f2331c55dab587699c67c19edddab92ad","0xe3da0044c1cc2966f6a45573c47d38d8a1b647879b25570db9b2b8c6efe43e45"]
    }
```

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932","via":[{"address":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"}]},{"permission":"upgrade","target":"0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6","via":[{"address":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"}]}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8"}]
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"},{"permission":"upgrade","target":"0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"}]
      template:
+        "global/ProxyAdmin"
      sourceHashes:
+        ["0x68f689a23d3badd91255602a1eb13d4789baedc16d904c3103244642fc78ca8f"]
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932"},{"permission":"upgrade","target":"0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"}]
    }
```

Generated with discovered.json: 0x57162fd7b7d46fb42f4ddab8de5ff97039d0ecc5

# Diff at Tue, 01 Oct 2024 10:51:37 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20691264
- current block number: 20691264

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20691264 (main branch discovery), not current.

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-12-19T05:10:23.000Z",["0xE2E91C1Ae2873720C3b975a8034e887A35323345"]]]
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-12-19T05:09:23.000Z",["0x177EaFe0f1F3359375B1728dae0530a75C83E154"]]]
    }
```

Generated with discovered.json: 0x2f37a47969364befbfa09088d484ced2840f3d27

# Diff at Fri, 06 Sep 2024 11:30:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08a747098d22564c3a0b869c0a20851bf283bd07 block: 20491123
- current block number: 20691264

## Description

One signer removed.

## Watched changes

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      values.$members.6:
-        "0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"
      values.$members.5:
-        "0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
+        "0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"
      values.$members.4:
-        "0xB3669C058ddF26171Fd131D80C801AaEeb1519b8"
+        "0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
      values.$members.3:
-        "0xdb6c271060571A96A62E3947E373395C89f765Ba"
+        "0xB3669C058ddF26171Fd131D80C801AaEeb1519b8"
      values.$members.2:
-        "0x5F1A23A3baB949D7264AfA4E6fbfEB245685E6B5"
+        "0xdb6c271060571A96A62E3947E373395C89f765Ba"
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "4 of 6 (67%)"
    }
```

Generated with discovered.json: 0x8b9c640015dea885190fc1c5ff08d944dbc15902

# Diff at Fri, 30 Aug 2024 07:53:09 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20491123
- current block number: 20491123

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20491123 (main branch discovery), not current.

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xd7a8d47fe04471712dceff60477b77e901ff2530

# Diff at Fri, 23 Aug 2024 09:52:35 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20491123
- current block number: 20491123

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20491123 (main branch discovery), not current.

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xaeee44682470a79377c17b1cb73c8b3f04ba252d

# Diff at Wed, 21 Aug 2024 10:03:21 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20491123
- current block number: 20491123

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20491123 (main branch discovery), not current.

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8","via":[]}]
    }
```

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8","via":[]}]
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932","0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932","via":[]},{"permission":"upgrade","target":"0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6","via":[]}]
    }
```

Generated with discovered.json: 0x651d883c58d2d23fc5a51f18ca4a42c5bc97f824

# Diff at Fri, 09 Aug 2024 12:46:43 GMT:

- chain: ethereum
- author: vincfurc (<10850139+vincfurc@users.noreply.github.com>)
- comparing to: main@55033526285d11b30f44e7cea5874c4f4d65ed80 block: 20017490
- current block number: 20491123

## Description

Two new members added to OwnerMultisig and threshold changed to 4.

## Watched changes

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      values.$members.6:
+        "0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"
      values.$members.5:
+        "0x296A19A4e87F5824DBE8DEd53415A4704538bB30"
      values.$members.4:
-        "0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"
+        "0xB3669C058ddF26171Fd131D80C801AaEeb1519b8"
      values.$members.3:
-        "0x5C40EC9b11673925405ac132d248973a2b9d5cD4"
+        "0xdb6c271060571A96A62E3947E373395C89f765Ba"
      values.$members.2:
-        "0xdAeDdFC3D4f10650E22939e6992349127C3F8C36"
+        "0x5F1A23A3baB949D7264AfA4E6fbfEB245685E6B5"
      values.$members.1:
-        "0x869896ac62ADc693322F461ded2fe4452bA74Ac3"
+        "0x3d395f623D8954d71132F5caC10778CA275806e0"
      values.$members.0:
-        "0x5F1A23A3baB949D7264AfA4E6fbfEB245685E6B5"
+        "0x37AC4a9Bf184aa1130016525631f3Daec11f7b26"
      values.$threshold:
-        2
+        4
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "4 of 7 (57%)"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20017490 (main branch discovery), not current.

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      values.$multisigThreshold:
-        "2 of 5 (40%)"
      values.getOwners:
-        ["0x5F1A23A3baB949D7264AfA4E6fbfEB245685E6B5","0x869896ac62ADc693322F461ded2fe4452bA74Ac3","0xdAeDdFC3D4f10650E22939e6992349127C3F8C36","0x5C40EC9b11673925405ac132d248973a2b9d5cD4","0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x5F1A23A3baB949D7264AfA4E6fbfEB245685E6B5","0x869896ac62ADc693322F461ded2fe4452bA74Ac3","0xdAeDdFC3D4f10650E22939e6992349127C3F8C36","0x5C40EC9b11673925405ac132d248973a2b9d5cD4","0xbD8Dc294478ec4dAd9f1b4596bf275f4d0309817"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 5 (40%)"
    }
```

```diff
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932","0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"]
      assignedPermissions.upgrade:
+        ["0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932","0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"]
    }
```

Generated with discovered.json: 0xbe66c42100b192b9fe49446658eb9a038aec2906

# Diff at Tue, 30 Jul 2024 11:12:05 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 20017490
- current block number: 20017490

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20017490 (main branch discovery), not current.

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
      fieldMeta:
+        {"withdrawalDelay":{"severity":"MEDIUM","description":"Delay in seconds of any withdrawals submitted after the withdrawal queue is activated."},"withdrawalQueueActivated":{"severity":"LOW","description":"If true, the withdrawal queue is activated and any withdrawals are delayed for a duration defined by withdrawalDelay. It can be manually activated or automatically triggered by the FlowRate mechanism."}}
    }
```

Generated with discovered.json: 0xbff143ccc78a2ae0361e6da5156907a0666680fe

# Diff at Tue, 04 Jun 2024 09:13:43 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@35cc9bbe2a9c9163e503882bcb76877c4909bbc9 block: 19976259
- current block number: 20017490

## Description

Added the accesscontrol of the AxelarBridgeAdaptor to discovery, but this changes nothing as the Multisig that is in the permissions section has full control. (as before)

Edit: removed the AxelarGasService contract from this discovery since it is shared infrastructure of the Axelar bridge on Ethereum. (unlike the Adaptor)

The AxelarGasService contract is upgraded, adding L2 gas estimator functions.

### AxelarGasService

The function `updateGasInfo()` is added, allowing a permissioned 'gas price oracle' to update the gas price for destination L2s.
The new `payGas()` function then allows bridgers to pre-pay the gas for arbitrary contract calls at the destination.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19976259 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract AxelarGasService (0x2d5d7d31F671F86C782533cc367F14109a082712)
    +++ description: None
```

```diff
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xD2C37fC6fD89563187f3679304975655e448D192"]},"0x77eacfcb6207f26b72edc4f15c48e5518843e7e98ccfd7e0d6c16f92ed1fef8d":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xD2C37fC6fD89563187f3679304975655e448D192"]},"0x2b5bda39c23731c6890b6a6f985ff1c326c66dc20aa14dc2e50fc5ec656ecc35":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xD2C37fC6fD89563187f3679304975655e448D192"]},"0x28a0840e09502c63ed1e83b95421995a3ea654657390bb15ac27b2b85aef53b2":{"adminRole":"DEFAULT_ADMIN_ROLE","members":["0xD2C37fC6fD89563187f3679304975655e448D192"]}}
    }
```

```diff
-   Status: DELETED
    contract Operators (0x7DdB2d76b80B0AA19bDEa48EB1301182F4CeefbC)
    +++ description: None
```

Generated with discovered.json: 0x6890d0d61e53889a889b7b86778403a6408d5a49

# Diff at Wed, 29 May 2024 14:58:14 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@d0877009edde2713b2b4f20a593b40156f5de045 block: 19531603
- current block number: 19976259

## Description

Config related: Owner is upgrade admin.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19531603 (main branch discovery), not current.

```diff
    contract AxelarGasService (0x2d5d7d31F671F86C782533cc367F14109a082712) {
    +++ description: None
      upgradeability.admin:
-        "0x0000000000000000000000000000000000000000"
+        "0x6f24A47Fc8AE5441Eb47EFfC3665e70e69Ac3F05"
    }
```

Generated with discovered.json: 0x738db2dd660800d0d4677bb76f9739d2c25bd55a

# Diff at Thu, 28 Mar 2024 09:05:42 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@867de6120241d47b66bf76f83c490408eb3595b0 block: 19468251
- current block number: 19531603

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19468251 (main branch discovery), not current.

```diff
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    +++ description: None
      upgradeability.threshold:
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0x2535ef632d848e630a8cb963806d8bd0a005df36

# Diff at Mon, 18 Mar 2024 07:41:50 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@6554807e96aa5206aec95eab7b2ae23cf107941b block: 19439872
- current block number: 19460262

## Description

Withdrawal queue disabled. The queue gets triggered more and more often by 'large' withdrawals.

## Watched changes

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
+++ description: If true, the withdrawal queue is activated and any withdrawals are delayed for a duration defined by withdrawalDelay. It can be manually activated or automatically triggered by the FlowRate mechanism.
+++ type: RISK_PARAMETER
+++ severity: LOW
      values.withdrawalQueueActivated:
-        true
+        false
    }
```

Generated with discovered.json: 0xcba4559c3490aac950c853627fe016a9837d784a

# Diff at Fri, 15 Mar 2024 10:53:09 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@6a294996c13c1a3ad00c7c4d72e651e8fbd4fa1c block: 19431934
- current block number: 19439872

## Description

Will be active for 24h for all withdrawals.

## Watched changes

```diff
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    +++ description: None
+++ description: If true, the withdrawal queue is activated and any withdrawals are delayed for a duration defined by withdrawalDelay. It can be manually activated or automatically triggered by the FlowRate mechanism.
+++ type: RISK_PARAMETER
+++ severity: MEDIUM
      values.withdrawalQueueActivated:
-        false
+        true
    }
```

Generated with discovered.json: 0x7ef088f542869071a0bbceb84a19be2a8d1c3b56

# Diff at Wed, 07 Feb 2024 10:24:15 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 19175701

## Description

Update discovery to include the multisig threshold.

## Initial discovery

```diff
+   Status: CREATED
    contract AxelarGasService (0x2d5d7d31F671F86C782533cc367F14109a082712) {
    }
```

```diff
+   Status: CREATED
    contract AxelarGatewayProxyMultisig (0x4F4495243837681061C4743b74B3eEdf548D56A5) {
    }
```

```diff
+   Status: CREATED
    contract RootAxelarBridgeAdaptor (0x4f49B53928A71E553bB1B0F66a5BcB54Fd4E8932) {
    }
```

```diff
+   Status: CREATED
    contract Operators (0x7DdB2d76b80B0AA19bDEa48EB1301182F4CeefbC) {
    }
```

```diff
+   Status: CREATED
    contract ChildERC20 (0x8804A8aA1F18f23aE8A456dD73806FdA3219FaD1) {
    }
```

```diff
+   Status: CREATED
    contract Bridge (0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6) {
    }
```

```diff
+   Status: CREATED
    contract OwnerMultisig (0xD2C37fC6fD89563187f3679304975655e448D192) {
    }
```

```diff
+   Status: CREATED
    contract ProxyAdmin (0xdE2BCd3F0297d29c25e83228E5A33C0b43b51Ec8) {
    }
```

