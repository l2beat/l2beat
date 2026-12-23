Generated with discovered.json: 0x9006b58c00ca62c517746d083d1cc823ee5380d3

# Diff at Mon, 14 Dec 2026 17:53:28 GMT:

- id: 8ca717ad
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1753687799
- current timestamp: 1753687799

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract ArbitrumOwner (arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "arb1:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract ArbitrumL1ERC20Bridge (arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract ArbitrumzkLink (arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract BaseL2Gateway (base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract BaseL1ERC20Bridge (base:0x80d12A78EfE7604F00ed07aB2f16F643301674D5) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract BasezkLink (base:0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract BaseOwner (base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "base:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract BlastzkLink (blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract BlastL2Gateway (blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract BlastOwner (blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "blastmainnet:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract BlastL1ERC20Bridge (blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract Arbitrator (eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x496E76616c69642073656e64206d736720666565","eth:0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"]
    }
```

```diff
    contract ArbitrumL1Gateway (eth:0x273D59aed2d793167c162E64b9162154B07583C0) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x4Dbd4fc535Ac27206064B68FfCf827b0A60BAB3f","eth:0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"]
    }
```

```diff
    contract EthereumProxyAdmin (eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) [global/ProxyAdmin] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
    }
```

```diff
    contract BlastL1Gateway (eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x01334Df58feE28db184ae9D11467F38F7437FD80","eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"]
    }
```

```diff
    contract BaseL1Gateway (eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518","eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"]
    }
```

```diff
    contract EthereumzkLink (eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x14185D5cD8589B194e881b9BDD081C185D5cd959","eth:0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"]
    }
```

```diff
    contract MantaL1Gateway (eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x635ba609680c55C3bDd0B3627b4c5dB21b13c310","eth:0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"]
    }
```

```diff
    contract OptimismL1Gateway (eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x25ace71c97B33Cc4729CF772ae268934F7ab5fA1","eth:0x2e8AD1434663b209EE59eF1a6612114239F4a190"]
    }
```

```diff
    contract LineaL1Gateway (eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0xD2ED3FA35be899fe850075946Fc7320bB4c18C29","eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"]
    }
```

```diff
    contract EthereumL1Gateway (eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf","eth:0x65c7B3E1B877131986247B49474834b0347eF332"]
    }
```

```diff
    contract ScrollL1Gateway (eth:0x986c905087a663db3C81ad319b94c1E9dd388e92) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x6774Bcbd5ceCeF1336b5300fb5186a12DDD8b367","eth:0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"]
    }
```

```diff
    contract EthereumL1ERC20Bridge (eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"]
    }
```

```diff
    contract EthereumOwner (eth:0xdb4D755E3b8735314147b9bB146327C269701E2D) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MantleL1Gateway (eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x676A795fe6E43C17c668de16730c3F690FEB7120","eth:0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"]
    }
```

```diff
    contract EraL1Gateway (eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
      values.$bytecodeAddresses:
+        ["eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","eth:0x32400084C286CF3E17e7B677ea9583e60a000324","eth:0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"]
    }
```

```diff
    contract LineaOwner (linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "linea:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract LineaL1ERC20Bridge (linea:0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract LineaL2Gateway (linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract MantaL1ERC20Bridge (manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract MantaOwner (manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "manta:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MantazkLink (manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract MantaL2Gateway (manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract MantleOwner (mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "mantle:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract MantleL1ERC20Bridge (mantle:0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract MantlezkLink (mantle:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract MantleL2Gateway (mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract OptimismOwner (oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "oeth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract OptimismzkLink (oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract OptimismL1ERC20Bridge (oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract OptimismL2Gateway (oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract ScrollzkLink (scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract ScrollL1ERC20Bridge (scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract ScrollL2Gateway (scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract ScrollOwner (scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "scr:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract EraOwner (zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "zksync:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract EraL1ERC20Bridge (zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) [N/A] {
    +++ description: None
      values.$adminProvenance:
+        "slot"
    }
```

```diff
    contract ErazkLink (zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) [zklinknova/secondaryZkLink] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

```diff
    contract EraL2Gateway (zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535) [zklinknova/secondaryGateway] {
    +++ description: None
      values.$adminProvenance:
+        "ownerFallback"
    }
```

Generated with discovered.json: 0x01f181f47126a43806e0df5ab3daf638fb98cb1b

# Diff at Tue, 20 Oct 2026 11:00:16 GMT:

- id: 14e0bcba
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@bea09ad019b915aab11cbc66c4845cbfca1ee6fd block: 1753687799
- current timestamp: 1753687799

## Description

Format cross-chain counterpart addresses with the chain they live on

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "arb1:0x273D59aed2d793167c162E64b9162154B07583C0"
+        "eth:0x273D59aed2d793167c162E64b9162154B07583C0"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract BaseL2Gateway (base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "base:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
+        "eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract BlastL2Gateway (blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "blastmainnet:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
+        "eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract ArbitrumL1Gateway (eth:0x273D59aed2d793167c162E64b9162154B07583C0) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"arb1"}}]
    }
```

```diff
    contract BlastL1Gateway (eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0x3f64e2e09732969813904a8473074CFADeE66AF1"
+        "blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"blastmainnet"}}]
    }
```

```diff
    contract BaseL1Gateway (eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
+        "base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"base"}}]
    }
```

```diff
    contract MantaL1Gateway (eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"manta"}}]
    }
```

```diff
    contract OptimismL1Gateway (eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
+        "oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"oeth"}}]
    }
```

```diff
    contract LineaL1Gateway (eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
+        "linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"linea"}}]
    }
```

```diff
    contract EthereumL1Gateway (eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c) [zklinknova/secondaryGateway] {
    +++ description: None
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract ScrollL1Gateway (eth:0x986c905087a663db3C81ad319b94c1E9dd388e92) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"scr"}}]
    }
```

```diff
    contract MantleL1Gateway (eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"mantle"}}]
    }
```

```diff
    contract EraL1Gateway (eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "eth:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535"
+        "zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"zksync"}}]
    }
```

```diff
    contract LineazkLink (linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) [N/A] {
    +++ description: None
      unverified:
-        true
      implementationNames.linea:0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488:
-        ""
+        "ExecutorFacet"
      sourceHashes:
+        ["0xcd2dee9d49d75aa37138514c1f32d29c60222002963e0c0a7e1a815dff00444f","0xfc65b0963e8af57358265f3b7746471ab4fdb1e0fc721734f734e445e47b427a"]
    }
```

```diff
    contract LineaL2Gateway (linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "linea:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
+        "eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract MantaL2Gateway (manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "manta:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
+        "eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract MantleL2Gateway (mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "mantle:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract OptimismL2Gateway (oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "oeth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
+        "eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract ScrollL2Gateway (scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "scr:0x986c905087a663db3C81ad319b94c1E9dd388e92"
+        "eth:0x986c905087a663db3C81ad319b94c1E9dd388e92"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

```diff
    contract EraL2Gateway (zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535) [zklinknova/secondaryGateway] {
    +++ description: None
      values.getRemoteGateway:
-        "zksync:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
+        "eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      usedTypes:
+        [{"typeCaster":"ChainPrefix","arg":{"prefix":"eth"}}]
    }
```

Generated with discovered.json: 0xb3f61103b218411c2be95d1e14cd981cf1af5e88

# Diff at Fri, 16 Oct 2026 05:36:55 GMT:

- id: bfd718f5
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1753687799
- current timestamp: 1753687799

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract BaseProxyAdmin (base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract BlastProxyAdmin (blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract EthereumProxyAdmin (eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract MantaProxyAdmin (manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract MantleProxyAdmin (mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract OptimismProxyAdmin (oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract ScrollProxyAdmin (scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

```diff
    contract EraProxyAdmin (zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0xaad4a401c8706e3af2bc1c3596bf792a0f2b1392

# Diff at Wed, 23 Sep 2026 05:50:44 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1753687799
- current timestamp: 1753687799

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract BaseProxyAdmin (base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract BlastProxyAdmin (blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract EthereumProxyAdmin (eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MantaProxyAdmin (manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MantleProxyAdmin (mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismProxyAdmin (oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ScrollProxyAdmin (scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract EraProxyAdmin (zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
-        {"addressManager":{"severity":"HIGH"},"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x9e601207e2fb3d7aff2e10ebc7d1693668168acd

# Diff at Mon, 21 Sep 2026 11:24:09 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1753687799
- current timestamp: 1753687799

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract BaseProxyAdmin (base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract BlastProxyAdmin (blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract EthereumProxyAdmin (eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract LineazkLink (linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) [N/A] {
    +++ description: None
      values.FORWARD_REQUEST_TYPE_HASH:
+        "0xe0aaca1722ef50bb0c9b032e5b16ce2b79fa9f23638835456b27fd6894f8292c"
      implementationNames.linea:0x6a91814E3481967Ea350398cf748aB845DF43c05:
-        ""
+        "AdminFacet"
      implementationNames.linea:0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e:
-        ""
+        "MailboxFacet"
    }
```

```diff
    contract MantaProxyAdmin (manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract MantleProxyAdmin (mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract OptimismProxyAdmin (oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract ScrollProxyAdmin (scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

```diff
    contract EraProxyAdmin (zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta.addressManager:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xe79b3e1e04d6cc0602dc740ca87d8ef28f6e2fed

# Diff at Fri, 18 Sep 2026 10:24:59 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1753687799
- current timestamp: 1753687799

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract BaseProxyAdmin (base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract BlastProxyAdmin (blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract EthereumProxyAdmin (eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MantaProxyAdmin (manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract MantleProxyAdmin (mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract OptimismProxyAdmin (oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract ScrollProxyAdmin (scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

```diff
    contract EraProxyAdmin (zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) [global/ProxyAdmin] {
    +++ description: None
      fieldMeta:
+        {"owner":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x7a6a4376cca92e810f8ca2fc90dec3fcee3f6df5

# Diff at Fri, 12 Jun 2026 10:31:31 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6a183e6009109d4e62087499f44eca4aceea9086 block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    EOA  (base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      eoaWithUpgradePermissions:
+        true
    }
```

```diff
    EOA  (eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      eoaWithUpgradePermissions:
+        true
    }
```

```diff
    EOA  (oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      eoaWithUpgradePermissions:
+        true
    }
```

Generated with discovered.json: 0xc5bad0cd4982c3101ab5036eaad22e81331f1512

# Diff at Fri, 15 May 2026 12:37:18 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1753687799
- current timestamp: 1753687799

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ScrollOwner (scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) [GnosisSafe] {
    +++ description: None
      sourceHashes.0:
-        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
+        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
      implementationNames.scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77:
-        "GnosisSafeL2"
+        "GnosisSafeProxy"
    }
```

Generated with discovered.json: 0x0e6d5884e45832eebdb25818b6fce190628ff986

# Diff at Fri, 08 May 2026 07:52:54 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1753687799
- current timestamp: 1753687799

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x92d18063ee33accb564a80045a642ccab59919fc97ffb5f4a4849874239d7bc0"
+        "0x05f41bafb0b0ddec3d9cc38cde1566548e2be76855839c001335ac75954d775d"
    }
```

```diff
    contract ArbitrumOwner (arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract ArbitrumL1ERC20Bridge (arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract ArbitrumzkLink (arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract BaseL2Gateway (base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x650e6121058aa74419a8d997f6cf169c5bb82b7e6302193672de5f10c1c1e561"
+        "0x203cb1c4a589ccec0b4a6b1db073cff1bf125cfe423111d8bbf66aa641fbd3c3"
    }
```

```diff
    contract BaseL1ERC20Bridge (base:0x80d12A78EfE7604F00ed07aB2f16F643301674D5) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract BasezkLink (base:0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract BaseOwner (base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract BlastzkLink (blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract BlastL2Gateway (blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x54984eed0ba905283811bcd69e63428602cc4c290c8eed30fc28011383549ff2"
+        "0xa6f74e73041f17918a28cbf8539229c36823ee1b0b4ac6d06d605c6ffab4b1b3"
    }
```

```diff
    contract BlastOwner (blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract BlastL1ERC20Bridge (blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract Arbitrator (eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xff7b9bda4ccb0ae0e1775f82206c54ef89c794f6b4ffa42edbb65996bf7d0e8c"
+        "0xf6400e0c02bc34451a6c1894ec98ff6207a86224805bc4d5cd3694899ddd0c63"
    }
```

```diff
    contract ArbitrumL1Gateway (eth:0x273D59aed2d793167c162E64b9162154B07583C0) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9158bf76b126cdaa6a8fe310085a77d400ab2458c21f79e637846d8bc3cc2a13"
+        "0x6e4a4073d413a623b7bd3465ecbf3a23efd55e86f478e6bde3f1aa51e6b74294"
    }
```

```diff
    contract BlastL1Gateway (eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xc39118a9cebca411d42cb5759e7387270a0a8472860288b0e01aa3235777afe5"
+        "0x5dc63c95ce93d7ac175b61834b7411e49e976a9d344a7884f64f92a0e9bda744"
    }
```

```diff
    contract BaseL1Gateway (eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9487f6c6e032e98bef376a27f09d5a3e8c83a059eaf6d8b092c80138cb37459f"
+        "0xbebda23695697e81503840056106c565dd9a0c9884980a96cff5ba3bdecc74ad"
    }
```

```diff
    contract EthereumzkLink (eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract MantaL1Gateway (eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xb3ae8d5bec68fa0994192ecdc4f2ad4126bb1ef22051378f5b605d59193955e4"
+        "0x9b65803e562ba8c4e2f362a0666690c8e5e777458db2809055a9a810f25750eb"
    }
```

```diff
    contract OptimismL1Gateway (eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9487f6c6e032e98bef376a27f09d5a3e8c83a059eaf6d8b092c80138cb37459f"
+        "0xbebda23695697e81503840056106c565dd9a0c9884980a96cff5ba3bdecc74ad"
    }
```

```diff
    contract LineaL1Gateway (eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x7f9e12d70f78945c6ea417774b5faf2e0a78ed4fbbdcaec591bf123428f28197"
+        "0x2e8636f7784e4f2d33d32f5f6b9c21169c305262c225c9706c093728bfc57228"
    }
```

```diff
    contract EthereumL1Gateway (eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x6f5cdba451da8c1759148644f4daf8344ed2853d765413e18cd2fcf662f4694a"
+        "0xe6ffb915b8c2c5406c8d72162a0edd46255f145821e228c0f7c49603f93f72eb"
    }
```

```diff
    contract ScrollL1Gateway (eth:0x986c905087a663db3C81ad319b94c1E9dd388e92) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x91cc3c90f1b2c05558c8c2f9575ffcc8f7cb39a023073a028d6b6abb3986d601"
+        "0x8a9a34cec905da99318c2140f97842722d52a0093245b055f0617f65afe49393"
    }
```

```diff
    contract EthereumL1ERC20Bridge (eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract EthereumOwner (eth:0xdb4D755E3b8735314147b9bB146327C269701E2D) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract MantleL1Gateway (eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xb3ae8d5bec68fa0994192ecdc4f2ad4126bb1ef22051378f5b605d59193955e4"
+        "0x9b65803e562ba8c4e2f362a0666690c8e5e777458db2809055a9a810f25750eb"
    }
```

```diff
    contract EraL1Gateway (eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x070067bfd007d5f15c96e1e404a8b9b5eab4a2616d8ea8ebeab0a22f58262461"
+        "0xe6a894ed2f785fe6796138b8b72d44ab5b11b3558e593f6522181d8946069f83"
    }
```

```diff
    contract LineaOwner (linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract ValidatorTimelock (linea:0x509ff56c152315EdeE91A2e0f059195519507e01) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x12cecfbcc6781dd4b8196aa7774f756e4f6b1ffa89386aee473d301f8b6e50a9"
+        "0x8c02abd7d6d6ab83a0fd7551279095d7b79038885ea6e4456cd598e98950cd92"
    }
```

```diff
    contract LineaL1ERC20Bridge (linea:0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0xa03991e1bce15902cbac3b622d56b1d1a7ffac18bd69a20e1b22a38a350b1246"
+        "0x074d0d1532ad3c5782c0e723f02fa54a70a418277e129b9c2674695a65788c78"
    }
```

```diff
    contract LineaL2Gateway (linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9cdec4676ceb81fecae56fb51bb2b303a5e0c13d98bb75c91e343bbe6b6d3d59"
+        "0xa0605e5a74aceabb3204d7e8828b9d3e068b1d18f97b7bab7fa9052a0e790cc4"
    }
```

```diff
    contract Governance (linea:0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x200762223206dfe40a648627db22f3403b1bdb04c59d8753a1e7525591876fda"
+        "0x8c6f9e70207e3d28fb1b1b95d14964d982278de0ac87c8a90b62543fdec7f63e"
    }
```

```diff
    contract MantaL1ERC20Bridge (manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract MantaOwner (manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract MantazkLink (manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract MantaL2Gateway (manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x54984eed0ba905283811bcd69e63428602cc4c290c8eed30fc28011383549ff2"
+        "0xa6f74e73041f17918a28cbf8539229c36823ee1b0b4ac6d06d605c6ffab4b1b3"
    }
```

```diff
    contract MantleOwner (mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract MantleL1ERC20Bridge (mantle:0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract MantlezkLink (mantle:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xce3f5eaddd62b6c043d92c0ff2cc4eed6369114f68e9d57c1b76f3d26dd29fa2"
+        "0x883c1311587ca8c9a1bd7dfbdc6cc756c1e57e6138d68d9942020d1d3077b95b"
    }
```

```diff
    contract MantleL2Gateway (mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xf74567f04dfc1337e1295ac8ee70891c3e1543ec852c2205630c0bcc4e0b6a19"
+        "0x176736cab5151b084da0fbe6c378f127442a0ffc06e823b0f4741eefa923a7df"
    }
```

```diff
    contract OptimismOwner (oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract OptimismzkLink (oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract OptimismL1ERC20Bridge (oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract OptimismL2Gateway (oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x650e6121058aa74419a8d997f6cf169c5bb82b7e6302193672de5f10c1c1e561"
+        "0x203cb1c4a589ccec0b4a6b1db073cff1bf125cfe423111d8bbf66aa641fbd3c3"
    }
```

```diff
    contract ScrollzkLink (scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0xcbd3207b9109e4f409b0253248655dee17cc83299a5e19d4d7c8bdc792b30008"
+        "0xc18029183330bee4c9182bcc1ffbfc3619e87f0bb8edcc72c37d7274430fe5cf"
    }
```

```diff
    contract ScrollL1ERC20Bridge (scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) [N/A] {
    +++ description: None
      sourceHashes.0:
-        "0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8"
+        "0x073cc256d5cffd26bf6dd662372540d3adb4fd4480c2ac6eb239afbe4263b413"
      sourceHashes.1:
-        "0xd57c5157a667afc64df8bc542f1eb01744f7d6b961e031361d442aac61b7d5a0"
+        "0xcb4dd20abe47f9c0d374d660b6c4fef7f5649e1735ddcc38e0fb52b366f82f16"
    }
```

```diff
    contract ScrollL2Gateway (scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6"
+        "0xde02724123ae8b01dee6b4dde77cdd90312292ed8de088e823b7f4ca44dff156"
      sourceHashes.1:
-        "0x3712da36508b3467318e72889e31c55c8421214be5ff058dba1d8a7cd33b4f9b"
+        "0x15392164422ad793ce776226be6341ec0bd2e740e6b2eb15e1d90e93403823a3"
    }
```

```diff
    contract ScrollOwner (scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) [GnosisSafe] {
    +++ description: None
      sourceHashes.0:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract EraOwner (zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
+        "0xf88f29d444411e68fef376c8e035ef1f39314143a7b6aff952709203095663bd"
    }
```

```diff
    contract EraL1ERC20Bridge (zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"
+        "0xc9a4af373a40654b9e7b9f03ed4938062d91c738a277459c1a5ff548e1c94bc8"
    }
```

```diff
    contract ErazkLink (zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) [zklinknova/secondaryZkLink] {
    +++ description: None
      sourceHashes.0:
-        "0xc44a84c18fe7660acbe7750e0a14401b3a0a0ad97d8c81305bd879dca88d873b"
+        "0xe38a79e097149d54c3a08cd674ba5ffe929d1e8fc3c0c6c436ab5df7efcb1858"
      sourceHashes.1:
-        "0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"
+        "0x30beca6347ba49415cb24fbebf5b9b2797b0b60431fd0d669324b3015e8adb56"
    }
```

```diff
    contract EraL2Gateway (zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535) [zklinknova/secondaryGateway] {
    +++ description: None
      sourceHashes.0:
-        "0xc44a84c18fe7660acbe7750e0a14401b3a0a0ad97d8c81305bd879dca88d873b"
+        "0xe38a79e097149d54c3a08cd674ba5ffe929d1e8fc3c0c6c436ab5df7efcb1858"
      sourceHashes.1:
-        "0xe0235f35c0fdaea3f676b1101581911d1a9b4bbc4bdbd2c76d9e93ab3da4762c"
+        "0x119e04b91c8e63c65c9cfb24741d8fd98080d11f9ccde409198f92cde1cc63c3"
    }
```

Generated with discovered.json: 0x572af8ba4b7263fe279de41b8e1b0d2e45494921

# Diff at Tue, 05 May 2026 10:24:02 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1753687799
- current timestamp: 1753687799

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      deployerAddress:
+        "arb1:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ArbitrumL2Gateway (arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      deployerAddress:
+        "arb1:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ArbitrumOwner (arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      deployerAddress:
+        "arb1:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract ArbitrumL1ERC20Bridge (arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      deployerAddress:
+        "arb1:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ArbitrumzkLink (arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      deployerAddress:
+        "arb1:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BaseL2Gateway (base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      deployerAddress:
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BaseL1ERC20Bridge (base:0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      deployerAddress:
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BaseProxyAdmin (base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      deployerAddress:
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BasezkLink (base:0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      deployerAddress:
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BaseOwner (base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      deployerAddress:
+        "base:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract BlastzkLink (blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      deployerAddress:
+        "blastmainnet:0xc0dB5ca96C7549464D79EFE38Ac19e5A22d5B050"
    }
```

```diff
    contract BlastL2Gateway (blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      deployerAddress:
+        "blastmainnet:0xc0dB5ca96C7549464D79EFE38Ac19e5A22d5B050"
    }
```

```diff
    contract BlastOwner (blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      deployerAddress:
+        "blastmainnet:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract BlastL1ERC20Bridge (blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      deployerAddress:
+        "blastmainnet:0xc0dB5ca96C7549464D79EFE38Ac19e5A22d5B050"
    }
```

```diff
    contract BlastProxyAdmin (blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      deployerAddress:
+        "blastmainnet:0xc0dB5ca96C7549464D79EFE38Ac19e5A22d5B050"
    }
```

```diff
    contract Arbitrator (eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ArbitrumL1Gateway (eth:0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EthereumProxyAdmin (eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BlastL1Gateway (eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BaseL1Gateway (eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EthereumzkLink (eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantaL1Gateway (eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract OptimismL1Gateway (eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract LineaL1Gateway (eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EthereumL1Gateway (eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ScrollL1Gateway (eth:0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EthereumL1ERC20Bridge (eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EthereumOwner (eth:0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      deployerAddress:
+        "eth:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract MantleL1Gateway (eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EraL1Gateway (eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      deployerAddress:
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract LineaOwner (linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      deployerAddress:
+        "linea:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract ValidatorTimelock (linea:0x509ff56c152315EdeE91A2e0f059195519507e01) {
    +++ description: None
      deployerAddress:
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
    }
```

```diff
    contract LineazkLink (linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      deployerAddress:
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
    }
```

```diff
    contract LineaL1ERC20Bridge (linea:0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      deployerAddress:
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
    }
```

```diff
    contract LineaL2Gateway (linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      deployerAddress:
+        "linea:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract Verifier (linea:0x902C3806A84f4e855a8746e92d7F1C9a51400458) {
    +++ description: None
      deployerAddress:
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
    }
```

```diff
    contract Governance (linea:0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      deployerAddress:
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
    }
```

```diff
    contract MantaProxyAdmin (manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      deployerAddress:
+        "manta:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantaL1ERC20Bridge (manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      deployerAddress:
+        "manta:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantaOwner (manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      deployerAddress:
+        "manta:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract MantazkLink (manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      deployerAddress:
+        "manta:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantaL2Gateway (manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      deployerAddress:
+        "manta:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantleOwner (mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      deployerAddress:
+        "mantle:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract MantleL1ERC20Bridge (mantle:0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      deployerAddress:
+        "mantle:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantlezkLink (mantle:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      deployerAddress:
+        "mantle:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantleL2Gateway (mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      deployerAddress:
+        "mantle:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract MantleProxyAdmin (mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      deployerAddress:
+        "mantle:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract OptimismOwner (oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      deployerAddress:
+        "oeth:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract OptimismzkLink (oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      deployerAddress:
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract OptimismL1ERC20Bridge (oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      deployerAddress:
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract OptimismProxyAdmin (oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      deployerAddress:
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract OptimismL2Gateway (oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      deployerAddress:
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ScrollzkLink (scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      deployerAddress:
+        "scr:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ScrollL1ERC20Bridge (scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      deployerAddress:
+        "scr:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ScrollProxyAdmin (scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      deployerAddress:
+        "scr:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ScrollL2Gateway (scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      deployerAddress:
+        "scr:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ScrollOwner (scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      deployerAddress:
+        "scr:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    contract EraOwner (zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      deployerAddress:
+        "zksync:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    contract EraL1ERC20Bridge (zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      deployerAddress:
+        "zksync:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract ErazkLink (zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      deployerAddress:
+        "zksync:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EraL2Gateway (zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535) {
    +++ description: None
      deployerAddress:
+        "zksync:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract EraProxyAdmin (zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      deployerAddress:
+        "zksync:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

Generated with discovered.json: 0x3ff268f3009e5b9803d5674fcd8170ffd26c788c

# Diff at Tue, 05 May 2026 09:27:50 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@33baeefbd652187149f13ba1f2d74d0c748bdb2d block: 1753687799
- current timestamp: 1753687799

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ScrollOwner (scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      sourceHashes.0:
-        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
+        "0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"
      implementationNames.scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77:
-        "GnosisSafeProxy"
+        "GnosisSafeL2"
    }
```

```diff
    contract EraOwner (zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535","role":"admin"}
    }
```

```diff
    contract EraL1ERC20Bridge (zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      unverified:
-        true
      values.l2Bridge:
+        "zksync:0x7187DB8AB8F65450a74dD40474bE778CF468C44a"
      values.l2TokenBeacon:
+        "zksync:0x2140d3e4008592E1a6c106ACCfc24335A49AeC8C"
      values.l2TokenProxyBytecodeHash:
+        "0x010001211b0c33353cdf7a320f768e3dc40bce1326d639fcac099bba9ecd8e34"
      implementationNames.zksync:0xdBA32e62e929a7e2Fa65782F812416CA65208E40:
-        ""
+        "L1ERC20Bridge"
      sourceHashes:
+        ["0x993403059c5620e6c91110514f9f4a2f2331c55dab587699c67c19edddab92ad","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract ErazkLink (zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      unverified:
-        true
      values.feeParams:
+        {"pubdataPricingMode":0,"batchOverheadL1Gas":1000000,"maxPubdataPerBatch":120000,"maxL2GasPerBatch":80000000,"priorityTxMaxPubdata":99000,"minimalL2GasPrice":250000000}
      values.FORWARD_REQUEST_TYPE_HASH:
+        "0xe0aaca1722ef50bb0c9b032e5b16ce2b79fa9f23638835456b27fd6894f8292c"
      values.forwardFeeAllocator:
+        "zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      values.gateway:
+        "zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535"
      values.getGateway:
+        "zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535"
      values.getGovernor:
+        "zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      values.getPriorityTxMaxGasLimit:
+        72000000
      values.IS_ETH_GAS_TOKEN:
+        true
      values.owner:
+        "zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      values.paused:
+        false
      values.txGasPrice:
+        40000000000
      implementationNames.zksync:0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E:
-        ""
+        "ZkLink"
      template:
+        "zklinknova/secondaryZkLink"
      sourceHashes:
+        ["0xc44a84c18fe7660acbe7750e0a14401b3a0a0ad97d8c81305bd879dca88d873b","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

```diff
    contract EraProxyAdmin (zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      sourceHashes.0:
-        "0xf944f88083f41ff959fefbdcd6fc3ae633692b072b8497fb14cbdd843eded490"
+        "0x04a556db1ea1a651e1174247090ad4c7105b455feab1a9672d5c4cd113b9ff0b"
    }
```

```diff
+   Status: CREATED
    contract EraL2Gateway (zksync:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535)
    +++ description: None
```

Generated with discovered.json: 0x94e0207fd47e2edc81a09d7ec295676165c1c03b

# Diff at Tue, 04 Nov 2025 11:35:01 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9ff7b62a511791b99f61b604fb6b56e4ea223bb0 block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract Verifier (linea:0x902C3806A84f4e855a8746e92d7F1C9a51400458) {
    +++ description: None
      sourceHashes.0:
-        "0x456c64183a7130a9bf99039d4d381b4b827b7efe87e684f81c20871836d975cb"
+        "0x792d878e324f2a31f66005ea64ff88a3c43115da5bb27ed146b7be88e638dca7"
    }
```

Generated with discovered.json: 0x6b65a406a01e2cba945b3e693706835db7666c01

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0x2db92d3668a70a8ee51857e44e49987ae6b4d7e4

# Diff at Thu, 31 Jul 2025 10:58:44 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract EraL1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "EraL1ERC20Bridge"
    }
```

```diff
    contract ErazkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      name:
-        "zkLink"
+        "ErazkLink"
    }
```

Generated with discovered.json: 0xaac98d2c608543d25a48dcb70cf2c79bb46738a1

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract OptimismzkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      name:
-        "zkLink"
+        "OptimismzkLink"
    }
```

```diff
    contract OptimismL1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "OptimismL1ERC20Bridge"
    }
```

Generated with discovered.json: 0x1aa7798b5178d4399d808cbf7d6932234a08de38

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ScrollzkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      name:
-        "zkLink"
+        "ScrollzkLink"
    }
```

```diff
    contract ScrollL1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "ScrollL1ERC20Bridge"
    }
```

Generated with discovered.json: 0x91be6aed10eba2ad73a623e34c84ee20f24856bd

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract MantleL1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "MantleL1ERC20Bridge"
    }
```

```diff
    contract MantlezkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      name:
-        "zkLink"
+        "MantlezkLink"
    }
```

Generated with discovered.json: 0x4976b3b8ce92fcc53d8b351ca3fcb9e3e6068437

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract MantaL1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "MantaL1ERC20Bridge"
    }
```

```diff
    contract MantazkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      name:
-        "zkLink"
+        "MantazkLink"
    }
```

Generated with discovered.json: 0x547188b6a55e564388a80a84de7fdbac1a3c12f5

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract BlastzkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      name:
-        "zkLink"
+        "BlastzkLink"
    }
```

```diff
    contract BlastL1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "BlastL1ERC20Bridge"
    }
```

Generated with discovered.json: 0xe6b12724cad58dad7b6c5075e24474d131a34640

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract LineazkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      name:
-        "zkLink"
+        "LineazkLink"
    }
```

```diff
    contract LineaL1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "LineaL1ERC20Bridge"
    }
```

Generated with discovered.json: 0x2eafd9a2a383d31b4aba808d3c1d834c6e469e7e

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract BaseL1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "BaseL1ERC20Bridge"
    }
```

```diff
    contract BasezkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      name:
-        "zkLink"
+        "BasezkLink"
    }
```

Generated with discovered.json: 0x4fa5209122a41f6f4f4cac31927909584e7c7f7e

# Diff at Thu, 31 Jul 2025 10:58:43 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract EthereumzkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      name:
-        "zkLink"
+        "EthereumzkLink"
    }
```

```diff
    contract EthereumL1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "EthereumL1ERC20Bridge"
    }
```

Generated with discovered.json: 0x60e341e97951e3041ad42b9297af5632072d00ab

# Diff at Thu, 31 Jul 2025 10:58:42 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@07319d194d312aca8103826b7db44d44613cc7fa block: 1753687799
- current timestamp: 1753687799

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1753687799 (main branch discovery), not current.

```diff
    contract ArbitrumL1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      name:
-        "L1ERC20Bridge"
+        "ArbitrumL1ERC20Bridge"
    }
```

```diff
    contract ArbitrumzkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      name:
-        "zkLink"
+        "ArbitrumzkLink"
    }
```

Generated with discovered.json: 0x780d662c8ff502abd844edbd9df13ffed02211c1

# Diff at Mon, 28 Jul 2025 07:30:21 GMT:

- chain: mantapacific
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8e540d8d4e2ea097e63a067c52194d1bf06f9b4a block: 4745686
- current block number: 5946384

## Description

mantaOwner verified as Safe.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4745686 (main branch discovery), not current.

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      unverified:
-        true
      values.domainSeparator:
+        "0x18545ad9a8a62c02c41b6d1d5de3b7341bc049e1fd253978d8d7e6ec7faecfa1"
      values.getChainId:
+        169
      values.VERSION:
+        "1.3.0"
      implementationNames.manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3:
-        ""
+        "GnosisSafeProxy"
      implementationNames.manta:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        ""
+        "GnosisSafeL2"
      template:
+        "GnosisSafe"
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

Generated with discovered.json: 0x4a3b7c559d46b02e72658af04c0ad9e3d5026609

# Diff at Mon, 14 Jul 2025 12:47:21 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 19494394
- current block number: 19494394

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19494394 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      address:
-        "0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
+        "linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "linea:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "linea:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "linea:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "linea:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "linea:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.4:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "linea:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.5:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "linea:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.6:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "linea:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "linea:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0x0Bff4B38792a95314b3463E1Bf9831BDa1995391:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391:
+        "GnosisSafeProxy"
      implementationNames.linea:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "linea:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    EOA  (0x34788Df312acC671E62C9aB15523F7CDC4D29BA9) {
    +++ description: None
      address:
-        "0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
    }
```

```diff
    EOA  (0x4732015b3B1712A4FC5C059195300D12d529bb77) {
    +++ description: None
      address:
-        "0x4732015b3B1712A4FC5C059195300D12d529bb77"
+        "linea:0x4732015b3B1712A4FC5C059195300D12d529bb77"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "linea:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    contract ValidatorTimelock (0x509ff56c152315EdeE91A2e0f059195519507e01) {
    +++ description: None
      address:
-        "0x509ff56c152315EdeE91A2e0f059195519507e01"
+        "linea:0x509ff56c152315EdeE91A2e0f059195519507e01"
      values.constructorArgs._initialOwner:
-        "0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
      values.constructorArgs._zkSyncContract:
-        "0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
+        "linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
      values.constructorArgs._validator:
-        "0x4732015b3B1712A4FC5C059195300D12d529bb77"
+        "linea:0x4732015b3B1712A4FC5C059195300D12d529bb77"
      values.owner:
-        "0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
+        "linea:0x34788Df312acC671E62C9aB15523F7CDC4D29BA9"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "linea:0x0000000000000000000000000000000000000000"
      values.validator:
-        "0x4732015b3B1712A4FC5C059195300D12d529bb77"
+        "linea:0x4732015b3B1712A4FC5C059195300D12d529bb77"
      values.zkSyncContract:
-        "0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
+        "linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
      implementationNames.0x509ff56c152315EdeE91A2e0f059195519507e01:
-        "ValidatorTimelock"
      implementationNames.linea:0x509ff56c152315EdeE91A2e0f059195519507e01:
+        "ValidatorTimelock"
    }
```

```diff
    EOA  (0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb) {
    +++ description: None
      address:
-        "0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb"
+        "linea:0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb"
    }
```

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      address:
-        "0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
+        "linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
      values.$implementation.0:
-        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
+        "linea:0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.$implementation.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "linea:0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.$implementation.2:
-        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
+        "linea:0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.$implementation.3:
-        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
+        "linea:0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.$pastUpgrades.0.2.0:
-        "0x73B076425025A3Bf059001D5bE0E21384C8cf049"
+        "linea:0x73B076425025A3Bf059001D5bE0E21384C8cf049"
      values.$pastUpgrades.0.2.1:
-        "0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
+        "linea:0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
      values.$pastUpgrades.0.2.2:
-        "0x6052B353022dA2C61a999bf081C349260de993Af"
+        "linea:0x6052B353022dA2C61a999bf081C349260de993Af"
      values.$pastUpgrades.0.2.3:
-        "0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
+        "linea:0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
      values.$pastUpgrades.1.2.0:
-        "0x73B076425025A3Bf059001D5bE0E21384C8cf049"
+        "linea:0x73B076425025A3Bf059001D5bE0E21384C8cf049"
      values.$pastUpgrades.1.2.1:
-        "0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
+        "linea:0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
      values.$pastUpgrades.1.2.2:
-        "0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
+        "linea:0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
      values.$pastUpgrades.1.2.3:
-        "0x841f709F4219a1283300c0250cA7c582aD2B289c"
+        "linea:0x841f709F4219a1283300c0250cA7c582aD2B289c"
      values.$pastUpgrades.2.2.0:
-        "0x73B076425025A3Bf059001D5bE0E21384C8cf049"
+        "linea:0x73B076425025A3Bf059001D5bE0E21384C8cf049"
      values.$pastUpgrades.2.2.1:
-        "0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
+        "linea:0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
      values.$pastUpgrades.2.2.2:
-        "0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
+        "linea:0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
      values.$pastUpgrades.2.2.3:
-        "0x841f709F4219a1283300c0250cA7c582aD2B289c"
+        "linea:0x841f709F4219a1283300c0250cA7c582aD2B289c"
      values.$pastUpgrades.3.2.0:
-        "0xcE8E69a2685c80Eb6bd825d0552f44BB34f35503"
+        "linea:0xcE8E69a2685c80Eb6bd825d0552f44BB34f35503"
      values.$pastUpgrades.3.2.1:
-        "0xb1d0354063527E4426c4bEcbDB75fE0fb112e3CB"
+        "linea:0xb1d0354063527E4426c4bEcbDB75fE0fb112e3CB"
      values.$pastUpgrades.3.2.2:
-        "0x11bf5BC6327f7BECB0AE753932A181c8fB5780bA"
+        "linea:0x11bf5BC6327f7BECB0AE753932A181c8fB5780bA"
      values.$pastUpgrades.3.2.3:
-        "0x1b19287CE898217D937571EABa97ec50F27d1206"
+        "linea:0x1b19287CE898217D937571EABa97ec50F27d1206"
      values.$pastUpgrades.4.2.0:
-        "0x2b1f8EcEc8C5E09395D83910b5Cbf0E149E271DC"
+        "linea:0x2b1f8EcEc8C5E09395D83910b5Cbf0E149E271DC"
      values.$pastUpgrades.4.2.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "linea:0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.$pastUpgrades.4.2.2:
-        "0x253AbB100Dd2606e73E41A26D03269fd13de5548"
+        "linea:0x253AbB100Dd2606e73E41A26D03269fd13de5548"
      values.$pastUpgrades.4.2.3:
-        "0x268F47D6058c3122131e2f8Df1B634793e4B0a7c"
+        "linea:0x268F47D6058c3122131e2f8Df1B634793e4B0a7c"
      values.$pastUpgrades.5.2.0:
-        "0xB76Ee80B3344D86580C990638bDE1915E58d2c6f"
+        "linea:0xB76Ee80B3344D86580C990638bDE1915E58d2c6f"
      values.$pastUpgrades.5.2.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "linea:0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.$pastUpgrades.5.2.2:
-        "0x495220D99B432b0de3e1F1fe206AA0E26A051C63"
+        "linea:0x495220D99B432b0de3e1F1fe206AA0E26A051C63"
      values.$pastUpgrades.5.2.3:
-        "0x9f2E11F287733c4EF5B9A6ED923b780c28062727"
+        "linea:0x9f2E11F287733c4EF5B9A6ED923b780c28062727"
      values.$pastUpgrades.6.2.0:
-        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
+        "linea:0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.$pastUpgrades.6.2.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "linea:0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.$pastUpgrades.6.2.2:
-        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
+        "linea:0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.$pastUpgrades.6.2.3:
-        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
+        "linea:0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.facetAddresses.0:
-        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
+        "linea:0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.facetAddresses.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "linea:0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.facetAddresses.2:
-        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
+        "linea:0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.facetAddresses.3:
-        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
+        "linea:0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.facets.0.addr:
-        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
+        "linea:0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.facets.1.addr:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "linea:0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.facets.2.addr:
-        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
+        "linea:0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.facets.3.addr:
-        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
+        "linea:0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.getGateway:
-        "0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
+        "linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
      values.getGovernor:
-        "0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
+        "linea:0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
      values.getPendingGovernor:
-        "0x0000000000000000000000000000000000000000"
+        "linea:0x0000000000000000000000000000000000000000"
      values.getVerifier:
-        "0x902C3806A84f4e855a8746e92d7F1C9a51400458"
+        "linea:0x902C3806A84f4e855a8746e92d7F1C9a51400458"
      values.validators.0:
-        "0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb"
+        "linea:0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb"
      values.validators.1:
-        "0x509ff56c152315EdeE91A2e0f059195519507e01"
+        "linea:0x509ff56c152315EdeE91A2e0f059195519507e01"
      implementationNames.0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05:
-        "DiamondProxy"
      implementationNames.0x6a91814E3481967Ea350398cf748aB845DF43c05:
-        ""
      implementationNames.0xF3d053C29666D653Fa8629190579844BffE9FB92:
-        "GettersFacet"
      implementationNames.0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e:
-        ""
      implementationNames.0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488:
-        ""
      implementationNames.linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05:
+        "DiamondProxy"
      implementationNames.linea:0x6a91814E3481967Ea350398cf748aB845DF43c05:
+        ""
      implementationNames.linea:0xF3d053C29666D653Fa8629190579844BffE9FB92:
+        "GettersFacet"
      implementationNames.linea:0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e:
+        ""
      implementationNames.linea:0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488:
+        ""
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      address:
-        "0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"
+        "linea:0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"
      values.$admin:
-        "0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
+        "linea:0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
      values.$implementation:
-        "0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"
+        "linea:0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"
      values.$pastUpgrades.0.2.0:
-        "0xB8017A397E7844635c5a2750d0BEB2af97506461"
+        "linea:0xB8017A397E7844635c5a2750d0BEB2af97506461"
      values.$pastUpgrades.1.2.0:
-        "0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"
+        "linea:0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"
      values.l2Bridge:
-        "0x01c3f51294494e350AD69B999Db6B382b3B510b9"
+        "linea:0x01c3f51294494e350AD69B999Db6B382b3B510b9"
      values.l2TokenBeacon:
-        "0x45A4e87354154EB95c2896A43B65bf1148F34908"
+        "linea:0x45A4e87354154EB95c2896A43B65bf1148F34908"
      implementationNames.0x62cE247f34dc316f93D3830e4Bf10959FCe630f8:
-        "TransparentUpgradeableProxy"
      implementationNames.0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A:
-        "L1ERC20Bridge"
      implementationNames.linea:0x62cE247f34dc316f93D3830e4Bf10959FCe630f8:
+        "TransparentUpgradeableProxy"
      implementationNames.linea:0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "linea:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      address:
-        "0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
+        "linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
      values.$admin:
-        "0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
+        "linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
      values.$implementation:
-        "0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
+        "linea:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
      values.$pastUpgrades.0.2.0:
-        "0xaFc54E8277f8Bb8c195C794B0D10D6766e89DF0a"
+        "linea:0xaFc54E8277f8Bb8c195C794B0D10D6766e89DF0a"
      values.$pastUpgrades.1.2.0:
-        "0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
+        "linea:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
      values.getRemoteGateway:
-        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
+        "linea:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      values.MESSAGE_SERVICE:
-        "0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec"
+        "linea:0x508Ca82Df566dCD1B0DE8296e70a96332cD644ec"
      values.owner:
-        "0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
+        "linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
      values.ZKLINK:
-        "0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
+        "linea:0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05"
      implementationNames.0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB:
-        "ERC1967Proxy"
      implementationNames.0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518:
-        "LineaL2Gateway"
      implementationNames.linea:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB:
+        "ERC1967Proxy"
      implementationNames.linea:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518:
+        "LineaL2Gateway"
    }
```

```diff
    contract Verifier (0x902C3806A84f4e855a8746e92d7F1C9a51400458) {
    +++ description: None
      address:
-        "0x902C3806A84f4e855a8746e92d7F1C9a51400458"
+        "linea:0x902C3806A84f4e855a8746e92d7F1C9a51400458"
      implementationNames.0x902C3806A84f4e855a8746e92d7F1C9a51400458:
-        "Verifier"
      implementationNames.linea:0x902C3806A84f4e855a8746e92d7F1C9a51400458:
+        "Verifier"
    }
```

```diff
    EOA  (0xC75EFCffEE930706daec5CaCA012551f6a1845D7) {
    +++ description: None
      address:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "linea:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "linea:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "linea:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "linea:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      address:
-        "0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
+        "linea:0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
      values.owner:
-        "0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
+        "linea:0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
      values.pendingOwner:
-        "0x0000000000000000000000000000000000000000"
+        "linea:0x0000000000000000000000000000000000000000"
      values.securityCouncil:
-        "0x0000000000000000000000000000000000000000"
+        "linea:0x0000000000000000000000000000000000000000"
      implementationNames.0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec:
-        "Governance"
      implementationNames.linea:0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec:
+        "Governance"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "linea:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorTimelock (0x509ff56c152315EdeE91A2e0f059195519507e01)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Verifier (0x902C3806A84f4e855a8746e92d7F1C9a51400458)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec)
    +++ description: None
```

Generated with discovered.json: 0x688cd67c0c1bba0b70e3ba3fd7f350ef9adf021c

# Diff at Mon, 14 Jul 2025 12:47:21 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 27445725
- current block number: 27445725

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27445725 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      address:
-        "0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
+        "base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      values.$implementation:
-        "0x7f00134427437b2883F59EF3880597FDc836E356"
+        "base:0x7f00134427437b2883F59EF3880597FDc836E356"
      values.$pastUpgrades.0.2.0:
-        "0x7f00134427437b2883F59EF3880597FDc836E356"
+        "base:0x7f00134427437b2883F59EF3880597FDc836E356"
      values.getRemoteGateway:
-        "0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
+        "base:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
      values.MESSAGE_SERVICE:
-        "0x4200000000000000000000000000000000000007"
+        "base:0x4200000000000000000000000000000000000007"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      values.ZKLINK:
-        "0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
+        "base:0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
      implementationNames.0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011:
-        "ERC1967Proxy"
      implementationNames.0x7f00134427437b2883F59EF3880597FDc836E356:
-        "OptimismL2Gateway"
      implementationNames.base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011:
+        "ERC1967Proxy"
      implementationNames.base:0x7f00134427437b2883F59EF3880597FDc836E356:
+        "OptimismL2Gateway"
    }
```

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "base:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    EOA  (0x2f4EE4c9737916bBF9E6a29Bb9DFEae3348c5eE9) {
    +++ description: None
      address:
-        "0x2f4EE4c9737916bBF9E6a29Bb9DFEae3348c5eE9"
+        "base:0x2f4EE4c9737916bBF9E6a29Bb9DFEae3348c5eE9"
    }
```

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      address:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "base:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "base:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "base:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      address:
-        "0x80d12A78EfE7604F00ed07aB2f16F643301674D5"
+        "base:0x80d12A78EfE7604F00ed07aB2f16F643301674D5"
      values.$admin:
-        "0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
+        "base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
      values.$implementation:
-        "0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"
+        "base:0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"
      values.$pastUpgrades.0.2.0:
-        "0x413552461b0b2c13f117d885b52AaA2f23374B1D"
+        "base:0x413552461b0b2c13f117d885b52AaA2f23374B1D"
      values.$pastUpgrades.1.2.0:
-        "0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"
+        "base:0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"
      values.l2Bridge:
-        "0xa03248B029b4e348F156f4b1d93CB433a4e1361e"
+        "base:0xa03248B029b4e348F156f4b1d93CB433a4e1361e"
      values.l2TokenBeacon:
-        "0x2f4EE4c9737916bBF9E6a29Bb9DFEae3348c5eE9"
+        "base:0x2f4EE4c9737916bBF9E6a29Bb9DFEae3348c5eE9"
      implementationNames.0x80d12A78EfE7604F00ed07aB2f16F643301674D5:
-        "TransparentUpgradeableProxy"
      implementationNames.0xA89aa7e3D34516EAB7129E401215d5d1239Ce715:
-        "L1ERC20Bridge"
      implementationNames.base:0x80d12A78EfE7604F00ed07aB2f16F643301674D5:
+        "TransparentUpgradeableProxy"
      implementationNames.base:0xA89aa7e3D34516EAB7129E401215d5d1239Ce715:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db) {
    +++ description: None
      address:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "base:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      address:
-        "0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
+        "base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
      values.owner:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
+        "base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      implementationNames.0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE:
-        "ProxyAdmin"
      implementationNames.base:0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xa03248B029b4e348F156f4b1d93CB433a4e1361e) {
    +++ description: None
      address:
-        "0xa03248B029b4e348F156f4b1d93CB433a4e1361e"
+        "base:0xa03248B029b4e348F156f4b1d93CB433a4e1361e"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "base:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "base:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "base:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      address:
-        "0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
+        "base:0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
      values.$admin:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
+        "base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      values.$implementation:
-        "0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"
+        "base:0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"
      values.$pastUpgrades.0.2.0:
-        "0x314bF0D901361F2e31A18cb3500bFD33aF51dE47"
+        "base:0x314bF0D901361F2e31A18cb3500bFD33aF51dE47"
      values.$pastUpgrades.1.2.0:
-        "0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"
+        "base:0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"
      values.forwardFeeAllocator:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
+        "base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      values.gateway:
-        "0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
+        "base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
      values.getGateway:
-        "0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
+        "base:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
      values.getGovernor:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
+        "base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      values.owner:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
+        "base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      implementationNames.0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd:
-        "ERC1967Proxy"
      implementationNames.0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388:
-        "ZkLink"
      implementationNames.base:0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd:
+        "ERC1967Proxy"
      implementationNames.base:0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388:
+        "ZkLink"
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      address:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
+        "base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "base:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "base:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "base:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.3:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "base:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.4:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "base:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "base:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.$members.6:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "base:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "base:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.base:0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C:
+        "GnosisSafeProxy"
      implementationNames.base:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "base:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C)
    +++ description: None
```

Generated with discovered.json: 0xe97119018539f81a5b2784d67ac5c1e95a1c548a

# Diff at Mon, 14 Jul 2025 12:47:21 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22022360
- current block number: 22022360

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22022360 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      address:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"
+        "eth:0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"
      values.$pastUpgrades.0.2.0:
-        "0xD2b679671354087ead3C683F48da4b738f0fC675"
+        "eth:0xD2b679671354087ead3C683F48da4b738f0fC675"
      values.$pastUpgrades.1.2.0:
-        "0xb3EE39F57d96C3F2A5ab3886572dDc4EA34B529a"
+        "eth:0xb3EE39F57d96C3F2A5ab3886572dDc4EA34B529a"
      values.$pastUpgrades.2.2.0:
-        "0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"
+        "eth:0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.primaryChainGateway:
-        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
+        "eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      implementationNames.0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002:
-        "ERC1967Proxy"
      implementationNames.0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34:
-        "Arbitrator"
      implementationNames.eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002:
+        "ERC1967Proxy"
      implementationNames.eth:0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34:
+        "Arbitrator"
    }
```

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "eth:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      address:
-        "0x273D59aed2d793167c162E64b9162154B07583C0"
+        "eth:0x273D59aed2d793167c162E64b9162154B07583C0"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"
+        "eth:0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"
      values.$pastUpgrades.0.2.0:
-        "0xa005091c98e6793b90E1340Bbd36C5d6De36fB60"
+        "eth:0xa005091c98e6793b90E1340Bbd36C5d6De36fB60"
      values.$pastUpgrades.1.2.0:
-        "0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"
+        "eth:0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "eth:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      values.INBOX:
-        "0x4Dbd4fc535Ac27206064B68FfCf827b0A60BAB3f"
+        "eth:0x4Dbd4fc535Ac27206064B68FfCf827b0A60BAB3f"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x273D59aed2d793167c162E64b9162154B07583C0:
-        "ERC1967Proxy"
      implementationNames.0xF69302b6fF21116F9266bFA2fbE4ee23f6292875:
-        "ArbitrumL1Gateway"
      implementationNames.eth:0x273D59aed2d793167c162E64b9162154B07583C0:
+        "ERC1967Proxy"
      implementationNames.eth:0xF69302b6fF21116F9266bFA2fbE4ee23f6292875:
+        "ArbitrumL1Gateway"
    }
```

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      address:
-        "0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
+        "eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2:
-        "ProxyAdmin"
      implementationNames.eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      address:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      address:
-        "0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
+        "eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0x01334Df58feE28db184ae9D11467F38F7437FD80"
+        "eth:0x01334Df58feE28db184ae9D11467F38F7437FD80"
      values.$pastUpgrades.0.2.0:
-        "0x1DFF9a84A7Df94084995cAE2feac4a31fBCf4c9E"
+        "eth:0x1DFF9a84A7Df94084995cAE2feac4a31fBCf4c9E"
      values.$pastUpgrades.1.2.0:
-        "0x01334Df58feE28db184ae9D11467F38F7437FD80"
+        "eth:0x01334Df58feE28db184ae9D11467F38F7437FD80"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0x3f64e2e09732969813904a8473074CFADeE66AF1"
+        "eth:0x3f64e2e09732969813904a8473074CFADeE66AF1"
      values.MESSAGE_SERVICE:
-        "0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
+        "eth:0x5D4472f31Bd9385709ec61305AFc749F0fA8e9d0"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158:
-        "ERC1967Proxy"
      implementationNames.0x01334Df58feE28db184ae9D11467F38F7437FD80:
-        "OptimismL1Gateway"
      implementationNames.eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158:
+        "ERC1967Proxy"
      implementationNames.eth:0x01334Df58feE28db184ae9D11467F38F7437FD80:
+        "OptimismL1Gateway"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "eth:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      address:
-        "0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
+        "eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      values.$implementation:
-        "0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
+        "eth:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
      values.$pastUpgrades.0.2.0:
-        "0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
+        "eth:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
+        "eth:0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011"
      values.MESSAGE_SERVICE:
-        "0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
+        "eth:0x866E82a600A1414e583f7F13623F1aC5d58b0Afa"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      implementationNames.0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E:
-        "ERC1967Proxy"
      implementationNames.0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518:
-        "OptimismL1Gateway"
      implementationNames.eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E:
+        "ERC1967Proxy"
      implementationNames.eth:0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518:
+        "OptimismL1Gateway"
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      address:
-        "0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
+        "eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"
+        "eth:0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"
      values.$pastUpgrades.0.2.0:
-        "0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"
+        "eth:0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"
      values.$pastUpgrades.1.2.0:
-        "0xCC8256b3eBF21e27f04E360eED012f5752c1F5DD"
+        "eth:0xCC8256b3eBF21e27f04E360eED012f5752c1F5DD"
      values.$pastUpgrades.2.2.0:
-        "0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"
+        "eth:0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"
      values.forwardFeeAllocator:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.gateway:
-        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
+        "eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      values.getGateway:
-        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
+        "eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      values.getGovernor:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x5fD9F73286b7E8683Bab45019C94553b93e015Cf:
-        "ERC1967Proxy"
      implementationNames.0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7:
-        "ZkLink"
      implementationNames.eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf:
+        "ERC1967Proxy"
      implementationNames.eth:0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7:
+        "ZkLink"
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      address:
-        "0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
+        "eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"
+        "eth:0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"
      values.$pastUpgrades.0.2.0:
-        "0x161f4BAAb4052f20F5f4347eC4422556aA0477f0"
+        "eth:0x161f4BAAb4052f20F5f4347eC4422556aA0477f0"
      values.$pastUpgrades.1.2.0:
-        "0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"
+        "eth:0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "eth:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.MESSAGE_SERVICE:
-        "0x635ba609680c55C3bDd0B3627b4c5dB21b13c310"
+        "eth:0x635ba609680c55C3bDd0B3627b4c5dB21b13c310"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D:
-        "ERC1967Proxy"
      implementationNames.0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962:
-        "OptimismL1Gateway"
      implementationNames.eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D:
+        "ERC1967Proxy"
      implementationNames.eth:0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962:
+        "OptimismL1Gateway"
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      address:
-        "0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
+        "eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      values.$implementation:
-        "0x2e8AD1434663b209EE59eF1a6612114239F4a190"
+        "eth:0x2e8AD1434663b209EE59eF1a6612114239F4a190"
      values.$pastUpgrades.0.2.0:
-        "0x2e8AD1434663b209EE59eF1a6612114239F4a190"
+        "eth:0x2e8AD1434663b209EE59eF1a6612114239F4a190"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
+        "eth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
      values.MESSAGE_SERVICE:
-        "0x25ace71c97B33Cc4729CF772ae268934F7ab5fA1"
+        "eth:0x25ace71c97B33Cc4729CF772ae268934F7ab5fA1"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "eth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      implementationNames.0x668e8F67adB8219e1816C2E5bBEa055A78AF3026:
-        "ERC1967Proxy"
      implementationNames.0x2e8AD1434663b209EE59eF1a6612114239F4a190:
-        "OptimismL1Gateway"
      implementationNames.eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026:
+        "ERC1967Proxy"
      implementationNames.eth:0x2e8AD1434663b209EE59eF1a6612114239F4a190:
+        "OptimismL1Gateway"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "eth:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      address:
-        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
+        "eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"
+        "eth:0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"
      values.$pastUpgrades.0.2.0:
-        "0x67EBB0b6273A2e5728410Af81609226A96ACcb3e"
+        "eth:0x67EBB0b6273A2e5728410Af81609226A96ACcb3e"
      values.$pastUpgrades.1.2.0:
-        "0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"
+        "eth:0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
+        "eth:0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
      values.MESSAGE_SERVICE:
-        "0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
+        "eth:0xd19d4B5d358258f05D7B411E21A1460D11B0876F"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x803460416C2682Ac54FccF03eF77b10A12f2809b:
-        "ERC1967Proxy"
      implementationNames.0xD2ED3FA35be899fe850075946Fc7320bB4c18C29:
-        "LineaL1Gateway"
      implementationNames.eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b:
+        "ERC1967Proxy"
      implementationNames.eth:0xD2ED3FA35be899fe850075946Fc7320bB4c18C29:
+        "LineaL1Gateway"
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      address:
-        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
+        "eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0x65c7B3E1B877131986247B49474834b0347eF332"
+        "eth:0x65c7B3E1B877131986247B49474834b0347eF332"
      values.$pastUpgrades.0.2.0:
-        "0x87743f9CccA4a6DFbFfB2856dC6839b1919a43FB"
+        "eth:0x87743f9CccA4a6DFbFfB2856dC6839b1919a43FB"
      values.$pastUpgrades.1.2.0:
-        "0x240cfBdb89eBc09b678b24ba5d640A27B7D3051b"
+        "eth:0x240cfBdb89eBc09b678b24ba5d640A27B7D3051b"
      values.$pastUpgrades.2.2.0:
-        "0x65c7B3E1B877131986247B49474834b0347eF332"
+        "eth:0x65c7B3E1B877131986247B49474834b0347eF332"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
+        "eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.ZKLINK:
-        "0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
+        "eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
      implementationNames.0x83Bc7394738A7A084081aF22EEC0051908c0055c:
-        "ERC1967Proxy"
      implementationNames.0x65c7B3E1B877131986247B49474834b0347eF332:
-        "EthereumGateway"
      implementationNames.eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c:
+        "ERC1967Proxy"
      implementationNames.eth:0x65c7B3E1B877131986247B49474834b0347eF332:
+        "EthereumGateway"
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      address:
-        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
+        "eth:0x986c905087a663db3C81ad319b94c1E9dd388e92"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"
+        "eth:0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"
      values.$pastUpgrades.0.2.0:
-        "0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"
+        "eth:0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "eth:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      values.MESSAGE_SERVICE:
-        "0x6774Bcbd5ceCeF1336b5300fb5186a12DDD8b367"
+        "eth:0x6774Bcbd5ceCeF1336b5300fb5186a12DDD8b367"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0x986c905087a663db3C81ad319b94c1E9dd388e92:
-        "ERC1967Proxy"
      implementationNames.0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB:
-        "ScrollL1Gateway"
      implementationNames.eth:0x986c905087a663db3C81ad319b94c1E9dd388e92:
+        "ERC1967Proxy"
      implementationNames.eth:0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB:
+        "ScrollL1Gateway"
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      address:
-        "0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
+        "eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
      values.$admin:
-        "0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
+        "eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
      values.$implementation:
-        "0x3203E813930bD710043c1d899fE38dD359307352"
+        "eth:0x3203E813930bD710043c1d899fE38dD359307352"
      values.$pastUpgrades.0.2.0:
-        "0xc271a8e9eB2b10FCDe1709D76de6681249669D2e"
+        "eth:0xc271a8e9eB2b10FCDe1709D76de6681249669D2e"
      values.$pastUpgrades.1.2.0:
-        "0x3203E813930bD710043c1d899fE38dD359307352"
+        "eth:0x3203E813930bD710043c1d899fE38dD359307352"
      values.l2Bridge:
-        "0x36CaABbAbfB9C09B722d9C3697C3Cb4A93650ea7"
+        "eth:0x36CaABbAbfB9C09B722d9C3697C3Cb4A93650ea7"
      values.l2TokenBeacon:
-        "0x3b9dCbfD8Dab466A700B4d247e30D56C37d8D08d"
+        "eth:0x3b9dCbfD8Dab466A700B4d247e30D56C37d8D08d"
      implementationNames.0xAd16eDCF7DEB7e90096A259c81269d811544B6B6:
-        "TransparentUpgradeableProxy"
      implementationNames.0x3203E813930bD710043c1d899fE38dD359307352:
-        "L1ERC20Bridge"
      implementationNames.eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6:
+        "TransparentUpgradeableProxy"
      implementationNames.eth:0x3203E813930bD710043c1d899fE38dD359307352:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0xC75EFCffEE930706daec5CaCA012551f6a1845D7) {
    +++ description: None
      address:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "eth:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "eth:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "eth:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "eth:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      address:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "eth:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "eth:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "eth:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "eth:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.4:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "eth:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.5:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "eth:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.6:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "eth:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "eth:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0xdb4D755E3b8735314147b9bB146327C269701E2D:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0xdb4D755E3b8735314147b9bB146327C269701E2D:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      address:
-        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"
+        "eth:0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"
      values.$pastUpgrades.0.2.0:
-        "0xa86ef37098C0507196A5f411AfFbf8f51FCe9637"
+        "eth:0xa86ef37098C0507196A5f411AfFbf8f51FCe9637"
      values.$pastUpgrades.1.2.0:
-        "0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"
+        "eth:0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "eth:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.MESSAGE_SERVICE:
-        "0x676A795fe6E43C17c668de16730c3F690FEB7120"
+        "eth:0x676A795fe6E43C17c668de16730c3F690FEB7120"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269:
-        "ERC1967Proxy"
      implementationNames.0xe98EDDAd1f49abc7586eE516d019D834FBDc2951:
-        "OptimismL1Gateway"
      implementationNames.eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269:
+        "ERC1967Proxy"
      implementationNames.eth:0xe98EDDAd1f49abc7586eE516d019D834FBDc2951:
+        "OptimismL1Gateway"
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      address:
-        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
+        "eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      values.$admin:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.$implementation:
-        "0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"
+        "eth:0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"
      values.$pastUpgrades.0.2.0:
-        "0xFF2568C81453a0741b1b97f3Fe598B07a927d79E"
+        "eth:0xFF2568C81453a0741b1b97f3Fe598B07a927d79E"
      values.$pastUpgrades.1.2.0:
-        "0x04bF7cf48a68dfC744fc22662B90e2ecaf14D716"
+        "eth:0x04bF7cf48a68dfC744fc22662B90e2ecaf14D716"
      values.$pastUpgrades.2.2.0:
-        "0x8915B1750f337342F2b6A2eF1BF12e279e3b497E"
+        "eth:0x8915B1750f337342F2b6A2eF1BF12e279e3b497E"
      values.$pastUpgrades.3.2.0:
-        "0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"
+        "eth:0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"
      values.ARBITRATOR:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      values.getRemoteGateway:
-        "0xC203a2DF4DDFF9eDE2200F1F02054fD721182535"
+        "eth:0xC203a2DF4DDFF9eDE2200F1F02054fD721182535"
      values.MESSAGE_SERVICE:
-        "0x32400084C286CF3E17e7B677ea9583e60a000324"
+        "eth:0x32400084C286CF3E17e7B677ea9583e60a000324"
      values.owner:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
+        "eth:0xdb4D755E3b8735314147b9bB146327C269701E2D"
      implementationNames.0xeCD189e0f390826E137496a4e4a23ACf76c942Ab:
-        "ERC1967Proxy"
      implementationNames.0x59Ad3580c9e0992D474954327f5879AF5B3e4a22:
-        "ZkSyncL1Gateway"
      implementationNames.eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab:
+        "ERC1967Proxy"
      implementationNames.eth:0x59Ad3580c9e0992D474954327f5879AF5B3e4a22:
+        "ZkSyncL1Gateway"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "eth:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab)
    +++ description: None
```

Generated with discovered.json: 0x900fcd8607e80cd106ad86ce45d715008957a51a

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 133041012
- current block number: 133041012

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 133041012 (main branch discovery), not current.

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "oeth:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      address:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
+        "oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "oeth:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "oeth:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "oeth:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "oeth:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.3:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "oeth:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.4:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "oeth:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "oeth:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.$members.6:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "oeth:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "oeth:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9:
+        "GnosisSafeProxy"
      implementationNames.oeth:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      address:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      address:
-        "0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
+        "oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
      values.$admin:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
+        "oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      values.$implementation:
-        "0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"
+        "oeth:0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"
      values.$pastUpgrades.0.2.0:
-        "0xebdA7f097EF976e8E82FA11F05ef1906f3068105"
+        "oeth:0xebdA7f097EF976e8E82FA11F05ef1906f3068105"
      values.$pastUpgrades.1.2.0:
-        "0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"
+        "oeth:0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"
      values.forwardFeeAllocator:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
+        "oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      values.gateway:
-        "0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
+        "oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
      values.getGateway:
-        "0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
+        "oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
      values.getGovernor:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
+        "oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      values.owner:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
+        "oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      implementationNames.0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b:
-        "ERC1967Proxy"
      implementationNames.0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E:
-        "ZkLink"
      implementationNames.oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b:
+        "ERC1967Proxy"
      implementationNames.oeth:0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E:
+        "ZkLink"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "oeth:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      address:
-        "0x5Bd51296423A9079b931414C1De65e7057326EaA"
+        "oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA"
      values.$admin:
-        "0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
+        "oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
      values.$implementation:
-        "0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"
+        "oeth:0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"
      values.$pastUpgrades.0.2.0:
-        "0x683669E5B6cDc6636673a5f7ddB68E20812216F5"
+        "oeth:0x683669E5B6cDc6636673a5f7ddB68E20812216F5"
      values.$pastUpgrades.1.2.0:
-        "0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"
+        "oeth:0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"
      values.l2Bridge:
-        "0x6aAdaA7Bf9F5283cAF3eb2E40573D1A4d02C8B15"
+        "oeth:0x6aAdaA7Bf9F5283cAF3eb2E40573D1A4d02C8B15"
      values.l2TokenBeacon:
-        "0xC9c41965710Dcc1434A7B7d44dAf6A4418E2C27d"
+        "oeth:0xC9c41965710Dcc1434A7B7d44dAf6A4418E2C27d"
      implementationNames.0x5Bd51296423A9079b931414C1De65e7057326EaA:
-        "TransparentUpgradeableProxy"
      implementationNames.0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8:
-        "L1ERC20Bridge"
      implementationNames.oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA:
+        "TransparentUpgradeableProxy"
      implementationNames.oeth:0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0x6aAdaA7Bf9F5283cAF3eb2E40573D1A4d02C8B15) {
    +++ description: None
      address:
-        "0x6aAdaA7Bf9F5283cAF3eb2E40573D1A4d02C8B15"
+        "oeth:0x6aAdaA7Bf9F5283cAF3eb2E40573D1A4d02C8B15"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "oeth:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    EOA  (0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db) {
    +++ description: None
      address:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "oeth:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      address:
-        "0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
+        "oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
      values.owner:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
+        "oeth:0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      implementationNames.0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4:
-        "ProxyAdmin"
      implementationNames.oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4:
+        "ProxyAdmin"
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      address:
-        "0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
+        "oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      values.$implementation:
-        "0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"
+        "oeth:0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"
      values.$pastUpgrades.0.2.0:
-        "0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"
+        "oeth:0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"
      values.getRemoteGateway:
-        "0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
+        "oeth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
      values.MESSAGE_SERVICE:
-        "0x4200000000000000000000000000000000000007"
+        "oeth:0x4200000000000000000000000000000000000007"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "oeth:0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      values.ZKLINK:
-        "0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
+        "oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
      implementationNames.0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c:
-        "ERC1967Proxy"
      implementationNames.0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e:
-        "OptimismL2Gateway"
      implementationNames.oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c:
+        "ERC1967Proxy"
      implementationNames.oeth:0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e:
+        "OptimismL2Gateway"
    }
```

```diff
    EOA  (0xC9c41965710Dcc1434A7B7d44dAf6A4418E2C27d) {
    +++ description: None
      address:
-        "0xC9c41965710Dcc1434A7B7d44dAf6A4418E2C27d"
+        "oeth:0xC9c41965710Dcc1434A7B7d44dAf6A4418E2C27d"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "oeth:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "oeth:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "oeth:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "oeth:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c)
    +++ description: None
```

Generated with discovered.json: 0x6ac178f2ddeffb6e5086681e2777b9463662a653

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 13963893
- current block number: 13963893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 13963893 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      address:
-        "0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
+        "scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
      values.$admin:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.$implementation:
-        "0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
+        "scr:0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
      values.$pastUpgrades.0.2.0:
-        "0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
+        "scr:0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "scr:0x0000000000000000000000000000000000000000"
      values.gateway:
-        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      values.getGateway:
-        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      values.getGovernor:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.owner:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      implementationNames.0x119B9459D9119D07c23aD06778AeaBec804Fd1a2:
-        "ERC1967Proxy"
      implementationNames.0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D:
-        "ZkLink"
      implementationNames.scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2:
+        "ERC1967Proxy"
      implementationNames.scr:0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D:
+        "ZkLink"
    }
```

```diff
    EOA  (0x3bb708D3Bdd0C997f56E9dDb11f98dc2b37423A4) {
    +++ description: None
      address:
-        "0x3bb708D3Bdd0C997f56E9dDb11f98dc2b37423A4"
+        "scr:0x3bb708D3Bdd0C997f56E9dDb11f98dc2b37423A4"
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      address:
-        "0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
+        "scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
      values.$admin:
-        "0xC4673dAbfAf04D2A430e244B63F040D27199102f"
+        "scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f"
      values.$implementation:
-        "0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"
+        "scr:0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"
      values.$pastUpgrades.0.2.0:
-        "0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"
+        "scr:0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"
      values.l2Bridge:
-        "0xC97c5E43c14D4F524347795410C299db1FA331b3"
+        "scr:0xC97c5E43c14D4F524347795410C299db1FA331b3"
      values.l2TokenBeacon:
-        "0x3bb708D3Bdd0C997f56E9dDb11f98dc2b37423A4"
+        "scr:0x3bb708D3Bdd0C997f56E9dDb11f98dc2b37423A4"
      implementationNames.0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c:
-        "TransparentUpgradeableProxy"
      implementationNames.0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca:
-        "L1ERC20Bridge"
      implementationNames.scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c:
+        "TransparentUpgradeableProxy"
      implementationNames.scr:0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0x45b62A07c525278F2ecd7915130E797B04B05C48) {
    +++ description: None
      address:
-        "0x45b62A07c525278F2ecd7915130E797B04B05C48"
+        "scr:0x45b62A07c525278F2ecd7915130E797B04B05C48"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "scr:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "scr:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    EOA  (0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144) {
    +++ description: None
      address:
-        "0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144"
+        "scr:0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144"
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      address:
-        "0xC4673dAbfAf04D2A430e244B63F040D27199102f"
+        "scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f"
      values.owner:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      implementationNames.0xC4673dAbfAf04D2A430e244B63F040D27199102f:
-        "ProxyAdmin"
      implementationNames.scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xC97c5E43c14D4F524347795410C299db1FA331b3) {
    +++ description: None
      address:
-        "0xC97c5E43c14D4F524347795410C299db1FA331b3"
+        "scr:0xC97c5E43c14D4F524347795410C299db1FA331b3"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "scr:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      address:
-        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      values.$admin:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.$implementation:
-        "0xe469c1330cEEcC375fE17E7D649eA270186D344F"
+        "scr:0xe469c1330cEEcC375fE17E7D649eA270186D344F"
      values.$pastUpgrades.0.2.0:
-        "0xe469c1330cEEcC375fE17E7D649eA270186D344F"
+        "scr:0xe469c1330cEEcC375fE17E7D649eA270186D344F"
      values.ethToken:
-        "0x0000000000000000000000000000000000000000"
+        "scr:0x0000000000000000000000000000000000000000"
      values.getRemoteGateway:
-        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
+        "scr:0x986c905087a663db3C81ad319b94c1E9dd388e92"
      values.MESSAGE_SERVICE:
-        "0x781e90f1c8Fc4611c9b7497C3B47F99Ef6969CbC"
+        "scr:0x781e90f1c8Fc4611c9b7497C3B47F99Ef6969CbC"
      values.owner:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.ZKLINK:
-        "0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
+        "scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
      implementationNames.0xd8428A59B60Df2d81514D429D57DF23293f1bCe7:
-        "ERC1967Proxy"
      implementationNames.0xe469c1330cEEcC375fE17E7D649eA270186D344F:
-        "ScrollL2Gateway"
      implementationNames.scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7:
+        "ERC1967Proxy"
      implementationNames.scr:0xe469c1330cEEcC375fE17E7D649eA270186D344F:
+        "ScrollL2Gateway"
    }
```

```diff
    EOA  (0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272) {
    +++ description: None
      address:
-        "0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272"
+        "scr:0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272"
    }
```

```diff
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      address:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
+        "scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "scr:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "scr:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "scr:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "scr:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.3:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "scr:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.4:
-        "0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144"
+        "scr:0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144"
      values.$members.5:
-        "0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272"
+        "scr:0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272"
      values.$members.6:
-        "0x45b62A07c525278F2ecd7915130E797B04B05C48"
+        "scr:0x45b62A07c525278F2ecd7915130E797B04B05C48"
      implementationNames.0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.scr:0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77:
+        "GnosisSafeProxy"
      implementationNames.scr:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "scr:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77)
    +++ description: None
```

Generated with discovered.json: 0x78b7fa04c42b1767bb6c5a6f60f341f844ab7af6

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 314504547
- current block number: 314504547

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314504547 (main branch discovery), not current.

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "arb1:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      address:
-        "0x48698A17D193bFc882395AC06a1DEdbb222F2917"
+        "arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917"
      values.owner:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      implementationNames.0x48698A17D193bFc882395AC06a1DEdbb222F2917:
-        "ProxyAdmin"
      implementationNames.arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "arb1:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    EOA  (0x6B7551DBbaE2fb728cF851baee5c3A52DF6F60a4) {
    +++ description: None
      address:
-        "0x6B7551DBbaE2fb728cF851baee5c3A52DF6F60a4"
+        "arb1:0x6B7551DBbaE2fb728cF851baee5c3A52DF6F60a4"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "arb1:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    EOA  (0x7804969714BF5Ff6356E25acF2Bcb657368c8A01) {
    +++ description: None
      address:
-        "0x7804969714BF5Ff6356E25acF2Bcb657368c8A01"
+        "arb1:0x7804969714BF5Ff6356E25acF2Bcb657368c8A01"
    }
```

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      address:
-        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      values.$admin:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      values.$implementation:
-        "0x413552461b0b2c13f117d885b52AaA2f23374B1D"
+        "arb1:0x413552461b0b2c13f117d885b52AaA2f23374B1D"
      values.$pastUpgrades.0.2.0:
-        "0xA194FB4EaB262EC9886A119609bbB2800bdD3a2E"
+        "arb1:0xA194FB4EaB262EC9886A119609bbB2800bdD3a2E"
      values.$pastUpgrades.1.2.0:
-        "0x413552461b0b2c13f117d885b52AaA2f23374B1D"
+        "arb1:0x413552461b0b2c13f117d885b52AaA2f23374B1D"
      values.ARB_SYS:
-        "0x0000000000000000000000000000000000000064"
+        "arb1:0x0000000000000000000000000000000000000064"
      values.getRemoteGateway:
-        "0x273D59aed2d793167c162E64b9162154B07583C0"
+        "arb1:0x273D59aed2d793167c162E64b9162154B07583C0"
      values.owner:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      values.ZKLINK:
-        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
+        "arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
      implementationNames.0x7bd79DEd935B542fb22c74305a4d2A293C18483a:
-        "ERC1967Proxy"
      implementationNames.0x413552461b0b2c13f117d885b52AaA2f23374B1D:
-        "ArbitrumL2Gateway"
      implementationNames.arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a:
+        "ERC1967Proxy"
      implementationNames.arb1:0x413552461b0b2c13f117d885b52AaA2f23374B1D:
+        "ArbitrumL2Gateway"
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      address:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "arb1:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "arb1:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "arb1:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "arb1:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.4:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "arb1:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.5:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "arb1:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.6:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "arb1:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "arb1:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F:
+        "GnosisSafeProxy"
      implementationNames.arb1:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0xC75EFCffEE930706daec5CaCA012551f6a1845D7) {
    +++ description: None
      address:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "arb1:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "arb1:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "arb1:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "arb1:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "arb1:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      address:
-        "0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
+        "arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
      values.$admin:
-        "0x48698A17D193bFc882395AC06a1DEdbb222F2917"
+        "arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917"
      values.$implementation:
-        "0x1202e0557A23531D09015C802e993d6423685FfB"
+        "arb1:0x1202e0557A23531D09015C802e993d6423685FfB"
      values.$pastUpgrades.0.2.0:
-        "0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"
+        "arb1:0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"
      values.$pastUpgrades.1.2.0:
-        "0x1202e0557A23531D09015C802e993d6423685FfB"
+        "arb1:0x1202e0557A23531D09015C802e993d6423685FfB"
      values.l2Bridge:
-        "0x6B7551DBbaE2fb728cF851baee5c3A52DF6F60a4"
+        "arb1:0x6B7551DBbaE2fb728cF851baee5c3A52DF6F60a4"
      values.l2TokenBeacon:
-        "0x7804969714BF5Ff6356E25acF2Bcb657368c8A01"
+        "arb1:0x7804969714BF5Ff6356E25acF2Bcb657368c8A01"
      implementationNames.0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585:
-        "TransparentUpgradeableProxy"
      implementationNames.0x1202e0557A23531D09015C802e993d6423685FfB:
-        "L1ERC20Bridge"
      implementationNames.arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585:
+        "TransparentUpgradeableProxy"
      implementationNames.arb1:0x1202e0557A23531D09015C802e993d6423685FfB:
+        "L1ERC20Bridge"
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      address:
-        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
+        "arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
      values.$admin:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      values.$implementation:
-        "0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"
+        "arb1:0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"
      values.$pastUpgrades.0.2.0:
-        "0x50efC7f1290479cb879473512D89fDC80B726211"
+        "arb1:0x50efC7f1290479cb879473512D89fDC80B726211"
      values.$pastUpgrades.1.2.0:
-        "0x04C6a52f3bf9F73618cD70F234AdB95a73325D1e"
+        "arb1:0x04C6a52f3bf9F73618cD70F234AdB95a73325D1e"
      values.$pastUpgrades.2.2.0:
-        "0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"
+        "arb1:0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"
      values.forwardFeeAllocator:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      values.gateway:
-        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      values.getGateway:
-        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      values.getGovernor:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      values.owner:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
+        "arb1:0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      implementationNames.0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A:
-        "ERC1967Proxy"
      implementationNames.0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305:
-        "ZkLink"
      implementationNames.arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A:
+        "ERC1967Proxy"
      implementationNames.arb1:0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305:
+        "ZkLink"
    }
```

```diff
+   Status: CREATED
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A)
    +++ description: None
```

Generated with discovered.json: 0xa89eba0b715cc0b589dd3a097adb2b5b007c8318

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 81058973
- current block number: 81058973

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 81058973 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      address:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      values.$implementation:
-        "0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
+        "mantle:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "mantle:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "mantle:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "mantle:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "mantle:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.4:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "mantle:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "mantle:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.$members.6:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "mantle:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "mantle:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60:
-        "GnosisSafeProxy"
      implementationNames.0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
-        "GnosisSafeL2"
      implementationNames.mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60:
+        "GnosisSafeProxy"
      implementationNames.mantle:0xfb1bffC9d739B8D520DaF37dF666da4C687191EA:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x21194Efd1D913Bc8D62F1ED9467aA0cA2a257FCe) {
    +++ description: None
      address:
-        "0x21194Efd1D913Bc8D62F1ED9467aA0cA2a257FCe"
+        "mantle:0x21194Efd1D913Bc8D62F1ED9467aA0cA2a257FCe"
    }
```

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "mantle:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    EOA  (0x321Ce902eDFC6466B224ce5D9A7Bc16858855272) {
    +++ description: None
      address:
-        "0x321Ce902eDFC6466B224ce5D9A7Bc16858855272"
+        "mantle:0x321Ce902eDFC6466B224ce5D9A7Bc16858855272"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "mantle:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      address:
-        "0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"
+        "mantle:0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"
      values.$admin:
-        "0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
+        "mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
      values.$implementation:
-        "0x7769C18828569692Dfb65affa0856533613ea458"
+        "mantle:0x7769C18828569692Dfb65affa0856533613ea458"
      values.$pastUpgrades.0.2.0:
-        "0xbfa352a683D82a04233Cc45AC1308621BA63283f"
+        "mantle:0xbfa352a683D82a04233Cc45AC1308621BA63283f"
      values.$pastUpgrades.1.2.0:
-        "0x7769C18828569692Dfb65affa0856533613ea458"
+        "mantle:0x7769C18828569692Dfb65affa0856533613ea458"
      values.l2Bridge:
-        "0x321Ce902eDFC6466B224ce5D9A7Bc16858855272"
+        "mantle:0x321Ce902eDFC6466B224ce5D9A7Bc16858855272"
      values.l2TokenBeacon:
-        "0x21194Efd1D913Bc8D62F1ED9467aA0cA2a257FCe"
+        "mantle:0x21194Efd1D913Bc8D62F1ED9467aA0cA2a257FCe"
      implementationNames.0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2:
-        "TransparentUpgradeableProxy"
      implementationNames.0x7769C18828569692Dfb65affa0856533613ea458:
-        "L1ERC20Bridge"
      implementationNames.mantle:0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2:
+        "TransparentUpgradeableProxy"
      implementationNames.mantle:0x7769C18828569692Dfb65affa0856533613ea458:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "mantle:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    EOA  (0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db) {
    +++ description: None
      address:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "mantle:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "mantle:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "mantle:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      address:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "mantle:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      values.$admin:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      values.$implementation:
-        "0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"
+        "mantle:0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"
      values.$pastUpgrades.0.2.0:
-        "0x5715Dec4cd747675E47b969D3a15aab909b8ce05"
+        "mantle:0x5715Dec4cd747675E47b969D3a15aab909b8ce05"
      values.$pastUpgrades.1.2.0:
-        "0x85079cb83B6cadba34e64bc0f24493F49D8b1F4e"
+        "mantle:0x85079cb83B6cadba34e64bc0f24493F49D8b1F4e"
      values.$pastUpgrades.2.2.0:
-        "0xa8486096C719024D4eB2262A45AAc5cA8A256Cd6"
+        "mantle:0xa8486096C719024D4eB2262A45AAc5cA8A256Cd6"
      values.$pastUpgrades.3.2.0:
-        "0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"
+        "mantle:0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"
      values.forwardFeeAllocator:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      values.gateway:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.getGateway:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.getGovernor:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      values.owner:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      implementationNames.0xD784d7128B46B60Ca7d8BdC17dCEC94917455657:
-        "ERC1967Proxy"
      implementationNames.0x0C04046546C46652969Aa9eB4BFB758cFDf1e821:
-        "ZkLink"
      implementationNames.mantle:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657:
+        "ERC1967Proxy"
      implementationNames.mantle:0x0C04046546C46652969Aa9eB4BFB758cFDf1e821:
+        "ZkLink"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "mantle:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      address:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.$admin:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      values.$implementation:
-        "0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
+        "mantle:0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
      values.$pastUpgrades.0.2.0:
-        "0x55fa5276c44c1B465196898b144524C9c852235E"
+        "mantle:0x55fa5276c44c1B465196898b144524C9c852235E"
      values.$pastUpgrades.1.2.0:
-        "0x09CB6C5A235939258e3F6Ae2989cf6f26EeE1c72"
+        "mantle:0x09CB6C5A235939258e3F6Ae2989cf6f26EeE1c72"
      values.$pastUpgrades.2.2.0:
-        "0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
+        "mantle:0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"
      values.ethToken:
-        "0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111"
+        "mantle:0xdEAddEaDdeadDEadDEADDEAddEADDEAddead1111"
      values.getRemoteGateway:
-        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "mantle:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      values.MESSAGE_SERVICE:
-        "0x4200000000000000000000000000000000000007"
+        "mantle:0x4200000000000000000000000000000000000007"
      values.owner:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      values.ZKLINK:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "mantle:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      implementationNames.0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0:
-        "ERC1967Proxy"
      implementationNames.0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D:
-        "MantleL2Gateway"
      implementationNames.mantle:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0:
+        "ERC1967Proxy"
      implementationNames.mantle:0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D:
+        "MantleL2Gateway"
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      address:
-        "0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
+        "mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
      values.owner:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
+        "mantle:0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      implementationNames.0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82:
-        "ProxyAdmin"
      implementationNames.mantle:0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "mantle:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82)
    +++ description: None
```

Generated with discovered.json: 0x06dafcae6b87407f4cffee23f7575f2edfa51b90

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 4745686
- current block number: 4745686

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4745686 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      address:
-        "0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
+        "manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
      values.owner:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      implementationNames.0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05:
-        "ProxyAdmin"
      implementationNames.manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "manta:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      address:
-        "0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
+        "manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
      values.$admin:
-        "0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
+        "manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
      values.$implementation:
-        "0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"
+        "manta:0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"
      values.$pastUpgrades.0.2.0:
-        "0x0d53cE63f3A72879d543ed6272A081308A731470"
+        "manta:0x0d53cE63f3A72879d543ed6272A081308A731470"
      values.$pastUpgrades.1.2.0:
-        "0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"
+        "manta:0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"
      values.l2Bridge:
-        "0xa898E175CfDE9C6ABfCF5948eEfBA1B852eE5B09"
+        "manta:0xa898E175CfDE9C6ABfCF5948eEfBA1B852eE5B09"
      values.l2TokenBeacon:
-        "0x7a646f3C9b0f50A70513636BdfCB6cC12e6D406F"
+        "manta:0x7a646f3C9b0f50A70513636BdfCB6cC12e6D406F"
      implementationNames.0x44a65dc12865A1e5249b45b4868f32b0E37168FF:
-        "TransparentUpgradeableProxy"
      implementationNames.0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c:
-        "L1ERC20Bridge"
      implementationNames.manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF:
+        "TransparentUpgradeableProxy"
      implementationNames.manta:0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c:
+        "L1ERC20Bridge"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "manta:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      address:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "manta:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "manta:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "manta:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "manta:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "manta:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.4:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "manta:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.5:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "manta:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      values.$members.6:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "manta:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.7:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "manta:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      implementationNames.0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3:
-        ""
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        ""
      implementationNames.manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3:
+        ""
      implementationNames.manta:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        ""
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "manta:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    EOA  (0x7a646f3C9b0f50A70513636BdfCB6cC12e6D406F) {
    +++ description: None
      address:
-        "0x7a646f3C9b0f50A70513636BdfCB6cC12e6D406F"
+        "manta:0x7a646f3C9b0f50A70513636BdfCB6cC12e6D406F"
    }
```

```diff
    EOA  (0xa898E175CfDE9C6ABfCF5948eEfBA1B852eE5B09) {
    +++ description: None
      address:
-        "0xa898E175CfDE9C6ABfCF5948eEfBA1B852eE5B09"
+        "manta:0xa898E175CfDE9C6ABfCF5948eEfBA1B852eE5B09"
    }
```

```diff
    EOA  (0xC75EFCffEE930706daec5CaCA012551f6a1845D7) {
    +++ description: None
      address:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "manta:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "manta:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "manta:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      address:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      values.$admin:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      values.$implementation:
-        "0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
+        "manta:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
      values.$pastUpgrades.0.2.0:
-        "0x5715Dec4cd747675E47b969D3a15aab909b8ce05"
+        "manta:0x5715Dec4cd747675E47b969D3a15aab909b8ce05"
      values.$pastUpgrades.1.2.0:
-        "0xe89635a7339bf46198f76b17bCFdAD977699cc13"
+        "manta:0xe89635a7339bf46198f76b17bCFdAD977699cc13"
      values.$pastUpgrades.2.2.0:
-        "0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
+        "manta:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
      values.forwardFeeAllocator:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      values.gateway:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.getGateway:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.getGovernor:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      values.owner:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      implementationNames.0xD784d7128B46B60Ca7d8BdC17dCEC94917455657:
-        "ERC1967Proxy"
      implementationNames.0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585:
-        "ZkLink"
      implementationNames.manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657:
+        "ERC1967Proxy"
      implementationNames.manta:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585:
+        "ZkLink"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "manta:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      address:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      values.$admin:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      values.$implementation:
-        "0x50efC7f1290479cb879473512D89fDC80B726211"
+        "manta:0x50efC7f1290479cb879473512D89fDC80B726211"
      values.$pastUpgrades.0.2.0:
-        "0x55fa5276c44c1B465196898b144524C9c852235E"
+        "manta:0x55fa5276c44c1B465196898b144524C9c852235E"
      values.$pastUpgrades.1.2.0:
-        "0xbfa352a683D82a04233Cc45AC1308621BA63283f"
+        "manta:0xbfa352a683D82a04233Cc45AC1308621BA63283f"
      values.$pastUpgrades.2.2.0:
-        "0x55fa5276c44c1B465196898b144524C9c852235E"
+        "manta:0x55fa5276c44c1B465196898b144524C9c852235E"
      values.$pastUpgrades.3.2.0:
-        "0x50efC7f1290479cb879473512D89fDC80B726211"
+        "manta:0x50efC7f1290479cb879473512D89fDC80B726211"
      values.getRemoteGateway:
-        "0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
+        "manta:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      values.MESSAGE_SERVICE:
-        "0x4200000000000000000000000000000000000007"
+        "manta:0x4200000000000000000000000000000000000007"
      values.owner:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
+        "manta:0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      values.ZKLINK:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      implementationNames.0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0:
-        "ERC1967Proxy"
      implementationNames.0x50efC7f1290479cb879473512D89fDC80B726211:
-        "OptimismL2Gateway"
      implementationNames.manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0:
+        "ERC1967Proxy"
      implementationNames.manta:0x50efC7f1290479cb879473512D89fDC80B726211:
+        "OptimismL2Gateway"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "manta:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0)
    +++ description: None
```

Generated with discovered.json: 0x258d1647bd939a6bdbc3923f9226a6c5c29a1c36

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 57470008
- current block number: 57470008

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 57470008 (main branch discovery), not current.

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "zksync:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      address:
-        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
+        "zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      values.$implementation:
-        "0x1727c2c531cf966f902E5927b98490fDFb3b2b70"
+        "zksync:0x1727c2c531cf966f902E5927b98490fDFb3b2b70"
      values.$members.0:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "zksync:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$members.1:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "zksync:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.2:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "zksync:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "zksync:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.4:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "zksync:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.5:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "zksync:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.6:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "zksync:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.7:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "zksync:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      implementationNames.0x3334552599C9aA1FE08CfF276A02033FF37646ca:
-        "GnosisSafeProxy"
      implementationNames.0x1727c2c531cf966f902E5927b98490fDFb3b2b70:
-        "GnosisSafeL2"
      implementationNames.zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca:
+        "GnosisSafeProxy"
      implementationNames.zksync:0x1727c2c531cf966f902E5927b98490fDFb3b2b70:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "zksync:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "zksync:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      address:
-        "0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
+        "zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
      values.$admin:
-        "0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
+        "zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
      values.$implementation:
-        "0xdBA32e62e929a7e2Fa65782F812416CA65208E40"
+        "zksync:0xdBA32e62e929a7e2Fa65782F812416CA65208E40"
      values.$pastUpgrades.0.2.0:
-        "0x022c9D356d6B020D3128de430458A28C7183a13d"
+        "zksync:0x022c9D356d6B020D3128de430458A28C7183a13d"
      values.$pastUpgrades.1.2.0:
-        "0xdBA32e62e929a7e2Fa65782F812416CA65208E40"
+        "zksync:0xdBA32e62e929a7e2Fa65782F812416CA65208E40"
      implementationNames.0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08:
-        "TransparentUpgradeableProxy"
      implementationNames.0xdBA32e62e929a7e2Fa65782F812416CA65208E40:
-        ""
      implementationNames.zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08:
+        "TransparentUpgradeableProxy"
      implementationNames.zksync:0xdBA32e62e929a7e2Fa65782F812416CA65208E40:
+        ""
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      address:
-        "0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
+        "zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
      values.$admin:
-        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
+        "zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      values.$implementation:
-        "0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"
+        "zksync:0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"
      values.$pastUpgrades.0.2.0:
-        "0x1D3A82B3BDE1d23D3989b77325C4875395c9D6a9"
+        "zksync:0x1D3A82B3BDE1d23D3989b77325C4875395c9D6a9"
      values.$pastUpgrades.1.2.0:
-        "0xCaAeA20e1e35214342f4Efe87d3912493E3e1CE5"
+        "zksync:0xCaAeA20e1e35214342f4Efe87d3912493E3e1CE5"
      values.$pastUpgrades.2.2.0:
-        "0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"
+        "zksync:0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"
      implementationNames.0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A:
-        "ERC1967Proxy"
      implementationNames.0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E:
-        ""
      implementationNames.zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A:
+        "ERC1967Proxy"
      implementationNames.zksync:0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E:
+        ""
    }
```

```diff
    EOA  (0xC75EFCffEE930706daec5CaCA012551f6a1845D7) {
    +++ description: None
      address:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "zksync:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "zksync:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5) {
    +++ description: None
      address:
-        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
+        "zksync:0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "zksync:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      address:
-        "0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
+        "zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
      values.owner:
-        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
+        "zksync:0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      implementationNames.0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98:
-        "ProxyAdmin"
      implementationNames.zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "zksync:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98)
    +++ description: None
```

Generated with discovered.json: 0xdb9e46d55a65bd7c0948c9be51d02d0d747d7b24

# Diff at Mon, 14 Jul 2025 12:47:20 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 16435499
- current block number: 16435499

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16435499 (main branch discovery), not current.

```diff
    EOA  (0x17887788E01A1192a26F636Cfcfc033c7Bb42348) {
    +++ description: None
      address:
-        "0x17887788E01A1192a26F636Cfcfc033c7Bb42348"
+        "blastmainnet:0x17887788E01A1192a26F636Cfcfc033c7Bb42348"
    }
```

```diff
    EOA  (0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9) {
    +++ description: None
      address:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "blastmainnet:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
    }
```

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      address:
-        "0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
+        "blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
      values.$admin:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      values.$implementation:
-        "0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"
+        "blastmainnet:0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"
      values.$pastUpgrades.0.2.0:
-        "0x35E808DB3A37eec12ecF6A22Cc951C9F867f1D64"
+        "blastmainnet:0x35E808DB3A37eec12ecF6A22Cc951C9F867f1D64"
      values.$pastUpgrades.1.2.0:
-        "0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"
+        "blastmainnet:0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "blastmainnet:0x0000000000000000000000000000000000000000"
      values.gateway:
-        "0x3f64e2e09732969813904a8473074CFADeE66AF1"
+        "blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1"
      values.getGateway:
-        "0x3f64e2e09732969813904a8473074CFADeE66AF1"
+        "blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1"
      values.getGovernor:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      values.owner:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      implementationNames.0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD:
-        "ERC1967Proxy"
      implementationNames.0xDe4Be50Bfe9503180231357Eab19d709F8F73C66:
-        "ZkLink"
      implementationNames.blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD:
+        "ERC1967Proxy"
      implementationNames.blastmainnet:0xDe4Be50Bfe9503180231357Eab19d709F8F73C66:
+        "ZkLink"
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      address:
-        "0x3f64e2e09732969813904a8473074CFADeE66AF1"
+        "blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1"
      values.$admin:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      values.$implementation:
-        "0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"
+        "blastmainnet:0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"
      values.$pastUpgrades.0.2.0:
-        "0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"
+        "blastmainnet:0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"
      values.getRemoteGateway:
-        "0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
+        "blastmainnet:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
      values.MESSAGE_SERVICE:
-        "0x4200000000000000000000000000000000000007"
+        "blastmainnet:0x4200000000000000000000000000000000000007"
      values.owner:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      values.ZKLINK:
-        "0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
+        "blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
      implementationNames.0x3f64e2e09732969813904a8473074CFADeE66AF1:
-        "ERC1967Proxy"
      implementationNames.0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD:
-        "OptimismL2Gateway"
      implementationNames.blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1:
+        "ERC1967Proxy"
      implementationNames.blastmainnet:0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD:
+        "OptimismL2Gateway"
    }
```

```diff
    EOA  (0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5) {
    +++ description: None
      address:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "blastmainnet:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
    }
```

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      address:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      values.$implementation:
-        "0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
+        "blastmainnet:0x3E5c63644E683549055b9Be8653de26E0B4CD36E"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "blastmainnet:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "blastmainnet:0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "blastmainnet:0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.3:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "blastmainnet:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      values.$members.4:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "blastmainnet:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.5:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "blastmainnet:0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.6:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "blastmainnet:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.$members.7:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "blastmainnet:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      implementationNames.0x730200f698cc8Ff16C00F4E8520Fd780B916D50E:
-        "GnosisSafeProxy"
      implementationNames.0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
-        "GnosisSafeL2"
      implementationNames.blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E:
+        "GnosisSafeProxy"
      implementationNames.blastmainnet:0x3E5c63644E683549055b9Be8653de26E0B4CD36E:
+        "GnosisSafeL2"
    }
```

```diff
    EOA  (0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10) {
    +++ description: None
      address:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "blastmainnet:0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
    }
```

```diff
    EOA  (0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db) {
    +++ description: None
      address:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "blastmainnet:0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      address:
-        "0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
+        "blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
      values.$admin:
-        "0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
+        "blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
      values.$implementation:
-        "0xc24864769346073f5fEf0386A18734F0eF5503F5"
+        "blastmainnet:0xc24864769346073f5fEf0386A18734F0eF5503F5"
      values.$pastUpgrades.0.2.0:
-        "0x4D7012d5C62c351804CCe49c2d7C09A401fD3deC"
+        "blastmainnet:0x4D7012d5C62c351804CCe49c2d7C09A401fD3deC"
      values.$pastUpgrades.1.2.0:
-        "0xc24864769346073f5fEf0386A18734F0eF5503F5"
+        "blastmainnet:0xc24864769346073f5fEf0386A18734F0eF5503F5"
      values.l2Bridge:
-        "0x17887788E01A1192a26F636Cfcfc033c7Bb42348"
+        "blastmainnet:0x17887788E01A1192a26F636Cfcfc033c7Bb42348"
      values.l2TokenBeacon:
-        "0xf7866c804932c93BFcc6f6f8B965bF52a2377bd9"
+        "blastmainnet:0xf7866c804932c93BFcc6f6f8B965bF52a2377bd9"
      implementationNames.0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b:
-        "TransparentUpgradeableProxy"
      implementationNames.0xc24864769346073f5fEf0386A18734F0eF5503F5:
-        "L1ERC20Bridge"
      implementationNames.blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b:
+        "TransparentUpgradeableProxy"
      implementationNames.blastmainnet:0xc24864769346073f5fEf0386A18734F0eF5503F5:
+        "L1ERC20Bridge"
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      address:
-        "0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
+        "blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
      values.owner:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
+        "blastmainnet:0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      implementationNames.0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19:
-        "ProxyAdmin"
      implementationNames.blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19:
+        "ProxyAdmin"
    }
```

```diff
    EOA  (0xC75EFCffEE930706daec5CaCA012551f6a1845D7) {
    +++ description: None
      address:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "blastmainnet:0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
    }
```

```diff
    EOA  (0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5) {
    +++ description: None
      address:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "blastmainnet:0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
    }
```

```diff
    EOA  (0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92) {
    +++ description: None
      address:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "blastmainnet:0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
    }
```

```diff
    EOA  (0xf7866c804932c93BFcc6f6f8B965bF52a2377bd9) {
    +++ description: None
      address:
-        "0xf7866c804932c93BFcc6f6f8B965bF52a2377bd9"
+        "blastmainnet:0xf7866c804932c93BFcc6f6f8B965bF52a2377bd9"
    }
```

```diff
    EOA  (0xF801886AE2e127A269B0F11892edb54F692d02dF) {
    +++ description: None
      address:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "blastmainnet:0xF801886AE2e127A269B0F11892edb54F692d02dF"
    }
```

```diff
+   Status: CREATED
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19)
    +++ description: None
```

Generated with discovered.json: 0x01e77a77007f3ab3e9f41dee9fdf767ffacedd9a

# Diff at Fri, 04 Jul 2025 13:17:49 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f3be48c7969ce9c9727876024c540666c2956e91 block: 81058973
- current block number: 81058973

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 81058973 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes.0:
-        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
+        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
      implementationNames.0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60:
-        "SafeProxy"
+        "GnosisSafeProxy"
    }
```

Generated with discovered.json: 0xc4cf712cfdb569b346537f373b43afc63aab2fe2

# Diff at Fri, 04 Jul 2025 12:19:31 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22022360
- current block number: 22022360

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22022360 (main branch discovery), not current.

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "ethereum:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
+        "eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
    }
```

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
+        "eth:0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E"
      receivedPermissions.1.from:
-        "ethereum:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
+        "eth:0x668e8F67adB8219e1816C2E5bBEa055A78AF3026"
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "eth:0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      receivedPermissions.1.from:
-        "ethereum:0x273D59aed2d793167c162E64b9162154B07583C0"
+        "eth:0x273D59aed2d793167c162E64b9162154B07583C0"
      receivedPermissions.2.from:
-        "ethereum:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
+        "eth:0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
      receivedPermissions.3.from:
-        "ethereum:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
+        "eth:0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
      receivedPermissions.4.from:
-        "ethereum:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
+        "eth:0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      receivedPermissions.5.from:
-        "ethereum:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
+        "eth:0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      receivedPermissions.6.from:
-        "ethereum:0x83Bc7394738A7A084081aF22EEC0051908c0055c"
+        "eth:0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      receivedPermissions.7.from:
-        "ethereum:0x986c905087a663db3C81ad319b94c1E9dd388e92"
+        "eth:0x986c905087a663db3C81ad319b94c1E9dd388e92"
      receivedPermissions.8.via.0.address:
-        "ethereum:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
+        "eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
      receivedPermissions.8.from:
-        "ethereum:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
+        "eth:0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
      receivedPermissions.9.from:
-        "ethereum:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "eth:0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      receivedPermissions.10.from:
-        "ethereum:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
+        "eth:0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      directlyReceivedPermissions.0.from:
-        "ethereum:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
+        "eth:0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
    }
```

Generated with discovered.json: 0xbddaa93f509b712c0f23d1051c536da16f19f1e6

# Diff at Fri, 04 Jul 2025 12:19:30 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 133041012
- current block number: 133041012

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 133041012 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      receivedPermissions.0.from:
-        "optimism:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
+        "oeth:0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
      receivedPermissions.1.via.0.address:
-        "optimism:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
+        "oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
      receivedPermissions.1.from:
-        "optimism:0x5Bd51296423A9079b931414C1De65e7057326EaA"
+        "oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA"
      directlyReceivedPermissions.0.from:
-        "optimism:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
+        "oeth:0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
    }
```

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      receivedPermissions.0.from:
-        "optimism:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
+        "oeth:0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c"
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "optimism:0x5Bd51296423A9079b931414C1De65e7057326EaA"
+        "oeth:0x5Bd51296423A9079b931414C1De65e7057326EaA"
    }
```

Generated with discovered.json: 0xe18aedddc442ddab1864e0ed4a7c6058441016a9

# Diff at Fri, 04 Jul 2025 12:19:30 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 13963893
- current block number: 13963893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 13963893 (main branch discovery), not current.

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "scroll:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
+        "scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
    }
```

```diff
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      receivedPermissions.0.from:
-        "scroll:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
+        "scr:0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
      receivedPermissions.1.via.0.address:
-        "scroll:0xC4673dAbfAf04D2A430e244B63F040D27199102f"
+        "scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f"
      receivedPermissions.1.from:
-        "scroll:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
+        "scr:0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
      receivedPermissions.2.from:
-        "scroll:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "scr:0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      directlyReceivedPermissions.0.from:
-        "scroll:0xC4673dAbfAf04D2A430e244B63F040D27199102f"
+        "scr:0xC4673dAbfAf04D2A430e244B63F040D27199102f"
    }
```

Generated with discovered.json: 0xfc6d33d131a7559872b438b64062a4b692bb0937

# Diff at Fri, 04 Jul 2025 12:19:30 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 314504547
- current block number: 314504547

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314504547 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "arbitrum:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
+        "arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      receivedPermissions.0.from:
-        "arbitrum:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "arb1:0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      receivedPermissions.1.via.0.address:
-        "arbitrum:0x48698A17D193bFc882395AC06a1DEdbb222F2917"
+        "arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917"
      receivedPermissions.1.from:
-        "arbitrum:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
+        "arb1:0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
      receivedPermissions.2.from:
-        "arbitrum:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
+        "arb1:0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
      directlyReceivedPermissions.0.from:
-        "arbitrum:0x48698A17D193bFc882395AC06a1DEdbb222F2917"
+        "arb1:0x48698A17D193bFc882395AC06a1DEdbb222F2917"
    }
```

Generated with discovered.json: 0x1d8e482612dca3553b3c4b736b8a6b1664a9f628

# Diff at Fri, 04 Jul 2025 12:19:30 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 4745686
- current block number: 4745686

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4745686 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "mantapacific:0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
+        "manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "mantapacific:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
+        "manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
      receivedPermissions.0.from:
-        "mantapacific:0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
+        "manta:0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
      receivedPermissions.1.from:
-        "mantapacific:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "manta:0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      receivedPermissions.2.from:
-        "mantapacific:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "manta:0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      directlyReceivedPermissions.0.from:
-        "mantapacific:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
+        "manta:0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
    }
```

Generated with discovered.json: 0xfc62f2799fa576164095eeba4d9497fa19bb78ff

# Diff at Fri, 04 Jul 2025 12:19:30 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 57470008
- current block number: 57470008

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 57470008 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      receivedPermissions.0.via.0.address:
-        "zksync2:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
+        "zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
      receivedPermissions.0.from:
-        "zksync2:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
+        "zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
      receivedPermissions.1.from:
-        "zksync2:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
+        "zksync:0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
      directlyReceivedPermissions.0.from:
-        "zksync2:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
+        "zksync:0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "zksync2:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
+        "zksync:0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
    }
```

Generated with discovered.json: 0x93a68943b669522577113ccb8863b9243952db5e

# Diff at Fri, 04 Jul 2025 12:19:30 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 16435499
- current block number: 16435499

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16435499 (main branch discovery), not current.

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      receivedPermissions.0.from:
-        "blast:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
+        "blastmainnet:0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
      receivedPermissions.1.from:
-        "blast:0x3f64e2e09732969813904a8473074CFADeE66AF1"
+        "blastmainnet:0x3f64e2e09732969813904a8473074CFADeE66AF1"
      receivedPermissions.2.via.0.address:
-        "blast:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
+        "blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
      receivedPermissions.2.from:
-        "blast:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
+        "blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
      directlyReceivedPermissions.0.from:
-        "blast:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
+        "blastmainnet:0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      directlyReceivedPermissions.0.from:
-        "blast:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
+        "blastmainnet:0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
    }
```

Generated with discovered.json: 0xbc8527043577a887e2a08f57dda91ca40aa65648

# Diff at Wed, 18 Jun 2025 12:24:56 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a8e4f22a1441bd5040898cc3d3d62b3582942b65 block: 80670848
- current block number: 81058973

## Description

config: wasmmoduleroot map updated.

## Watched changes

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes.0:
-        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
+        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
      implementationNames.0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60:
-        "GnosisSafeProxy"
+        "SafeProxy"
    }
```

Generated with discovered.json: 0xc8f4a269e311ca5e1327403aeac60fd55590e4bc

# Diff at Wed, 11 Jun 2025 10:36:44 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9d1575fea6364921032f9ded0a049bdf9fc57604 block: 80670848
- current block number: 80670848

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 80670848 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes.0:
-        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
+        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
      implementationNames.0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60:
-        "SafeProxy"
+        "GnosisSafeProxy"
    }
```

Generated with discovered.json: 0x1face9b0e1b5c077a88bec89a53cd80caa9b9d2f

# Diff at Mon, 09 Jun 2025 12:27:16 GMT:

- chain: mantle
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@7cc006dadcc55e6cce3be3eb03d491835943fb43 block: 79284086
- current block number: 80670848

## Description

zklinknova mantleOwner changed.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 79284086 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes.0:
-        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
+        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
      implementationNames.0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60:
-        "GnosisSafeProxy"
+        "SafeProxy"
    }
```

Generated with discovered.json: 0x649b980aef955e54966a92474b74daf2e514c53d

# Diff at Fri, 30 May 2025 06:44:11 GMT:

- chain: linea
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4d8c436027d17df0f9b76843cd6deb1888fa381 block: 17565279
- current block number: 19494394

## Description

upgrade to an unverified implementation.

hardcoded validators, parking original `validators` config.jsonc snippet here because the comments are broken
```
"handler": {
  "type": "event",
  "select": "validatorAddress",
  "add": {
    "event": "ValidatorStatusUpdate",
    "where": ["=", "#isActive", true]
  },
  "remove": {
    "event": "ValidatorStatusUpdate",
    "where": ["!=", "#isActive", true]
  }
}
```

## Watched changes

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      sourceHashes:
-        ["0xcd2dee9d49d75aa37138514c1f32d29c60222002963e0c0a7e1a815dff00444f","0x28d2bbb6847ab4d4dfc220d056bad884fa0fb9d713ee16b26a55e0e48e494d73"]
      values.$implementation.3:
-        "0x9f2E11F287733c4EF5B9A6ED923b780c28062727"
+        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.$implementation.2:
-        "0x495220D99B432b0de3e1F1fe206AA0E26A051C63"
+        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.$implementation.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.$implementation.0:
-        "0xB76Ee80B3344D86580C990638bDE1915E58d2c6f"
+        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.$pastUpgrades.6:
+        ["2024-05-22T15:53:09.000Z","0x63cc92d7d7f235ed4094027a72b93973cb159c4cca509f669668032a0b6d9e96",["0xB76Ee80B3344D86580C990638bDE1915E58d2c6f","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x495220D99B432b0de3e1F1fe206AA0E26A051C63","0x9f2E11F287733c4EF5B9A6ED923b780c28062727"]]
      values.$pastUpgrades.5.2.3:
-        "0x9f2E11F287733c4EF5B9A6ED923b780c28062727"
+        "0x841f709F4219a1283300c0250cA7c582aD2B289c"
      values.$pastUpgrades.5.2.2:
-        "0x495220D99B432b0de3e1F1fe206AA0E26A051C63"
+        "0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0"
      values.$pastUpgrades.5.2.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "0x73B076425025A3Bf059001D5bE0E21384C8cf049"
      values.$pastUpgrades.5.2.0:
-        "0xB76Ee80B3344D86580C990638bDE1915E58d2c6f"
+        "0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"
      values.$pastUpgrades.5.1:
-        "2024-05-22T15:53:09.000Z"
+        "2024-03-04T03:26:13.000Z"
      values.$pastUpgrades.5.0:
-        "0x63cc92d7d7f235ed4094027a72b93973cb159c4cca509f669668032a0b6d9e96"
+        "0x33b1bba23b3c4bf16fb2b10b47dfda138dc2ff659fc32e2d0926b716e76f3dbc"
      values.$pastUpgrades.4.2:
-        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]
+        "0xc126f92dc36c78ecb4aac331b0cc9e92ba1693d8b1a83981f4cb789cd1c55a6b"
      values.$pastUpgrades.4.1:
-        "2024-03-04T03:26:13.000Z"
+        ["0x6a91814E3481967Ea350398cf748aB845DF43c05","0xF3d053C29666D653Fa8629190579844BffE9FB92","0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e","0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"]
      values.$pastUpgrades.4.0:
-        "0x33b1bba23b3c4bf16fb2b10b47dfda138dc2ff659fc32e2d0926b716e76f3dbc"
+        "2025-05-14T03:35:45.000Z"
      values.$upgradeCount:
-        6
+        7
      values.facetAddresses.3:
-        "0x9f2E11F287733c4EF5B9A6ED923b780c28062727"
+        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.facetAddresses.2:
-        "0x495220D99B432b0de3e1F1fe206AA0E26A051C63"
+        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
      values.facetAddresses.1:
-        "0xF3d053C29666D653Fa8629190579844BffE9FB92"
+        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.facetAddresses.0:
-        "0xB76Ee80B3344D86580C990638bDE1915E58d2c6f"
+        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.facets.3.addr:
-        "0xB76Ee80B3344D86580C990638bDE1915E58d2c6f"
+        "0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488"
      values.facets.3.selectors.12:
-        "0xbe6f11cf"
      values.facets.3.selectors.11:
-        "0x17338945"
      values.facets.3.selectors.10:
-        "0x1cc5d103"
      values.facets.3.selectors.9:
-        "0x64bf8d66"
      values.facets.3.selectors.8:
-        "0x0e18b681"
      values.facets.3.selectors.7:
-        "0xf235757f"
      values.facets.3.selectors.6:
-        "0xe58bb639"
      values.facets.3.selectors.5:
-        "0x19b25add"
      values.facets.3.selectors.4:
-        "0x90646b4a"
+        "0x6a74f6f5"
      values.facets.3.selectors.3:
-        "0x27ae4c16"
+        "0x97c09d34"
      values.facets.3.selectors.2:
-        "0xa9f6d941"
+        "0xc3d93e7c"
      values.facets.3.selectors.1:
-        "0x4623c91d"
+        "0x93406cf2"
      values.facets.3.selectors.0:
-        "0x4dd18bf5"
+        "0x7f61885c"
      values.facets.1.addr:
-        "0x495220D99B432b0de3e1F1fe206AA0E26A051C63"
+        "0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e"
      values.facets.0.addr:
-        "0x9f2E11F287733c4EF5B9A6ED923b780c28062727"
+        "0x6a91814E3481967Ea350398cf748aB845DF43c05"
      values.facets.0.selectors.12:
+        "0xbe6f11cf"
      values.facets.0.selectors.11:
+        "0x17338945"
      values.facets.0.selectors.10:
+        "0x1cc5d103"
      values.facets.0.selectors.9:
+        "0x64bf8d66"
      values.facets.0.selectors.8:
+        "0x0e18b681"
      values.facets.0.selectors.7:
+        "0xf235757f"
      values.facets.0.selectors.6:
+        "0xe58bb639"
      values.facets.0.selectors.5:
+        "0x19b25add"
      values.facets.0.selectors.4:
-        "0x6a74f6f5"
+        "0x90646b4a"
      values.facets.0.selectors.3:
-        "0x97c09d34"
+        "0x27ae4c16"
      values.facets.0.selectors.2:
-        "0xc3d93e7c"
+        "0xa9f6d941"
      values.facets.0.selectors.1:
-        "0x93406cf2"
+        "0x4623c91d"
      values.facets.0.selectors.0:
-        "0x7f61885c"
+        "0x4dd18bf5"
      values.FORWARD_REQUEST_TYPE_HASH:
-        "0xe0aaca1722ef50bb0c9b032e5b16ce2b79fa9f23638835456b27fd6894f8292c"
      implementationNames.0xB76Ee80B3344D86580C990638bDE1915E58d2c6f:
-        "AdminFacet"
      implementationNames.0x495220D99B432b0de3e1F1fe206AA0E26A051C63:
-        "MailboxFacet"
      implementationNames.0x9f2E11F287733c4EF5B9A6ED923b780c28062727:
-        "ExecutorFacet"
      implementationNames.0x6a91814E3481967Ea350398cf748aB845DF43c05:
+        ""
      implementationNames.0xa3A4de013fbC21F46a3AB0F504dcEFfAd217252e:
+        ""
      implementationNames.0xFF6e83e6A5cc362b8B40d819fBE7840aD13A3488:
+        ""
      unverified:
+        true
    }
```

## Source code changes

```diff
.../zkLink/AdminFacet.1.sol => /dev/null           | 1970 --------------------
 .../zkLink/ExecutorFacet.4.sol => /dev/null        |  949 ----------
 .../zkLink/MailboxFacet.3.sol => /dev/null         | 1851 ------------------
 3 files changed, 4770 deletions(-)
```

Generated with discovered.json: 0x756db9bdb68a59ec6cbfc001e0ee7e778c29d03e

# Diff at Wed, 28 May 2025 11:34:48 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@13b95854804f5ec749939a5230d24dfeedf19d1e block: 17565279
- current block number: 17565279

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17565279 (main branch discovery), not current.

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      sourceHashes.4:
-        "0xb6a5aa1fb38aec46fe13d3e977cb8a06b3e3fd7e5c1ec2ef87f58fa4d21d3f45"
      sourceHashes.3:
-        "0xe7e19467e9bc94a61947db08bfecea640d85dd166beac055385b877417dfbd71"
      sourceHashes.2:
-        "0xbe5fe6b595b02be18ecb35c95a6b4b18c75aa4a08ab3cf035b72e9e5f71109d9"
      sourceHashes.1:
-        "0x0aeeb5887677b09d5c9b6dfb6fd52bf2c97728ae0aedb533baab3f7fe0653ac3"
+        "0x28d2bbb6847ab4d4dfc220d056bad884fa0fb9d713ee16b26a55e0e48e494d73"
    }
```

Generated with discovered.json: 0xc1e61ab6f4e52b5081e6a264f79be6ff5a21fba0

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: optimism
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 133041012
- current block number: 133041012

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 133041012 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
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
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0xfec80eab3b98d0bce09d30018673d404744ee094

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: scroll
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 13963893
- current block number: 13963893

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 13963893 (main branch discovery), not current.

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x84f9010162dafe3c7a6a70f944322af52eeeb4c9

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 314504547
- current block number: 314504547

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314504547 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0xe5f58b19f3cbfd46b90229e35f0c3829207e95e2

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: mantle
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 79284086
- current block number: 79284086

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 79284086 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x0fdf5ab991c31117b41a79c2076ebc2631580e64

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: mantapacific
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 4745686
- current block number: 4745686

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4745686 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x0c460ae0b6f0c04088ff4d5b1d5f554be3d258da

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: zksync2
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 57470008
- current block number: 57470008

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 57470008 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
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
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x13d6420aa5eb72feba2102a06ee896b9aca98e2d

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: blast
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 16435499
- current block number: 16435499

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16435499 (main branch discovery), not current.

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0x82d421c2a4ba290aefc28dd6b5a55bd6ed25849f

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: linea
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 17565279
- current block number: 17565279

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17565279 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

Generated with discovered.json: 0xd92c542ff4905099a417694f17c9e5d88530f20e

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 27445725
- current block number: 27445725

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27445725 (main branch discovery), not current.

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      receivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x300c9fde20c49d27b0de11d6156cbdac2dde9e03

# Diff at Fri, 23 May 2025 09:41:21 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22022360
- current block number: 22022360

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22022360 (main branch discovery), not current.

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      directlyReceivedPermissions.0.role:
+        "admin"
    }
```

```diff
    EOA  (0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9) {
    +++ description: None
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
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
+        "admin"
      receivedPermissions.4.role:
+        "admin"
      receivedPermissions.3.role:
+        "admin"
      receivedPermissions.2.role:
+        "admin"
      receivedPermissions.1.role:
+        "admin"
      receivedPermissions.0.role:
+        "admin"
      directlyReceivedPermissions.0.role:
+        ".owner"
    }
```

Generated with discovered.json: 0x573240a65a69f458ead5d4dbcccba4c302a843a1

# Diff at Wed, 07 May 2025 07:57:33 GMT:

- chain: mantle
- author: Michał Podsiadły (<michal.podsiadly@l2beat.com>)
- comparing to: main@0ad97a28a4acd494070977b13284d597fbcc6048 block: 79197162
- current block number: 79197162

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 79197162 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes.0:
-        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
+        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
    }
```

Generated with discovered.json: 0xae5bb250ba72f80ef3048f766dc1f27c207b9b57

# Diff at Tue, 06 May 2025 09:44:40 GMT:

- chain: mantle
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@76bab41abbae565c3c67522863645fa6d26e7444 block: 76775244
- current block number: 79197162

## Description

The diff is config related, no actual changes onchain.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 76775244 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes.0:
-        "0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff"
+        "0xfe0725afd3cf2e5fb7627005a6bcf13ef7e35f78034eed2211edbffdb6a9aab5"
    }
```

Generated with discovered.json: 0x1ca5426a409ba18a753aa6c5156106c19d80ec05

# Diff at Tue, 29 Apr 2025 08:19:31 GMT:

- chain: optimism
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 133041012
- current block number: 133041012

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 133041012 (main branch discovery), not current.

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9","via":[{"address":"0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"}]}]
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

Generated with discovered.json: 0x97bd1acb7e57852c4ce94378ee426b37362d8d89

# Diff at Tue, 29 Apr 2025 08:19:31 GMT:

- chain: scroll
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 13963893
- current block number: 13963893

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 13963893 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77","via":[{"address":"0xC4673dAbfAf04D2A430e244B63F040D27199102f"}]}]
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77","via":[]}]
    }
```

Generated with discovered.json: 0xea605efd123230724bdc58281c328468ca0ccfda

# Diff at Tue, 29 Apr 2025 08:19:31 GMT:

- chain: zksync2
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 57470008
- current block number: 57470008

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 57470008 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x3334552599C9aA1FE08CfF276A02033FF37646ca","via":[{"address":"0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"}]}]
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x3334552599C9aA1FE08CfF276A02033FF37646ca","via":[]}]
    }
```

Generated with discovered.json: 0xf5a325f3f7345cd44216019ce3995b6800fd1019

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 314504547
- current block number: 314504547

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314504547 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F","via":[{"address":"0x48698A17D193bFc882395AC06a1DEdbb222F2917"}]}]
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F","via":[]}]
    }
```

Generated with discovered.json: 0x661e07bde6fc86520a834e6a556e290b8f08d154

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: mantle
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 76775244
- current block number: 76775244

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 76775244 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60","via":[{"address":"0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"}]}]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60","via":[]}]
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60","via":[]}]
    }
```

Generated with discovered.json: 0x3c9c3c994766f95fc3761d4e7b3197e62dbc7aa0

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: mantapacific
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 4745686
- current block number: 4745686

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4745686 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3","via":[{"address":"0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"}]}]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3","via":[]}]
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3","via":[]}]
    }
```

Generated with discovered.json: 0x44b22ad5e3b687214d9430b603a27cea1ccc6cb5

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: blast
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 16435499
- current block number: 16435499

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16435499 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x730200f698cc8Ff16C00F4E8520Fd780B916D50E","via":[]}]
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x730200f698cc8Ff16C00F4E8520Fd780B916D50E","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x730200f698cc8Ff16C00F4E8520Fd780B916D50E","via":[{"address":"0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"}]}]
    }
```

Generated with discovered.json: 0xf2d073a7cd313ee63829a336ec2408f20ca3bd58

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: linea
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 17565279
- current block number: 17565279

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17565279 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec","via":[]}]
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x0Bff4B38792a95314b3463E1Bf9831BDa1995391","via":[]}]
    }
```

Generated with discovered.json: 0x04cc25b5637e2871b41d624750a75726a70f9fdf

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 27445725
- current block number: 27445725

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27445725 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C","via":[{"address":"0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"}]}]
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C","via":[]}]
    }
```

Generated with discovered.json: 0xeaaeb3a6068039d186c2e6e730970717f7e35beb

# Diff at Tue, 29 Apr 2025 08:19:30 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22022360
- current block number: 22022360

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22022360 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[{"address":"0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"}]}]
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      issuedPermissions:
-        [{"permission":"upgrade","to":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

Generated with discovered.json: 0x8f77449f66877a05c114644295ff645ee037a96b

# Diff at Thu, 10 Apr 2025 14:44:14 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 4745686
- current block number: 4745686

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4745686 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x3aac26fff0fdb1788dd81dd9139c2f0906022b98

# Diff at Thu, 10 Apr 2025 14:44:12 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 16435499
- current block number: 16435499

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16435499 (main branch discovery), not current.

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x82d1ba230441954820fcc2e165e39dc940cd1c32

# Diff at Thu, 10 Apr 2025 14:44:11 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 76775244
- current block number: 76775244

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 76775244 (main branch discovery), not current.

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x815a01d3f949d8d66c61b3c8414862e9922b37b0

# Diff at Thu, 10 Apr 2025 14:44:10 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 13963893
- current block number: 13963893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 13963893 (main branch discovery), not current.

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x089808f694055a1a43aca5ca4d5cd729f6bac7d0

# Diff at Thu, 10 Apr 2025 14:43:59 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 133041012
- current block number: 133041012

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 133041012 (main branch discovery), not current.

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x6fe7623ae7b0969a8296eadbc660edd994046033

# Diff at Thu, 10 Apr 2025 14:43:58 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 27445725
- current block number: 27445725

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27445725 (main branch discovery), not current.

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xbcbd4989f7547ca8a237748e62de7b8afb20a7ec

# Diff at Thu, 10 Apr 2025 14:43:53 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 314504547
- current block number: 314504547

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314504547 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x94494ddac9eed75619ca664dab77463dd287c530

# Diff at Thu, 10 Apr 2025 14:43:45 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 57470008
- current block number: 57470008

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 57470008 (main branch discovery), not current.

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xe3b7dc681ee7b4947810529562d3ce2fcb26caf0

# Diff at Thu, 10 Apr 2025 14:43:38 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22022360
- current block number: 22022360

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22022360 (main branch discovery), not current.

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      displayName:
-        "ProxyAdmin"
    }
```

Generated with discovered.json: 0xe2af1bc9ddaceeb92b4f5eee117cf2b6682afb41

# Diff at Mon, 31 Mar 2025 12:35:31 GMT:

- chain: linea
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@71ffebe835be10b6d5d09ef65aa19b910de8a2ec block: 17195680
- current block number: 17565279

## Description

Ignore (config related).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17195680 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      values.$pastUpgrades.1:
+        ["2024-04-03T12:30:11.000Z","0x151e5e3496cc0cfa545a4515a036154bb172dea85ccafce5563b408a83793570",["0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"]]
      values.$pastUpgrades.0:
+        [["0xB8017A397E7844635c5a2750d0BEB2af97506461"],"0xd4a7bf62cc26e7852b2f27b65739c9d3fb4c0f7ad57757d0a854391c9b1395c3","2024-02-29T14:48:33.000Z"]
      values.$upgradeCount:
-        0
+        2
    }
```

Generated with discovered.json: 0xdc5c6c7e7983d97265f340084f26454c61c7a1e5

# Diff at Wed, 26 Mar 2025 14:31:19 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1170bde7330f99fa100e4045a8540dd384f23990 block: 17195680
- current block number: 17195680

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17195680 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      values.$pastUpgrades.1:
-        ["2024-04-03T12:30:11.000Z","0x151e5e3496cc0cfa545a4515a036154bb172dea85ccafce5563b408a83793570",["0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"]]
      values.$pastUpgrades.0:
-        ["2024-02-29T14:48:33.000Z","0xd4a7bf62cc26e7852b2f27b65739c9d3fb4c0f7ad57757d0a854391c9b1395c3",["0xB8017A397E7844635c5a2750d0BEB2af97506461"]]
      values.$upgradeCount:
-        2
+        0
    }
```

Generated with discovered.json: 0x7ec9e8c9727451139da5a03c290825bad1788455

# Diff at Fri, 21 Mar 2025 10:32:37 GMT:

- chain: linea
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a4eed3e556a58bb9ab448d141c0407f67ca3ce31 block: 16804518
- current block number: 17195680

## Description

Ignore.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16804518 (main branch discovery), not current.

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      values.priorityQueueFrontOperation:
-        {"canonicalTxHash":"0xae9dbf8d6dc4a22e706e655fc53f9cb7c1324b7f124908bf95dcf09537f21203","expirationTimestamp":1741169427,"layer2Tip":0}
    }
```

Generated with discovered.json: 0x968c87dda5b82872f576394bec0012137867b993

# Diff at Tue, 11 Mar 2025 08:13:48 GMT:

- chain: mantapacific
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 4740158
- current block number: 4745686

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 4740158 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x44a65dc12865A1e5249b45b4868f32b0E37168FF"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x44a65dc12865A1e5249b45b4868f32b0E37168FF"}]
    }
```

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      issuedPermissions.0.to:
-        "0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
+        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      issuedPermissions.0.via.0:
+        {"address":"0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"}
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"}
      receivedPermissions.1.from:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      receivedPermissions.0.from:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
      receivedPermissions.0.via:
+        [{"address":"0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"}]
    }
```

Generated with discovered.json: 0x29cdb6ff39d5d44ca17097016c195b5c5339062a

# Diff at Tue, 11 Mar 2025 08:13:40 GMT:

- chain: blast
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 16407862
- current block number: 16435499

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 16407862 (main branch discovery), not current.

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b","via":[{"address":"0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"}]
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      issuedPermissions.0.to:
-        "0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
+        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      issuedPermissions.0.via.0:
+        {"address":"0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"}
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"}]
    }
```

Generated with discovered.json: 0xa4fe61b8f8c934c882062cf6c8eb85ef35c3dec5

# Diff at Tue, 11 Mar 2025 08:13:36 GMT:

- chain: scroll
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 13948997
- current block number: 13963893

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 13948997 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      issuedPermissions.0.to:
-        "0xC4673dAbfAf04D2A430e244B63F040D27199102f"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      issuedPermissions.0.via.0:
+        {"address":"0xC4673dAbfAf04D2A430e244B63F040D27199102f"}
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"}]
    }
```

```diff
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"}
      receivedPermissions.1.from:
-        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
+        "0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
      receivedPermissions.1.via:
+        [{"address":"0xC4673dAbfAf04D2A430e244B63F040D27199102f"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xC4673dAbfAf04D2A430e244B63F040D27199102f"}]
    }
```

Generated with discovered.json: 0x4457bcd41aeedc73b499763b165e4da844b60e87

# Diff at Tue, 11 Mar 2025 08:13:33 GMT:

- chain: mantle
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 76747606
- current block number: 76775244

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 76747606 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"}
      receivedPermissions.1.from:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
+        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      receivedPermissions.0.from:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
+        "0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"
      receivedPermissions.0.via:
+        [{"address":"0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"}]
    }
```

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      issuedPermissions.0.to:
-        "0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
+        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      issuedPermissions.0.via.0:
+        {"address":"0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"}
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"}]
    }
```

Generated with discovered.json: 0x7958651df6cefab3f877a52c33d50f0969bfa147

# Diff at Tue, 11 Mar 2025 08:13:24 GMT:

- chain: optimism
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 133013374
- current block number: 133041012

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 133013374 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","from":"0x5Bd51296423A9079b931414C1De65e7057326EaA","via":[{"address":"0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"}]
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      issuedPermissions.0.to:
-        "0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
+        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      issuedPermissions.0.via.0:
+        {"address":"0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"}
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x5Bd51296423A9079b931414C1De65e7057326EaA"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x5Bd51296423A9079b931414C1De65e7057326EaA"}]
    }
```

Generated with discovered.json: 0xac4ec1011499a34724f7c344b024fb9259047ff2

# Diff at Tue, 11 Mar 2025 08:13:22 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 27418087
- current block number: 27445725

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 27418087 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      issuedPermissions.0.to:
-        "0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
+        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      issuedPermissions.0.via.0:
+        {"address":"0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"}
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0x80d12A78EfE7604F00ed07aB2f16F643301674D5"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0x80d12A78EfE7604F00ed07aB2f16F643301674D5"}]
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","from":"0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"}
      receivedPermissions.0.from:
-        "0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
+        "0x80d12A78EfE7604F00ed07aB2f16F643301674D5"
      receivedPermissions.0.via:
+        [{"address":"0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"}]
    }
```

Generated with discovered.json: 0x99ab8af981769d6faa28bd0201f2e55d353dd64f

# Diff at Tue, 11 Mar 2025 08:13:19 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 314283899
- current block number: 314504547

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 314283899 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"}]
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      receivedPermissions.2:
+        {"permission":"upgrade","from":"0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"}
      receivedPermissions.1.from:
-        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
+        "0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
      receivedPermissions.1.via:
+        [{"address":"0x48698A17D193bFc882395AC06a1DEdbb222F2917"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x48698A17D193bFc882395AC06a1DEdbb222F2917"}]
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      issuedPermissions.0.to:
-        "0x48698A17D193bFc882395AC06a1DEdbb222F2917"
+        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      issuedPermissions.0.via.0:
+        {"address":"0x48698A17D193bFc882395AC06a1DEdbb222F2917"}
    }
```

Generated with discovered.json: 0x205f6ff36f7fc2614e4d4a9d9f1e6e0a6c4c9cbb

# Diff at Tue, 11 Mar 2025 08:13:06 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6186a4f8e3a9e415d081d4e3e85c2deceaa5530c block: 22017779
- current block number: 22022360

## Description

proxyadmin template match.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22017779 (main branch discovery), not current.

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"}]
      template:
+        "global/ProxyAdmin"
      displayName:
+        "ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","from":"0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"}]
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      issuedPermissions.0.to:
-        "0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.via.0:
+        {"address":"0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"}
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      receivedPermissions.10:
+        {"permission":"upgrade","from":"0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"}
      receivedPermissions.9.from:
-        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
+        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      receivedPermissions.8.from:
-        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
      receivedPermissions.8.via:
+        [{"address":"0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"}]
      directlyReceivedPermissions:
+        [{"permission":"act","from":"0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"}]
    }
```

Generated with discovered.json: 0x014390d96de9dabae07e7a62674f6ee4a5e1a7b7

# Diff at Mon, 10 Mar 2025 16:52:34 GMT:

- chain: mantapacific
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 3121124
- current block number: 4740158

## Description

zklink core contract paused. this only prevents deposits/ on the affected chains.

## Watched changes

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0xf9ed2842d0c2587223c2fc614cbe18fe032c9645

# Diff at Mon, 10 Mar 2025 16:52:17 GMT:

- chain: mantle
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 68652420
- current block number: 76747606

## Description

zklink core contract paused. this only prevents deposits/ on the affected chains.

## Watched changes

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0x02cf017dbd09638578826e1417623dde29e92dd1

# Diff at Mon, 10 Mar 2025 16:52:08 GMT:

- chain: optimism
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 124973335
- current block number: 133013374

## Description

zklink core contract paused. this only prevents deposits/ on the affected chains.

## Watched changes

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0x3a42555a8df827988f2587425c71462031c465ba

# Diff at Mon, 10 Mar 2025 16:52:05 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 19378036
- current block number: 27418087

## Description

zklink core contract paused. this only prevents deposits/ on the affected chains.

## Watched changes

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0xea30fd5179c42efcde5f0a910309d802f09fae17

# Diff at Mon, 10 Mar 2025 16:52:03 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ef4d1036423fe7d398c41e6cf238a209cc1ff8f3 block: 249925893
- current block number: 314283899

## Description

zklink core contract paused. this only prevents deposits/ on the affected chains.

## Watched changes

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      values.paused:
-        false
+        true
    }
```

Generated with discovered.json: 0x1faa3c3b588c643fc7ab5a4739dd56506262f773

# Diff at Tue, 04 Mar 2025 10:42:47 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 3121124
- current block number: 3121124

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 3121124 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      sinceBlock:
+        1507188
    }
```

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      sinceBlock:
+        1507188
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      sinceBlock:
+        1602938
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      sinceBlock:
+        1505514
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      sinceBlock:
+        1505523
    }
```

Generated with discovered.json: 0x31a6a65a64f8db0c780818aa1b28b6e519cc755e

# Diff at Tue, 04 Mar 2025 10:42:45 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 8312690
- current block number: 8312690

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8312690 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      sinceBlock:
+        803957
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      sinceBlock:
+        804285
    }
```

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      sinceBlock:
+        838126
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      sinceBlock:
+        808599
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      sinceBlock:
+        808599
    }
```

Generated with discovered.json: 0x900f6c43f908621af4f496b47b0a619c3bfd44b3

# Diff at Tue, 04 Mar 2025 10:42:44 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 8983528
- current block number: 8983528

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8983528 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      sinceBlock:
+        6433793
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      sinceBlock:
+        6441298
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      sinceBlock:
+        6441298
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      sinceBlock:
+        6433884
    }
```

```diff
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      sinceBlock:
+        6435761
    }
```

Generated with discovered.json: 0x426d4813917798363d8fc2c0fd461a9c8241bd1c

# Diff at Tue, 04 Mar 2025 10:42:43 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 68652420
- current block number: 68652420

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 68652420 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sinceBlock:
+        60705516
    }
```

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      sinceBlock:
+        58697615
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      sinceBlock:
+        58659816
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      sinceBlock:
+        58659973
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      sinceBlock:
+        58697615
    }
```

Generated with discovered.json: 0x22643aba3de1cb28641652bc182356da503b0e62

# Diff at Tue, 04 Mar 2025 10:41:19 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 9010064
- current block number: 9010064

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 9010064 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      sinceBlock:
+        244397
    }
```

```diff
    contract ValidatorTimelock (0x509ff56c152315EdeE91A2e0f059195519507e01) {
    +++ description: None
      sinceBlock:
+        2779975
    }
```

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      sinceBlock:
+        2590041
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      sinceBlock:
+        2590048
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      sinceBlock:
+        2605406
    }
```

```diff
    contract Verifier (0x902C3806A84f4e855a8746e92d7F1C9a51400458) {
    +++ description: None
      sinceBlock:
+        2590010
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      sinceBlock:
+        2590022
    }
```

Generated with discovered.json: 0x1ee9479542f8e165cc0d73e94bb15b320bcbd35b

# Diff at Tue, 04 Mar 2025 10:40:39 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 124973335
- current block number: 124973335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 124973335 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      sinceBlock:
+        108503592
    }
```

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      sinceBlock:
+        117746854
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      sinceBlock:
+        117748367
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      sinceBlock:
+        117748367
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      sinceBlock:
+        117746900
    }
```

Generated with discovered.json: 0x84c57019a2b0b7aecae082cb8c1b176dbc9893ea

# Diff at Tue, 04 Mar 2025 10:40:36 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 19378036
- current block number: 19378036

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19378036 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      sinceBlock:
+        12153218
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      sinceBlock:
+        12154343
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      sinceBlock:
+        12154343
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      sinceBlock:
+        12153175
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      sinceBlock:
+        2908461
    }
```

Generated with discovered.json: 0x14134b88a53978cb7bebab48977da43192beab78

# Diff at Tue, 04 Mar 2025 10:40:30 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 249925893
- current block number: 249925893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 249925893 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      sinceBlock:
+        186015816
    }
```

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      sinceBlock:
+        185950532
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      sinceBlock:
+        123482330
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      sinceBlock:
+        186015816
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      sinceBlock:
+        185950340
    }
```

Generated with discovered.json: 0xf8676833751d31bf3888daccb4e90f50e1ce0ba5

# Diff at Tue, 04 Mar 2025 10:40:21 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 43367152
- current block number: 43367152

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      sinceBlock:
+        11790443
    }
```

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      sinceBlock:
+        27865488
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      sinceBlock:
+        27849895
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      sinceBlock:
+        27865483
    }
```

Generated with discovered.json: 0x0341f6d547f9a6cf03408dc3b24fe59a8ea8f6d7

# Diff at Tue, 04 Mar 2025 10:40:15 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@98d260b45fe0d2195ce5e629bd7b200c8706e8ba block: 20675743
- current block number: 20675743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675743 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      sinceBlock:
+        19338591
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      sinceBlock:
+        19339109
    }
```

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      sinceBlock:
+        19340260
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      sinceBlock:
+        19433179
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      sinceBlock:
+        19488957
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      sinceBlock:
+        19338891
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      sinceBlock:
+        19339083
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      sinceBlock:
+        19488695
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      sinceBlock:
+        19339075
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      sinceBlock:
+        19338906
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      sinceBlock:
+        20059964
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      sinceBlock:
+        19340260
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      sinceBlock:
+        17961693
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      sinceBlock:
+        19339092
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      sinceBlock:
+        19339104
    }
```

Generated with discovered.json: 0xa75f692e134ec83e02bf52d34443e0f7fe6b5b8d

# Diff at Wed, 12 Feb 2025 08:42:48 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@554a6f0e6aa688c758b37653d0be7eb446f9152e block: 8983528
- current block number: 8983528

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8983528 (main branch discovery), not current.

```diff
    contract ScrollOwner (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      name:
-        "AdminMultisig"
+        "ScrollOwner"
    }
```

Generated with discovered.json: 0x3e52b90a73eea0ff5fd0cd27dd8488e83da870ae

# Diff at Mon, 20 Jan 2025 11:10:50 GMT:

- chain: mantapacific
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 3121124
- current block number: 3121124

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 3121124 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
      receivedPermissions.0.from:
+        "0x44a65dc12865A1e5249b45b4868f32b0E37168FF"
    }
```

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
      issuedPermissions.0.to:
+        "0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05"
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      receivedPermissions.1.from:
+        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      receivedPermissions.0.target:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      receivedPermissions.0.from:
+        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      issuedPermissions.0.to:
+        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
      issuedPermissions.0.to:
+        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
    }
```

Generated with discovered.json: 0x6de6a625642aebed492fb5de84c61fb2b1aec169

# Diff at Mon, 20 Jan 2025 11:10:49 GMT:

- chain: scroll
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 8983528
- current block number: 8983528

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8983528 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      issuedPermissions.0.to:
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xC4673dAbfAf04D2A430e244B63F040D27199102f"
      issuedPermissions.0.to:
+        "0xC4673dAbfAf04D2A430e244B63F040D27199102f"
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
      receivedPermissions.0.from:
+        "0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      issuedPermissions.0.to:
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
    }
```

```diff
    contract AdminMultisig (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      receivedPermissions.1.from:
+        "0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"
      receivedPermissions.0.target:
-        "0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
      receivedPermissions.0.from:
+        "0x119B9459D9119D07c23aD06778AeaBec804Fd1a2"
    }
```

Generated with discovered.json: 0x03032aa452fc8e872cc93b7452288ee80e919b51

# Diff at Mon, 20 Jan 2025 11:10:49 GMT:

- chain: blast
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 8312690
- current block number: 8312690

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8312690 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      issuedPermissions.0.to:
+        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
      issuedPermissions.0.to:
+        "0x730200f698cc8Ff16C00F4E8520Fd780B916D50E"
    }
```

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      receivedPermissions.1.target:
-        "0x3f64e2e09732969813904a8473074CFADeE66AF1"
      receivedPermissions.1.from:
+        "0x3f64e2e09732969813904a8473074CFADeE66AF1"
      receivedPermissions.0.target:
-        "0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
      receivedPermissions.0.from:
+        "0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD"
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
      issuedPermissions.0.to:
+        "0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19"
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
      receivedPermissions.0.from:
+        "0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"
    }
```

Generated with discovered.json: 0x859c735004e6c2ceff7e740235165b73c2650565

# Diff at Mon, 20 Jan 2025 11:10:48 GMT:

- chain: mantle
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 68652420
- current block number: 68652420

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 68652420 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      receivedPermissions.1.from:
+        "0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"
      receivedPermissions.0.target:
-        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
      receivedPermissions.0.from:
+        "0xD784d7128B46B60Ca7d8BdC17dCEC94917455657"
    }
```

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
      issuedPermissions.0.to:
+        "0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      issuedPermissions.0.to:
+        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
      issuedPermissions.0.to:
+        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"
      receivedPermissions.0.from:
+        "0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"
    }
```

Generated with discovered.json: 0x23c5c050bcef5ef778a585a25ca33541589bd800

# Diff at Mon, 20 Jan 2025 11:10:47 GMT:

- chain: zksync2
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 43367152
- current block number: 43367152

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
      receivedPermissions.1.from:
+        "0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
      receivedPermissions.0.target:
-        "0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
      receivedPermissions.0.from:
+        "0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
      directlyReceivedPermissions.0.target:
-        "0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
      directlyReceivedPermissions.0.from:
+        "0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
    }
```

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      issuedPermissions.0.via.0.delay:
-        0
      issuedPermissions.0.to:
+        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      issuedPermissions.0.to:
+        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      directlyReceivedPermissions.0.target:
-        "0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
      directlyReceivedPermissions.0.from:
+        "0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
    }
```

Generated with discovered.json: 0x2ce3103541e071f6b93aa869695f8924ce364d93

# Diff at Mon, 20 Jan 2025 11:10:45 GMT:

- chain: linea
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 9010064
- current block number: 9010064

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 9010064 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
      receivedPermissions.0.from:
+        "0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
      issuedPermissions.0.to:
+        "0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec"
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
      issuedPermissions.0.to:
+        "0x0Bff4B38792a95314b3463E1Bf9831BDa1995391"
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"
      receivedPermissions.0.from:
+        "0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"
    }
```

Generated with discovered.json: 0xf6a85b69338095742fdf4ed0e0a0e9acb44a4647

# Diff at Mon, 20 Jan 2025 11:10:42 GMT:

- chain: optimism
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 124973335
- current block number: 124973335

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 124973335 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
      receivedPermissions.0.from:
+        "0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"
    }
```

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
      issuedPermissions.0.to:
+        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
      issuedPermissions.0.to:
+        "0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4"
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x5Bd51296423A9079b931414C1De65e7057326EaA"
      receivedPermissions.0.from:
+        "0x5Bd51296423A9079b931414C1De65e7057326EaA"
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      issuedPermissions.0.to:
+        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

Generated with discovered.json: 0x7a7f365fdeb4c3c5657431017d1caab76e2dd469

# Diff at Mon, 20 Jan 2025 11:10:40 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 19378036
- current block number: 19378036

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19378036 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      issuedPermissions.0.to:
+        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
      issuedPermissions.0.to:
+        "0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE"
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      receivedPermissions.0.target:
-        "0x80d12A78EfE7604F00ed07aB2f16F643301674D5"
      receivedPermissions.0.from:
+        "0x80d12A78EfE7604F00ed07aB2f16F643301674D5"
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
      issuedPermissions.0.to:
+        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
      receivedPermissions.0.from:
+        "0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"
    }
```

Generated with discovered.json: 0xdaf524ce7fda886280e598f0339747312506acdd

# Diff at Mon, 20 Jan 2025 11:10:36 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 249925893
- current block number: 249925893

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 249925893 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
      receivedPermissions.0.from:
+        "0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"
    }
```

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      issuedPermissions.0.to:
+        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      receivedPermissions.1.target:
-        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
      receivedPermissions.1.from:
+        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
      receivedPermissions.0.target:
-        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
      receivedPermissions.0.from:
+        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x48698A17D193bFc882395AC06a1DEdbb222F2917"
      issuedPermissions.0.to:
+        "0x48698A17D193bFc882395AC06a1DEdbb222F2917"
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
      issuedPermissions.0.to:
+        "0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F"
    }
```

Generated with discovered.json: 0x3c6126e41dbb1f79a6c1d220043ed99d9a115b72

# Diff at Mon, 20 Jan 2025 11:10:24 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 20675743
- current block number: 20675743

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675743 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
      receivedPermissions.0.from:
+        "0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      issuedPermissions.0.to:
+        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
      issuedPermissions.0.to:
+        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      issuedPermissions.0.target:
-        "0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
      issuedPermissions.0.to:
+        "0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2"
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      receivedPermissions.9.target:
-        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      receivedPermissions.9.from:
+        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      receivedPermissions.8.target:
-        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      receivedPermissions.8.from:
+        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      receivedPermissions.7.target:
-        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
      receivedPermissions.7.from:
+        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
      receivedPermissions.6.target:
-        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      receivedPermissions.6.from:
+        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      receivedPermissions.5.target:
-        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      receivedPermissions.5.from:
+        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      receivedPermissions.4.target:
-        "0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      receivedPermissions.4.from:
+        "0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      receivedPermissions.3.target:
-        "0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
      receivedPermissions.3.from:
+        "0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
      receivedPermissions.2.target:
-        "0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
      receivedPermissions.2.from:
+        "0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158"
      receivedPermissions.1.target:
-        "0x273D59aed2d793167c162E64b9162154B07583C0"
      receivedPermissions.1.from:
+        "0x273D59aed2d793167c162E64b9162154B07583C0"
      receivedPermissions.0.target:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
      receivedPermissions.0.from:
+        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      issuedPermissions.0.to:
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

Generated with discovered.json: 0xbc0da7a671fb75c037a2abf4a7d170c44302e21f

# Diff at Mon, 20 Jan 2025 09:26:15 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@82d3b5c180381f7d2d0e30406b2ac10025d0614f block: 43367152
- current block number: 43367152

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      displayName:
+        "ProxyAdmin"
    }
```

Generated with discovered.json: 0x6b4451f52fc53753b06a5e6c2b586009711ccf1c

# Diff at Wed, 27 Nov 2024 16:31:37 GMT:

- chain: zksync2
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@52044f8d0f05b06186da6190067676efd0c6048e block: 43367152
- current block number: 43367152

## Description

Config related change. A ProxyAdmin template was matched for EraProxyAdmin.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","target":"0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"}
      receivedPermissions.0.target:
-        "0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"
+        "0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"
      receivedPermissions.0.via:
+        [{"address":"0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"}]
      directlyReceivedPermissions:
+        [{"permission":"act","target":"0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"}]
    }
```

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98"
+        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
      issuedPermissions.0.via.0:
+        {"address":"0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98","delay":0}
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","target":"0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"}]
      template:
+        "global/ProxyAdmin"
      directlyReceivedPermissions:
+        [{"permission":"upgrade","target":"0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"}]
    }
```

Generated with discovered.json: 0x83ea202607da95d7e69fe9398b6a8f17c9080388

# Diff at Mon, 21 Oct 2024 11:25:22 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 9010064
- current block number: 9010064

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 9010064 (main branch discovery), not current.

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      values.$pastUpgrades.5.2:
+        ["0xB76Ee80B3344D86580C990638bDE1915E58d2c6f","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x495220D99B432b0de3e1F1fe206AA0E26A051C63","0x9f2E11F287733c4EF5B9A6ED923b780c28062727"]
      values.$pastUpgrades.5.1:
-        ["0xB76Ee80B3344D86580C990638bDE1915E58d2c6f","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x495220D99B432b0de3e1F1fe206AA0E26A051C63","0x9f2E11F287733c4EF5B9A6ED923b780c28062727"]
+        "0x63cc92d7d7f235ed4094027a72b93973cb159c4cca509f669668032a0b6d9e96"
      values.$pastUpgrades.4.2:
+        ["0x2b1f8EcEc8C5E09395D83910b5Cbf0E149E271DC","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x253AbB100Dd2606e73E41A26D03269fd13de5548","0x268F47D6058c3122131e2f8Df1B634793e4B0a7c"]
      values.$pastUpgrades.4.1:
-        ["0x2b1f8EcEc8C5E09395D83910b5Cbf0E149E271DC","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x253AbB100Dd2606e73E41A26D03269fd13de5548","0x268F47D6058c3122131e2f8Df1B634793e4B0a7c"]
+        "0x72a67f79ae66e93c75e22e06ccc384e73bcf1be4dfb587597aee5467c7f2bddf"
      values.$pastUpgrades.3.2:
+        ["0xcE8E69a2685c80Eb6bd825d0552f44BB34f35503","0xb1d0354063527E4426c4bEcbDB75fE0fb112e3CB","0x11bf5BC6327f7BECB0AE753932A181c8fB5780bA","0x1b19287CE898217D937571EABa97ec50F27d1206"]
      values.$pastUpgrades.3.1:
-        ["0xcE8E69a2685c80Eb6bd825d0552f44BB34f35503","0xb1d0354063527E4426c4bEcbDB75fE0fb112e3CB","0x11bf5BC6327f7BECB0AE753932A181c8fB5780bA","0x1b19287CE898217D937571EABa97ec50F27d1206"]
+        "0xe5ccaa4de67ac346e3a8360734dc8d32e894e60ef78686734428bc400f621781"
      values.$pastUpgrades.2.2:
+        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]
      values.$pastUpgrades.2.1:
-        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]
+        "0xdc95a41e73ce7a4cb3200d9b2ecdcb33b548678392e2ac62e35dfc10e37f3308"
      values.$pastUpgrades.1.2:
+        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]
      values.$pastUpgrades.1.1:
-        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]
+        "0x33b1bba23b3c4bf16fb2b10b47dfda138dc2ff659fc32e2d0926b716e76f3dbc"
      values.$pastUpgrades.0.2:
+        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x6052B353022dA2C61a999bf081C349260de993Af","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"]
      values.$pastUpgrades.0.1:
-        ["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x6052B353022dA2C61a999bf081C349260de993Af","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"]
+        "0x819d006b90a1059b199bc80dd0bdc799ff3bfc4835056c5a818ebe4d6e7a0b2e"
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"]
      values.$pastUpgrades.1.1:
-        ["0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"]
+        "0x151e5e3496cc0cfa545a4515a036154bb172dea85ccafce5563b408a83793570"
      values.$pastUpgrades.0.2:
+        ["0xB8017A397E7844635c5a2750d0BEB2af97506461"]
      values.$pastUpgrades.0.1:
-        ["0xB8017A397E7844635c5a2750d0BEB2af97506461"]
+        "0xd4a7bf62cc26e7852b2f27b65739c9d3fb4c0f7ad57757d0a854391c9b1395c3"
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"]
      values.$pastUpgrades.1.1:
-        ["0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"]
+        "0x37af14ba1cab3bbd0b202ad21c9bd057c8d36f654ff515e18fc22af68ea72d33"
      values.$pastUpgrades.0.2:
+        ["0xaFc54E8277f8Bb8c195C794B0D10D6766e89DF0a"]
      values.$pastUpgrades.0.1:
-        ["0xaFc54E8277f8Bb8c195C794B0D10D6766e89DF0a"]
+        "0xa810024f29ca544f9587b26bd9ca270c0811b58dd9fcc75ee870e24c316468cc"
    }
```

Generated with discovered.json: 0x2cf5da8910ffaaa3a29a7ac751dafede8f61ba2d

# Diff at Mon, 21 Oct 2024 11:24:41 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20675743
- current block number: 20675743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675743 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"]
      values.$pastUpgrades.2.1:
-        ["0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"]
+        "0xee6a34e852c4927c2afcf361307e2245771cf97a2e57f02f46ce8e9dfdd4771f"
      values.$pastUpgrades.1.2:
+        ["0xb3EE39F57d96C3F2A5ab3886572dDc4EA34B529a"]
      values.$pastUpgrades.1.1:
-        ["0xb3EE39F57d96C3F2A5ab3886572dDc4EA34B529a"]
+        "0xd9a9e46b9d7321babc6608896c2d2438db12c25b92e96b39a705384560e4d67c"
      values.$pastUpgrades.0.2:
+        ["0xD2b679671354087ead3C683F48da4b738f0fC675"]
      values.$pastUpgrades.0.1:
-        ["0xD2b679671354087ead3C683F48da4b738f0fC675"]
+        "0x4982bb48f0071f234c1708804bd549ccb1b79f3eafdad5cdf644aeb3f9078553"
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"]
      values.$pastUpgrades.1.1:
-        ["0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"]
+        "0x57a6a5ba63d2b0b231901f39e869036ada97f0c769faca33f45fcce37eb21aad"
      values.$pastUpgrades.0.2:
+        ["0xa005091c98e6793b90E1340Bbd36C5d6De36fB60"]
      values.$pastUpgrades.0.1:
-        ["0xa005091c98e6793b90E1340Bbd36C5d6De36fB60"]
+        "0x8ff3969fc5600c4a0f42b86a858be420ac1eb3005ca3a5766fa04844dd8cbfa1"
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x01334Df58feE28db184ae9D11467F38F7437FD80"]
      values.$pastUpgrades.1.1:
-        ["0x01334Df58feE28db184ae9D11467F38F7437FD80"]
+        "0xee6a34e852c4927c2afcf361307e2245771cf97a2e57f02f46ce8e9dfdd4771f"
      values.$pastUpgrades.0.2:
+        ["0x1DFF9a84A7Df94084995cAE2feac4a31fBCf4c9E"]
      values.$pastUpgrades.0.1:
-        ["0x1DFF9a84A7Df94084995cAE2feac4a31fBCf4c9E"]
+        "0x5d17ffa3cd6b87a4abf52debbd5348ecdd275b5d20733277c7ac517cfa61f901"
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"]
      values.$pastUpgrades.0.1:
-        ["0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"]
+        "0x93767478c99ec84e15e69f2f18adb4fef4e1017c524c44088168d95d60d17419"
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"]
      values.$pastUpgrades.2.1:
-        ["0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"]
+        "0xee6a34e852c4927c2afcf361307e2245771cf97a2e57f02f46ce8e9dfdd4771f"
      values.$pastUpgrades.1.2:
+        ["0xCC8256b3eBF21e27f04E360eED012f5752c1F5DD"]
      values.$pastUpgrades.1.1:
-        ["0xCC8256b3eBF21e27f04E360eED012f5752c1F5DD"]
+        "0x6fb95bcc6d76a0ad1a5f53b1bf99fb6e40672ac789e931d5565691f473d13ced"
      values.$pastUpgrades.0.2:
+        ["0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"]
      values.$pastUpgrades.0.1:
-        ["0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"]
+        "0xbe3c99c5f0c926495895beed70b15cbc9fe4dfb1b541d08d1c4f9b6c7ff59ce5"
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"]
      values.$pastUpgrades.1.1:
-        ["0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"]
+        "0xb5a1a3bd4ba7f9fb2d0f3d22755881f2d6998f9dfaf6f70194659f71aedf86b8"
      values.$pastUpgrades.0.2:
+        ["0x161f4BAAb4052f20F5f4347eC4422556aA0477f0"]
      values.$pastUpgrades.0.1:
-        ["0x161f4BAAb4052f20F5f4347eC4422556aA0477f0"]
+        "0x4edc02a8e19662c19aa6263b39b11c5faa8be3312a83505f79e1c64352b20c53"
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x2e8AD1434663b209EE59eF1a6612114239F4a190"]
      values.$pastUpgrades.0.1:
-        ["0x2e8AD1434663b209EE59eF1a6612114239F4a190"]
+        "0x70ae3fc5f6442e19741bfcf455957088729aee976bb1b80d7224c4a37d2ce6bd"
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"]
      values.$pastUpgrades.1.1:
-        ["0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"]
+        "0x2010b0544391cadef00257da2bf40d85288c1fc2bcc63e611cf89f5bd8e1d951"
      values.$pastUpgrades.0.2:
+        ["0x67EBB0b6273A2e5728410Af81609226A96ACcb3e"]
      values.$pastUpgrades.0.1:
-        ["0x67EBB0b6273A2e5728410Af81609226A96ACcb3e"]
+        "0x01bb57dff1464aa31b2871caddf2cd239068df11076fea2d6e041275eb5fc701"
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0x65c7B3E1B877131986247B49474834b0347eF332"]
      values.$pastUpgrades.2.1:
-        ["0x65c7B3E1B877131986247B49474834b0347eF332"]
+        "0xee6a34e852c4927c2afcf361307e2245771cf97a2e57f02f46ce8e9dfdd4771f"
      values.$pastUpgrades.1.2:
+        ["0x240cfBdb89eBc09b678b24ba5d640A27B7D3051b"]
      values.$pastUpgrades.1.1:
-        ["0x240cfBdb89eBc09b678b24ba5d640A27B7D3051b"]
+        "0x50a3b1abdbfb058cd85b72555a8734666f7b05f5ca0c1abd82559c61b54f237e"
      values.$pastUpgrades.0.2:
+        ["0x87743f9CccA4a6DFbFfB2856dC6839b1919a43FB"]
      values.$pastUpgrades.0.1:
-        ["0x87743f9CccA4a6DFbFfB2856dC6839b1919a43FB"]
+        "0x20bb9ab00c3acf52a01d22bb87c0af9ba1195ba50291c21cfc581322057d1ba4"
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"]
      values.$pastUpgrades.0.1:
-        ["0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"]
+        "0x380f252111050403dc380bc5b2b0f894555743e4bcec985e41602b9abb40e2de"
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x3203E813930bD710043c1d899fE38dD359307352"]
      values.$pastUpgrades.1.1:
-        ["0x3203E813930bD710043c1d899fE38dD359307352"]
+        "0xc9c60ef44c8cef2b33a3f0af91e3d064ea479d616c1aafd9d2535cc377be0382"
      values.$pastUpgrades.0.2:
+        ["0xc271a8e9eB2b10FCDe1709D76de6681249669D2e"]
      values.$pastUpgrades.0.1:
-        ["0xc271a8e9eB2b10FCDe1709D76de6681249669D2e"]
+        "0x185cdd8d3ef12b9ccfb69bde86098b46813cd9c97ceda3d290a008be59c7fd19"
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"]
      values.$pastUpgrades.1.1:
-        ["0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"]
+        "0x36b3bf7e49f03b37dc4fc5ffc4086d6a93dfea8536e80ffde066de879db7f2cd"
      values.$pastUpgrades.0.2:
+        ["0xa86ef37098C0507196A5f411AfFbf8f51FCe9637"]
      values.$pastUpgrades.0.1:
-        ["0xa86ef37098C0507196A5f411AfFbf8f51FCe9637"]
+        "0x373a2fba4cbf35d0dbe1e93d4c3d3a5cec9853c84b81b6088f3aa6990f22f4f1"
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      values.$pastUpgrades.3.2:
+        ["0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"]
      values.$pastUpgrades.3.1:
-        ["0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"]
+        "0xee6a34e852c4927c2afcf361307e2245771cf97a2e57f02f46ce8e9dfdd4771f"
      values.$pastUpgrades.2.2:
+        ["0x8915B1750f337342F2b6A2eF1BF12e279e3b497E"]
      values.$pastUpgrades.2.1:
-        ["0x8915B1750f337342F2b6A2eF1BF12e279e3b497E"]
+        "0x337b3879d9a4e751f6aff14cdb948d3b5cb63cbb60233cbd789adca9205d4aaa"
      values.$pastUpgrades.1.2:
+        ["0x04bF7cf48a68dfC744fc22662B90e2ecaf14D716"]
      values.$pastUpgrades.1.1:
-        ["0x04bF7cf48a68dfC744fc22662B90e2ecaf14D716"]
+        "0xc24ab17a2b61d12b44999bbb861baf3f0f73b59881c80fae8c9763f83c7d1219"
      values.$pastUpgrades.0.2:
+        ["0xFF2568C81453a0741b1b97f3Fe598B07a927d79E"]
      values.$pastUpgrades.0.1:
-        ["0xFF2568C81453a0741b1b97f3Fe598B07a927d79E"]
+        "0xa8070c4addf0258525ca69e13ee1d2d7a5098c0a7ffd29ec28f1920f4fc465b8"
    }
```

Generated with discovered.json: 0x30b36498af4925bc75fc78e0f911e13fca528453

# Diff at Mon, 21 Oct 2024 11:15:54 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 3121124
- current block number: 3121124

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 3121124 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"]
      values.$pastUpgrades.1.1:
-        ["0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"]
+        "0x15196bbffee8d57f18df9fead80e6301e9468716eef250ffbc5822cd435dd4a1"
      values.$pastUpgrades.0.2:
+        ["0x0d53cE63f3A72879d543ed6272A081308A731470"]
      values.$pastUpgrades.0.1:
-        ["0x0d53cE63f3A72879d543ed6272A081308A731470"]
+        "0x2943e153ac49278eb44cc3606eb830489bd39126056837515c5f1d4fd6262943"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"]
      values.$pastUpgrades.2.1:
-        ["0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"]
+        "0x469dbeecfffe82b89157782a568b255280c6058eb429a32feff865321c640339"
      values.$pastUpgrades.1.2:
+        ["0xe89635a7339bf46198f76b17bCFdAD977699cc13"]
      values.$pastUpgrades.1.1:
-        ["0xe89635a7339bf46198f76b17bCFdAD977699cc13"]
+        "0x8ee4d527346b72e8b98838d84ef8667fc841944314f583cabf9993f6f462f848"
      values.$pastUpgrades.0.2:
+        ["0x5715Dec4cd747675E47b969D3a15aab909b8ce05"]
      values.$pastUpgrades.0.1:
-        ["0x5715Dec4cd747675E47b969D3a15aab909b8ce05"]
+        "0xc4750009e40fe4c7c227dc379408c428ce6ff26c296f9eb06815b021339fdf69"
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      values.$pastUpgrades.3.2:
+        ["0x50efC7f1290479cb879473512D89fDC80B726211"]
      values.$pastUpgrades.3.1:
-        ["0x50efC7f1290479cb879473512D89fDC80B726211"]
+        "0x40fe517bb5f7d135cc8dc1c39fe59b6ec44bf2b9477ab4f9f3e7fc09f658e892"
      values.$pastUpgrades.2.2:
+        ["0x55fa5276c44c1B465196898b144524C9c852235E"]
      values.$pastUpgrades.2.1:
-        ["0x55fa5276c44c1B465196898b144524C9c852235E"]
+        "0x4a6764267c156b1453ce1460fca710b3544d2df4ddeb03c625843c891886cb1b"
      values.$pastUpgrades.1.2:
+        ["0xbfa352a683D82a04233Cc45AC1308621BA63283f"]
      values.$pastUpgrades.1.1:
-        ["0xbfa352a683D82a04233Cc45AC1308621BA63283f"]
+        "0x59d14b41116012c515c95ed7546fdcc82a1535184eb2a134daff77bf2db9c5f6"
      values.$pastUpgrades.0.2:
+        ["0x55fa5276c44c1B465196898b144524C9c852235E"]
      values.$pastUpgrades.0.1:
-        ["0x55fa5276c44c1B465196898b144524C9c852235E"]
+        "0x1fca63a739c05f1e22df26b3cc5b2af31de992156fc017e7810cc94671913fee"
    }
```

Generated with discovered.json: 0xa227a1c88fe0005e848803e254ee84d9bbb7607a

# Diff at Mon, 21 Oct 2024 11:15:50 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 8312690
- current block number: 8312690

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8312690 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"]
      values.$pastUpgrades.1.1:
-        ["0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"]
+        "0xb0fd8cd86cd093af8f866f6fd599067fc5d202d36fd1f4967bda245c41ee16aa"
      values.$pastUpgrades.0.2:
+        ["0x35E808DB3A37eec12ecF6A22Cc951C9F867f1D64"]
      values.$pastUpgrades.0.1:
-        ["0x35E808DB3A37eec12ecF6A22Cc951C9F867f1D64"]
+        "0xd2b32d00ff07d1bb06d1fb01f3aedb6163ee3bf6fbe547310c4674f592d4d7f5"
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"]
      values.$pastUpgrades.0.1:
-        ["0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"]
+        "0x05e9bceb1c88e60beabf453da2cfc31525989a529e5d600fbe170dfdb1325c88"
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xc24864769346073f5fEf0386A18734F0eF5503F5"]
      values.$pastUpgrades.1.1:
-        ["0xc24864769346073f5fEf0386A18734F0eF5503F5"]
+        "0x319fa19f70ff861bf9b573f1cc6054d236dcb99dec620756e3f85d2c35c0040b"
      values.$pastUpgrades.0.2:
+        ["0x4D7012d5C62c351804CCe49c2d7C09A401fD3deC"]
      values.$pastUpgrades.0.1:
-        ["0x4D7012d5C62c351804CCe49c2d7C09A401fD3deC"]
+        "0x6c75a5c435f7e399d35fa65b31295cfa722742a9cd03208bcf726891f028d0b2"
    }
```

Generated with discovered.json: 0x4b28c74510fca3011602477d790253a41e2e1eee

# Diff at Mon, 21 Oct 2024 11:15:48 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 8983528
- current block number: 8983528

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8983528 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"]
      values.$pastUpgrades.0.1:
-        ["0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"]
+        "0x9d2ffc640100c25deacf7308dafb540b000bfc8a3d6fa8dab19ec9150ce38434"
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"]
      values.$pastUpgrades.0.1:
-        ["0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"]
+        "0xd2775129688587d97fff37813acd0581f68fdfe7f1a52b36a779e4ef9021c3fe"
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0xe469c1330cEEcC375fE17E7D649eA270186D344F"]
      values.$pastUpgrades.0.1:
-        ["0xe469c1330cEEcC375fE17E7D649eA270186D344F"]
+        "0xa45f6d61d7c5c041f10950e9448a39a9fbf490d2fcb3155ff9add77b43cfc0c6"
    }
```

Generated with discovered.json: 0xd8a73abecba50c00c11c92e618c031e5c99a7d6d

# Diff at Mon, 21 Oct 2024 11:15:41 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 68652420
- current block number: 68652420

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 68652420 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x7769C18828569692Dfb65affa0856533613ea458"]
      values.$pastUpgrades.1.1:
-        ["0x7769C18828569692Dfb65affa0856533613ea458"]
+        "0xed9f3f5842ead3da2348d8edfbcacf5bf0572cc53ec3443c5229c23845d63f9c"
      values.$pastUpgrades.0.2:
+        ["0xbfa352a683D82a04233Cc45AC1308621BA63283f"]
      values.$pastUpgrades.0.1:
-        ["0xbfa352a683D82a04233Cc45AC1308621BA63283f"]
+        "0xaf05aafd35db4063ec7549aeed61f0a2ced59a80c34aefe1a2f7e0de6a1ac7c8"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.$pastUpgrades.3.2:
+        ["0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"]
      values.$pastUpgrades.3.1:
-        ["0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"]
+        "0x10bb5a3d57fc38cfc2e56d9046c00aba1a47fe4ad38162ba0a5ec19c6b2cc6e7"
      values.$pastUpgrades.2.2:
+        ["0xa8486096C719024D4eB2262A45AAc5cA8A256Cd6"]
      values.$pastUpgrades.2.1:
-        ["0xa8486096C719024D4eB2262A45AAc5cA8A256Cd6"]
+        "0xecf1785a348ae45261abf6f4bc82163701840e4740a5c104f036305677d800e8"
      values.$pastUpgrades.1.2:
+        ["0x85079cb83B6cadba34e64bc0f24493F49D8b1F4e"]
      values.$pastUpgrades.1.1:
-        ["0x85079cb83B6cadba34e64bc0f24493F49D8b1F4e"]
+        "0x0f8754436aa05997946fd34f1a0573cb22a6c27181af505cb4d4121723bdd1cd"
      values.$pastUpgrades.0.2:
+        ["0x5715Dec4cd747675E47b969D3a15aab909b8ce05"]
      values.$pastUpgrades.0.1:
-        ["0x5715Dec4cd747675E47b969D3a15aab909b8ce05"]
+        "0x6a00d05f32d4cad32533eacc6bfe09f424002d60b1474ec6d9615d7ad7f86abe"
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"]
      values.$pastUpgrades.2.1:
-        ["0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"]
+        "0x10bb5a3d57fc38cfc2e56d9046c00aba1a47fe4ad38162ba0a5ec19c6b2cc6e7"
      values.$pastUpgrades.1.2:
+        ["0x09CB6C5A235939258e3F6Ae2989cf6f26EeE1c72"]
      values.$pastUpgrades.1.1:
-        ["0x09CB6C5A235939258e3F6Ae2989cf6f26EeE1c72"]
+        "0xd264b50869bc4bd7d2c3ad80541399bc5a1963aa4ef010ea40e699ab0a56a9a7"
      values.$pastUpgrades.0.2:
+        ["0x55fa5276c44c1B465196898b144524C9c852235E"]
      values.$pastUpgrades.0.1:
-        ["0x55fa5276c44c1B465196898b144524C9c852235E"]
+        "0xdb5d3920a2bbd9c5a3d97b54c227aa56d0f555060a03d7212a0d05b4239ec0f9"
    }
```

Generated with discovered.json: 0x24ef1f4f9192ab0f1eadd05220d2f9b51b2d399c

# Diff at Mon, 21 Oct 2024 11:15:36 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 43367152
- current block number: 43367152

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xdBA32e62e929a7e2Fa65782F812416CA65208E40"]
      values.$pastUpgrades.1.1:
-        ["0xdBA32e62e929a7e2Fa65782F812416CA65208E40"]
+        "0x7886648572871a6eb12027c117e273d16ee8026b5f51c0b01b209c0218caf005"
      values.$pastUpgrades.0.2:
+        ["0x022c9D356d6B020D3128de430458A28C7183a13d"]
      values.$pastUpgrades.0.1:
-        ["0x022c9D356d6B020D3128de430458A28C7183a13d"]
+        "0x0564dfd39bc1c198014393565488b4808d94d76790f60c342ac6b031a000233d"
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"]
      values.$pastUpgrades.2.1:
-        ["0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"]
+        "0x35dad9f42bcd7e9c55385a3656325f94616498878f636e080dbd059f80618492"
      values.$pastUpgrades.1.2:
+        ["0xCaAeA20e1e35214342f4Efe87d3912493E3e1CE5"]
      values.$pastUpgrades.1.1:
-        ["0xCaAeA20e1e35214342f4Efe87d3912493E3e1CE5"]
+        "0x36b4b07ab7556a46e511974d1e6ef3baacce9b569299326bba10f33d8166d0f0"
      values.$pastUpgrades.0.2:
+        ["0x1D3A82B3BDE1d23D3989b77325C4875395c9D6a9"]
      values.$pastUpgrades.0.1:
-        ["0x1D3A82B3BDE1d23D3989b77325C4875395c9D6a9"]
+        "0xc46fbc277cb8c7a4cc234225d13ef11be35301d8aae17df2537a2b54692ab750"
    }
```

Generated with discovered.json: 0x660acb97b745e14abe5d3ece3752f83631e48bbb

# Diff at Mon, 21 Oct 2024 11:14:34 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 124973335
- current block number: 124973335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 124973335 (main branch discovery), not current.

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"]
      values.$pastUpgrades.1.1:
-        ["0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"]
+        "0xc9ff607b3fb208f26fadc47cde08c41273c79039e1f7bf2c9f5313d4b3869107"
      values.$pastUpgrades.0.2:
+        ["0xebdA7f097EF976e8E82FA11F05ef1906f3068105"]
      values.$pastUpgrades.0.1:
-        ["0xebdA7f097EF976e8E82FA11F05ef1906f3068105"]
+        "0x412ad99eb52f12520a7367ec39f9b56a06e25aa1b17847dbe23f6700baa4bfaa"
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"]
      values.$pastUpgrades.1.1:
-        ["0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"]
+        "0x5154061f44b9d3baf51c0211c4a0126b47486e3e06d89006106034afd62e24f8"
      values.$pastUpgrades.0.2:
+        ["0x683669E5B6cDc6636673a5f7ddB68E20812216F5"]
      values.$pastUpgrades.0.1:
-        ["0x683669E5B6cDc6636673a5f7ddB68E20812216F5"]
+        "0x965f198c04e811f47221086ef6452f50af7e949ff2f5bb10125ba1a516999e44"
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"]
      values.$pastUpgrades.0.1:
-        ["0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"]
+        "0x2da77621f5936cebac55ac1c25951289f2aad1fae1a7a0ccb8388b2332f804e4"
    }
```

Generated with discovered.json: 0x0980ca07f23461fd8f1b8d3ffb329417bde3c876

# Diff at Mon, 21 Oct 2024 11:14:14 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 19378036
- current block number: 19378036

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19378036 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      values.$pastUpgrades.0.2:
+        ["0x7f00134427437b2883F59EF3880597FDc836E356"]
      values.$pastUpgrades.0.1:
-        ["0x7f00134427437b2883F59EF3880597FDc836E356"]
+        "0xceb644026cf3c4c4f5c91e64352f5b2bceaaacc69e8f3c6a23591bf29fa16978"
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"]
      values.$pastUpgrades.1.1:
-        ["0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"]
+        "0xe6819dfc1ae0abb6a95ad6b8778ca1ad6eda78b48e4f9685819bb09df8b5c8c8"
      values.$pastUpgrades.0.2:
+        ["0x413552461b0b2c13f117d885b52AaA2f23374B1D"]
      values.$pastUpgrades.0.1:
-        ["0x413552461b0b2c13f117d885b52AaA2f23374B1D"]
+        "0xd9b67d7dc47832724dd1b7bdc7e734d949b55a7e329662ccc91016eeed6fb60a"
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"]
      values.$pastUpgrades.1.1:
-        ["0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"]
+        "0x6c9c54497c2950dfbedc2c1c5e77cfadb8381e95743c32a240d43605a7f8f2b4"
      values.$pastUpgrades.0.2:
+        ["0x314bF0D901361F2e31A18cb3500bFD33aF51dE47"]
      values.$pastUpgrades.0.1:
-        ["0x314bF0D901361F2e31A18cb3500bFD33aF51dE47"]
+        "0xb135f489f7b7bcb2593e487ba1c07df4c6bb382b98f3ee1cb37a608715f7b180"
    }
```

Generated with discovered.json: 0x302f7d1f2ac1e98727f03ff56a6d720433f25d6d

# Diff at Mon, 21 Oct 2024 11:13:49 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 249925893
- current block number: 249925893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 249925893 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x413552461b0b2c13f117d885b52AaA2f23374B1D"]
      values.$pastUpgrades.1.1:
-        ["0x413552461b0b2c13f117d885b52AaA2f23374B1D"]
+        "0x2bc75a8c67da17b0d0c4543bfc3bbc51248fba5b4430ecf3f8836fe83d7b065a"
      values.$pastUpgrades.0.2:
+        ["0xA194FB4EaB262EC9886A119609bbB2800bdD3a2E"]
      values.$pastUpgrades.0.1:
-        ["0xA194FB4EaB262EC9886A119609bbB2800bdD3a2E"]
+        "0xaa8e1f332b3da71bb09cffdf5b797cdf7bc285cfad780a78d294c02619dba31e"
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      values.$pastUpgrades.1.2:
+        ["0x1202e0557A23531D09015C802e993d6423685FfB"]
      values.$pastUpgrades.1.1:
-        ["0x1202e0557A23531D09015C802e993d6423685FfB"]
+        "0x99c592973087e232fa0685460c1e5992ef3a5cd0d80e8c6739d738b08787bece"
      values.$pastUpgrades.0.2:
+        ["0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"]
      values.$pastUpgrades.0.1:
-        ["0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"]
+        "0x4879e7a6e35cdd40863e69eec2b64cafa514ca68ea8b4b9942c9624a18bfa2bf"
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"]
      values.$pastUpgrades.2.1:
-        ["0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"]
+        "0x22f2009bf7f9c0cec80080ccd77d22c1bcf8e318cc2d2a442cae078746f19a6e"
      values.$pastUpgrades.1.2:
+        ["0x04C6a52f3bf9F73618cD70F234AdB95a73325D1e"]
      values.$pastUpgrades.1.1:
-        ["0x04C6a52f3bf9F73618cD70F234AdB95a73325D1e"]
+        "0x2d6ab13f653c95e66eb8f995ecec5218aaa69dc457d8c314d5c0df3383b0a7eb"
      values.$pastUpgrades.0.2:
+        ["0x50efC7f1290479cb879473512D89fDC80B726211"]
      values.$pastUpgrades.0.1:
-        ["0x50efC7f1290479cb879473512D89fDC80B726211"]
+        "0x188f9617f4266ba6c55c01e49a2b918860f60ab012dd921f7a6bbf2478380b4b"
    }
```

Generated with discovered.json: 0x9fbea43c681723382d8d4282927fb8b275cb571f

# Diff at Mon, 14 Oct 2024 11:01:09 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 3121124
- current block number: 3121124

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 3121124 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x54984eed0ba905283811bcd69e63428602cc4c290c8eed30fc28011383549ff2"]
    }
```

Generated with discovered.json: 0x9fc0d5099d8fc0ff99862da51ba388b4376355ac

# Diff at Mon, 14 Oct 2024 11:01:05 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 8312690
- current block number: 8312690

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8312690 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x54984eed0ba905283811bcd69e63428602cc4c290c8eed30fc28011383549ff2"]
    }
```

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

Generated with discovered.json: 0x76d5dfc642bb70b37911e7a89e73b36f5d6b639e

# Diff at Mon, 14 Oct 2024 11:01:03 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 8983528
- current block number: 8983528

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8983528 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xcbd3207b9109e4f409b0253248655dee17cc83299a5e19d4d7c8bdc792b30008"]
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xd57c5157a667afc64df8bc542f1eb01744f7d6b961e031361d442aac61b7d5a0"]
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x3712da36508b3467318e72889e31c55c8421214be5ff058dba1d8a7cd33b4f9b"]
    }
```

```diff
    contract AdminMultisig (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

Generated with discovered.json: 0x729919227ea660a71791fef4d4111da16ef2aa8c

# Diff at Mon, 14 Oct 2024 11:00:56 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 68652420
- current block number: 68652420

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 68652420 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xce3f5eaddd62b6c043d92c0ff2cc4eed6369114f68e9d57c1b76f3d26dd29fa2"]
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xf74567f04dfc1337e1295ac8ee70891c3e1543ec852c2205630c0bcc4e0b6a19"]
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

Generated with discovered.json: 0x44db1635e78fda0c9346770ceda545be489a9766

# Diff at Mon, 14 Oct 2024 11:00:51 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 43367152
- current block number: 43367152

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      sourceHashes:
+        ["0xf944f88083f41ff959fefbdcd6fc3ae633692b072b8497fb14cbdd843eded490"]
    }
```

Generated with discovered.json: 0x9d2588624d742d3a7b3935246485044c1540b822

# Diff at Mon, 14 Oct 2024 11:00:25 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 9010064
- current block number: 9010064

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 9010064 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract ValidatorTimelock (0x509ff56c152315EdeE91A2e0f059195519507e01) {
    +++ description: None
      sourceHashes:
+        ["0x12cecfbcc6781dd4b8196aa7774f756e4f6b1ffa89386aee473d301f8b6e50a9"]
    }
```

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      sourceHashes:
+        ["0xcd2dee9d49d75aa37138514c1f32d29c60222002963e0c0a7e1a815dff00444f","0x0aeeb5887677b09d5c9b6dfb6fd52bf2c97728ae0aedb533baab3f7fe0653ac3","0xe7e19467e9bc94a61947db08bfecea640d85dd166beac055385b877417dfbd71","0xb6a5aa1fb38aec46fe13d3e977cb8a06b3e3fd7e5c1ec2ef87f58fa4d21d3f45","0xbe5fe6b595b02be18ecb35c95a6b4b18c75aa4a08ab3cf035b72e9e5f71109d9"]
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      sourceHashes:
+        ["0x993403059c5620e6c91110514f9f4a2f2331c55dab587699c67c19edddab92ad","0xa03991e1bce15902cbac3b622d56b1d1a7ffac18bd69a20e1b22a38a350b1246"]
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9cdec4676ceb81fecae56fb51bb2b303a5e0c13d98bb75c91e343bbe6b6d3d59"]
    }
```

```diff
    contract Verifier (0x902C3806A84f4e855a8746e92d7F1C9a51400458) {
    +++ description: None
      sourceHashes:
+        ["0x456c64183a7130a9bf99039d4d381b4b827b7efe87e684f81c20871836d975cb"]
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      sourceHashes:
+        ["0x200762223206dfe40a648627db22f3403b1bdb04c59d8753a1e7525591876fda"]
    }
```

Generated with discovered.json: 0xac2bac7da476091f0ae776db784c603caa226b1c

# Diff at Mon, 14 Oct 2024 11:00:12 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 124973335
- current block number: 124973335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 124973335 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x650e6121058aa74419a8d997f6cf169c5bb82b7e6302193672de5f10c1c1e561"]
    }
```

Generated with discovered.json: 0x292046d011bc9d07a43a1ad0209e7e97aebf4495

# Diff at Mon, 14 Oct 2024 10:59:53 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 19378036
- current block number: 19378036

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19378036 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x650e6121058aa74419a8d997f6cf169c5bb82b7e6302193672de5f10c1c1e561"]
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

Generated with discovered.json: 0x06b5a54a504199511ec699812d604f2215b87cba

# Diff at Mon, 14 Oct 2024 10:59:30 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 249925893
- current block number: 249925893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 249925893 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x92d18063ee33accb564a80045a642ccab59919fc97ffb5f4a4849874239d7bc0"]
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0x59fe14e95a8aa7f52213f18bae5c9329cf583a7ba31194698b15eddb97d5e825"]
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

Generated with discovered.json: 0xa0a5e09f5db3e17be3c9659d71a2185b495553ae

# Diff at Mon, 14 Oct 2024 10:58:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20675743
- current block number: 20675743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675743 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xff7b9bda4ccb0ae0e1775f82206c54ef89c794f6b4ffa42edbb65996bf7d0e8c"]
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9158bf76b126cdaa6a8fe310085a77d400ab2458c21f79e637846d8bc3cc2a13"]
    }
```

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      sourceHashes:
+        ["0x8fd8f837bb320bd2a7463c103bea2ff207b0969b5795f320a6c868858aa92074"]
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xc39118a9cebca411d42cb5759e7387270a0a8472860288b0e01aa3235777afe5"]
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9487f6c6e032e98bef376a27f09d5a3e8c83a059eaf6d8b092c80138cb37459f"]
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9d3b6cf7c8756dc6cce424dc754ed146f84d3201e5223d47b0a4fcd994a76a7f"]
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xb3ae8d5bec68fa0994192ecdc4f2ad4126bb1ef22051378f5b605d59193955e4"]
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x9487f6c6e032e98bef376a27f09d5a3e8c83a059eaf6d8b092c80138cb37459f"]
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x7f9e12d70f78945c6ea417774b5faf2e0a78ed4fbbdcaec591bf123428f28197"]
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x6f5cdba451da8c1759148644f4daf8344ed2853d765413e18cd2fcf662f4694a"]
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x91cc3c90f1b2c05558c8c2f9575ffcc8f7cb39a023073a028d6b6abb3986d601"]
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      sourceHashes:
+        ["0x8c407edc4ac1fa1cea2c45903e2cf0158906a2ff39fc2eb92aca3ca9f0d43ed8","0xcabc91ee17e9a771bb999a95f4705966cf206325fc82ac15d440c8b6086f9679"]
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0xb3ae8d5bec68fa0994192ecdc4f2ad4126bb1ef22051378f5b605d59193955e4"]
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      sourceHashes:
+        ["0xbbe53a68c0042f4050bdf21e8d16eee4688dd35d24e49740915f0a0cf994f0d6","0x070067bfd007d5f15c96e1e404a8b9b5eab4a2616d8ea8ebeab0a22f58262461"]
    }
```

Generated with discovered.json: 0xdb6c3c29a5d9b2d51cc219a165d690580480881c

# Diff at Tue, 01 Oct 2024 11:15:00 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 3121124
- current block number: 3121124

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 3121124 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T12:23:59.000Z",["0x0d53cE63f3A72879d543ed6272A081308A731470"]],["2024-04-04T06:40:49.000Z",["0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"]]]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:44:59.000Z",["0x5715Dec4cd747675E47b969D3a15aab909b8ce05"]],["2024-03-09T10:17:09.000Z",["0xe89635a7339bf46198f76b17bCFdAD977699cc13"]],["2024-04-22T02:31:49.000Z",["0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"]]]
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:46:29.000Z",["0x55fa5276c44c1B465196898b144524C9c852235E"]],["2024-03-01T11:22:39.000Z",["0xbfa352a683D82a04233Cc45AC1308621BA63283f"]],["2024-03-01T11:29:29.000Z",["0x55fa5276c44c1B465196898b144524C9c852235E"]],["2024-03-09T10:52:49.000Z",["0x50efC7f1290479cb879473512D89fDC80B726211"]]]
    }
```

Generated with discovered.json: 0xa8f63a3833c49f92aed8dcd694791cc10c8a9fd1

# Diff at Tue, 01 Oct 2024 11:14:53 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 8312690
- current block number: 8312690

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8312690 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-14T12:02:09.000Z",["0x35E808DB3A37eec12ecF6A22Cc951C9F867f1D64"]],["2024-04-22T02:30:45.000Z",["0xDe4Be50Bfe9503180231357Eab19d709F8F73C66"]]]
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-14T12:13:05.000Z",["0xd1dCd063A4e650DCECd8BD211fe6D18a934ecCaD"]]]
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-14T14:36:53.000Z",["0x4D7012d5C62c351804CCe49c2d7C09A401fD3deC"]],["2024-04-04T06:41:11.000Z",["0xc24864769346073f5fEf0386A18734F0eF5503F5"]]]
    }
```

Generated with discovered.json: 0x0207862695d7aed5e6c12dd54a711aa774318bb9

# Diff at Tue, 01 Oct 2024 11:14:48 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 8983528
- current block number: 8983528

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 8983528 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-06-10T07:26:01.000Z",["0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"]]]
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-06-10T13:41:17.000Z",["0x067c7126a83560Ed2Fc345d25799F696B7Ea47Ca"]]]
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-06-10T07:30:34.000Z",["0xe469c1330cEEcC375fE17E7D649eA270186D344F"]]]
    }
```

Generated with discovered.json: 0x0850f56469deb78be9412ff020fedbe0f4b8dfe5

# Diff at Tue, 01 Oct 2024 11:14:40 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 68652420
- current block number: 68652420

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 68652420 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T12:41:47.000Z",["0xbfa352a683D82a04233Cc45AC1308621BA63283f"]],["2024-04-04T06:27:28.000Z",["0x7769C18828569692Dfb65affa0856533613ea458"]]]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:48:29.000Z",["0x5715Dec4cd747675E47b969D3a15aab909b8ce05"]],["2024-03-09T10:15:53.000Z",["0x85079cb83B6cadba34e64bc0f24493F49D8b1F4e"]],["2024-04-22T02:31:22.000Z",["0xa8486096C719024D4eB2262A45AAc5cA8A256Cd6"]],["2024-05-03T09:09:50.000Z",["0x0C04046546C46652969Aa9eB4BFB758cFDf1e821"]]]
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:49:58.000Z",["0x55fa5276c44c1B465196898b144524C9c852235E"]],["2024-03-09T10:51:51.000Z",["0x09CB6C5A235939258e3F6Ae2989cf6f26EeE1c72"]],["2024-05-03T09:09:50.000Z",["0xCdcDF691aF3e3717A35A2352aB7e34fd2980613D"]]]
    }
```

Generated with discovered.json: 0x7c87a2e0a4db5d14422f9472a93df79728f1ded7

# Diff at Tue, 01 Oct 2024 11:14:34 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 43367152
- current block number: 43367152

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 43367152 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T12:44:39.000Z",["0x022c9D356d6B020D3128de430458A28C7183a13d"]],["2024-04-04T06:25:17.000Z",["0xdBA32e62e929a7e2Fa65782F812416CA65208E40"]]]
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:10:24.000Z",["0x1D3A82B3BDE1d23D3989b77325C4875395c9D6a9"]],["2024-03-09T10:21:56.000Z",["0xCaAeA20e1e35214342f4Efe87d3912493E3e1CE5"]],["2024-04-22T02:28:56.000Z",["0xC9bBbdCf1778A4aA86544F02CccBf09fd3A0706E"]]]
    }
```

Generated with discovered.json: 0x68be1854901efa50732995e8e547f158d367442c

# Diff at Tue, 01 Oct 2024 11:13:57 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 9010064
- current block number: 9010064

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 9010064 (main branch discovery), not current.

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-29T14:48:05.000Z",["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x6052B353022dA2C61a999bf081C349260de993Af","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0"]],["2024-03-04T03:26:13.000Z",["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]],["2024-03-09T09:54:34.000Z",["0x73B076425025A3Bf059001D5bE0E21384C8cf049","0xfE3EB2e5AfaA936093C0DD2dB8898F4a2643FfE0","0x5e7077bf147Fc1Bb8f46039cc40bBd39F2dDfEa0","0x841f709F4219a1283300c0250cA7c582aD2B289c"]],["2024-03-09T10:02:42.000Z",["0xcE8E69a2685c80Eb6bd825d0552f44BB34f35503","0xb1d0354063527E4426c4bEcbDB75fE0fb112e3CB","0x11bf5BC6327f7BECB0AE753932A181c8fB5780bA","0x1b19287CE898217D937571EABa97ec50F27d1206"]],["2024-04-23T02:48:53.000Z",["0x2b1f8EcEc8C5E09395D83910b5Cbf0E149E271DC","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x253AbB100Dd2606e73E41A26D03269fd13de5548","0x268F47D6058c3122131e2f8Df1B634793e4B0a7c"]],["2024-05-22T15:53:09.000Z",["0xB76Ee80B3344D86580C990638bDE1915E58d2c6f","0xF3d053C29666D653Fa8629190579844BffE9FB92","0x495220D99B432b0de3e1F1fe206AA0E26A051C63","0x9f2E11F287733c4EF5B9A6ED923b780c28062727"]]]
      values.$upgradeCount:
+        6
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-02-29T14:48:33.000Z",["0xB8017A397E7844635c5a2750d0BEB2af97506461"]],["2024-04-03T12:30:11.000Z",["0xDe1d7311d3eb7bc94f7EBAEd86978d3a82d5328A"]]]
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:52:25.000Z",["0xaFc54E8277f8Bb8c195C794B0D10D6766e89DF0a"]],["2024-03-09T10:50:34.000Z",["0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"]]]
    }
```

Generated with discovered.json: 0x4530b258d40ebe165cca891aa6dbddbecdd3ab09

# Diff at Tue, 01 Oct 2024 11:13:49 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 124973335
- current block number: 124973335

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 124973335 (main branch discovery), not current.

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T07:28:05.000Z",["0xebdA7f097EF976e8E82FA11F05ef1906f3068105"]],["2024-04-18T13:21:33.000Z",["0xe71A6Cfb42D0398f6d6aeD8a19987C83bbE3B86E"]]]
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T08:18:31.000Z",["0x683669E5B6cDc6636673a5f7ddB68E20812216F5"]],["2024-04-04T06:24:53.000Z",["0x21Fe89FfB96d4092b42c8ab35dcFEee50a86C3B8"]]]
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T07:29:37.000Z",["0x3C3f4b866f8c6F0D2c912feE36D5Ad337a9AA98e"]]]
    }
```

Generated with discovered.json: 0x32ca7b6d6197bab0830bf1390042aeeb392ff68c

# Diff at Tue, 01 Oct 2024 11:13:32 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 19378036
- current block number: 19378036

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19378036 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T08:23:03.000Z",["0x7f00134427437b2883F59EF3880597FDc836E356"]]]
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T09:00:33.000Z",["0x413552461b0b2c13f117d885b52AaA2f23374B1D"]],["2024-04-04T06:39:33.000Z",["0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"]]]
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T08:21:37.000Z",["0x314bF0D901361F2e31A18cb3500bFD33aF51dE47"]],["2024-04-18T13:24:53.000Z",["0x08Ca9154DA9318323D3f6DFd872f5cDC4C85E388"]]]
    }
```

Generated with discovered.json: 0x696474d84edc29918adaffbf4da48bc353d65227

# Diff at Tue, 01 Oct 2024 11:13:10 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 249925893
- current block number: 249925893

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 249925893 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:07:57.000Z",["0xA194FB4EaB262EC9886A119609bbB2800bdD3a2E"]],["2024-03-09T10:55:57.000Z",["0x413552461b0b2c13f117d885b52AaA2f23374B1D"]]]
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T12:42:53.000Z",["0x5f58BcCE409CDaFBbD705e720743b1EfF9fef28c"]],["2024-04-04T06:25:57.000Z",["0x1202e0557A23531D09015C802e993d6423685FfB"]]]
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:07:08.000Z",["0x50efC7f1290479cb879473512D89fDC80B726211"]],["2024-03-09T10:39:17.000Z",["0x04C6a52f3bf9F73618cD70F234AdB95a73325D1e"]],["2024-04-22T02:29:43.000Z",["0xe2cd603BFAe63EEFBDf0C51485f835D8B419A305"]]]
    }
```

Generated with discovered.json: 0x9281dc62a7c1cbfda3c467c88bf7126945197cb9

# Diff at Tue, 01 Oct 2024 11:12:02 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20675743
- current block number: 20675743

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20675743 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T06:39:59.000Z",["0xD2b679671354087ead3C683F48da4b738f0fC675"]],["2024-03-09T10:40:35.000Z",["0xb3EE39F57d96C3F2A5ab3886572dDc4EA34B529a"]],["2024-04-20T12:21:59.000Z",["0x7a0Bb4805EcB7fD3C8DAbbE4AFa0E91cB1761E34"]]]
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:23:35.000Z",["0xa005091c98e6793b90E1340Bbd36C5d6De36fB60"]],["2024-03-09T10:43:11.000Z",["0xF69302b6fF21116F9266bFA2fbE4ee23f6292875"]]]
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-14T12:14:35.000Z",["0x1DFF9a84A7Df94084995cAE2feac4a31fBCf4c9E"]],["2024-04-20T12:21:59.000Z",["0x01334Df58feE28db184ae9D11467F38F7437FD80"]]]
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T08:24:47.000Z",["0x0C25f3ACCB17a9D60408D1c79bD7218073DAd518"]]]
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:39:59.000Z",["0xA89aa7e3D34516EAB7129E401215d5d1239Ce715"]],["2024-03-09T10:10:11.000Z",["0xCC8256b3eBF21e27f04E360eED012f5752c1F5DD"]],["2024-04-20T12:21:59.000Z",["0xeaC8E6c1acBabC7135Fc8357FF2D718a36177Ab7"]]]
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:18:23.000Z",["0x161f4BAAb4052f20F5f4347eC4422556aA0477f0"]],["2024-03-09T10:47:11.000Z",["0x6d6Ce5A491cC2BE2f56AA02aa68AaE8acE927962"]]]
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-22T07:31:47.000Z",["0x2e8AD1434663b209EE59eF1a6612114239F4a190"]]]
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:16:47.000Z",["0x67EBB0b6273A2e5728410Af81609226A96ACcb3e"]],["2024-03-09T10:45:11.000Z",["0xD2ED3FA35be899fe850075946Fc7320bB4c18C29"]]]
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T07:42:59.000Z",["0x87743f9CccA4a6DFbFfB2856dC6839b1919a43FB"]],["2024-03-09T10:41:35.000Z",["0x240cfBdb89eBc09b678b24ba5d640A27B7D3051b"]],["2024-04-20T12:21:59.000Z",["0x65c7B3E1B877131986247B49474834b0347eF332"]]]
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-06-10T07:33:11.000Z",["0xdB97dBF9c0A20aA8B4787563B6bE04e83E7ECDFB"]]]
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T12:15:23.000Z",["0xc271a8e9eB2b10FCDe1709D76de6681249669D2e"]],["2024-04-04T06:23:47.000Z",["0x3203E813930bD710043c1d899fE38dD359307352"]]]
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:20:11.000Z",["0xa86ef37098C0507196A5f411AfFbf8f51FCe9637"]],["2024-03-09T10:46:11.000Z",["0xe98EDDAd1f49abc7586eE516d019D834FBDc2951"]]]
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      values.$pastUpgrades:
+        [["2024-03-01T08:22:35.000Z",["0xFF2568C81453a0741b1b97f3Fe598B07a927d79E"]],["2024-03-05T07:02:23.000Z",["0x04bF7cf48a68dfC744fc22662B90e2ecaf14D716"]],["2024-03-09T10:44:11.000Z",["0x8915B1750f337342F2b6A2eF1BF12e279e3b497E"]],["2024-04-20T12:21:59.000Z",["0x59Ad3580c9e0992D474954327f5879AF5B3e4a22"]]]
    }
```

Generated with discovered.json: 0x9eeff892b00d665fd1fedef86725b3eb91163a99

# Diff at Thu, 05 Sep 2024 14:10:54 GMT:

- chain: optimism
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d01da0bcdde8e77051659c9718e449a44f5f957a block: 124918219
- current block number: 124973335

## Description

Fee withdrawer changed to OptimismOwner.

## Watched changes

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9"
    }
```

Generated with discovered.json: 0x5d7f7de272164a612e3e4d7ef18b304b885d8334

# Diff at Thu, 05 Sep 2024 14:10:27 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d01da0bcdde8e77051659c9718e449a44f5f957a block: 19322901
- current block number: 19378036

## Description

Fee withdrawer changed to BaseOwner.

## Watched changes

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C"
    }
```

Generated with discovered.json: 0x7d50bd948c12967a5ab1bedb727d6805415e08c2

# Diff at Wed, 04 Sep 2024 07:33:43 GMT:

- chain: optimism
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 122588960
- current block number: 124918219

## Description

One signer is added to OptimismOwner MS (and threshold increased to 5/8).

## Watched changes

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      values.$members.7:
+        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      values.$members.6:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.5:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.$members.4:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.2:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.1:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$threshold:
-        4
+        5
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "5 of 8 (63%)"
    }
```

Generated with discovered.json: 0x7de113d773adcde00ce7f0b90bd20c96a3767383

# Diff at Wed, 04 Sep 2024 07:33:36 GMT:

- chain: mantapacific
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 2775705
- current block number: 3121124

## Description

Set forwardFeeAllocator to MantaOwner MS. The forwardFee consists of fees paid to 'validators' for `requestL2Transaction()`. One signer of MantaOwner MS is changed.

## Watched changes

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      values.$members.4:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.3:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3"
    }
```

Generated with discovered.json: 0x99950caada60d529c7280593f7c0b38503ffe929

# Diff at Wed, 04 Sep 2024 07:33:16 GMT:

- chain: zksync2
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 40563041
- current block number: 43367152

## Description

One signer of EraOwner MS is changed.

## Watched changes

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      values.$members.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.4:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.3:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

Generated with discovered.json: 0x724ebaf74ecc31838a2726032cc7f4dbf1157f46

# Diff at Wed, 04 Sep 2024 07:32:57 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 20389275
- current block number: 20675743

## Description

Set forwardFeeAllocator to EthereumOwner MS. (And withdraw 15 ETH of fees). The forwardFee consists of fees paid to 'validators' for `requestL2Transaction()`. One signer of EthereumOwner MS is changed.

## Watched changes

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      values.$members.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.4:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.3:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

Generated with discovered.json: 0x3f175e737441e0168f3f17bb38ed09bb8523ebc9

# Diff at Wed, 04 Sep 2024 07:32:40 GMT:

- chain: mantle
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 66927056
- current block number: 68652420

## Description

Set forwardFeeAllocator to MantleOwner MS. The forwardFee consists of fees paid to 'validators' for `requestL2Transaction()`.

## Watched changes

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.forwardFeeAllocator:
-        "0x0000000000000000000000000000000000000000"
+        "0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60"
    }
```

Generated with discovered.json: 0x9d20a45aef54e0a11919ca39a3300349b4e5abdd

# Diff at Wed, 04 Sep 2024 07:32:35 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 17596075
- current block number: 19322901

## Description

Add one signer to the MS, increase threshold to 5/8.

## Watched changes

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      values.$members.7:
+        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      values.$members.6:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.$members.5:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.$members.4:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.3:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.2:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.1:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.$threshold:
-        4
+        5
      values.multisigThreshold:
-        "4 of 7 (57%)"
+        "5 of 8 (63%)"
    }
```

Generated with discovered.json: 0x4bae17fea069f73f6181cb0fe40028bcfe782345

# Diff at Wed, 04 Sep 2024 07:32:20 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@878a951312cec062f5003f6749f781861b0cdba1 block: 236183206
- current block number: 249925893

## Description

Change one signer of the MS.

## Watched changes

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      values.$members.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.$members.4:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.$members.3:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.$members.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.$members.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.$members.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

Generated with discovered.json: 0x8fb1a9223f60ee1f8bdaf1e2ae445389d3c8e89d

# Diff at Mon, 02 Sep 2024 08:51:46 GMT:

- chain: blast
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8fcb30f6c613b5454aa9ecdec05a118442e9dc7b block: 5983401
- current block number: 8228641

## Description

Config related.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 5983401 (main branch discovery), not current.

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x646d06402506bb9ff77fdb6a25ccc86a7a71e41f

# Diff at Fri, 30 Aug 2024 08:18:08 GMT:

- chain: zksync2
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 40563041
- current block number: 40563041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 40563041 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x48419a5f8e0ba246d12e03416531dc7bf1666e92

# Diff at Fri, 30 Aug 2024 08:18:00 GMT:

- chain: mantapacific
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 2775705
- current block number: 2775705

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 2775705 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xfe97838bf763d4af9b4e8e21414cad76a5607ef2

# Diff at Fri, 30 Aug 2024 08:17:46 GMT:

- chain: scroll
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 7788134
- current block number: 7788134

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7788134 (main branch discovery), not current.

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract AdminMultisig (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x3df07a64992ffdc4f0c99745024eacb4dc59de4d

# Diff at Fri, 30 Aug 2024 08:17:42 GMT:

- chain: mantle
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 66927056
- current block number: 66927056

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 66927056 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x2047c328c746078051cc84da5403cc8f907080a8

# Diff at Fri, 30 Aug 2024 08:17:32 GMT:

- chain: linea
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 7681920
- current block number: 7681920

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7681920 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x086346a6cadc0dd620fa64682a084e9fbf6c4c5a

# Diff at Fri, 30 Aug 2024 08:17:27 GMT:

- chain: base
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 17596075
- current block number: 17596075

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17596075 (main branch discovery), not current.

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x4581d4cb0934e9444a32da90225c8625ce71e03e

# Diff at Fri, 30 Aug 2024 08:09:04 GMT:

- chain: optimism
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 122588960
- current block number: 122588960

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 122588960 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x0245cb3dd9cb99d92c2dae199ed7505a82ab2878

# Diff at Fri, 30 Aug 2024 08:06:28 GMT:

- chain: arbitrum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 236183206
- current block number: 236183206

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 236183206 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      receivedPermissions.1.via:
-        []
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0x8a30aed7137282cb4bd3ba55a944b709fc7b8a1f

# Diff at Fri, 30 Aug 2024 08:01:44 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20389275
- current block number: 20389275

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389275 (main branch discovery), not current.

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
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

Generated with discovered.json: 0x2a41feed6d324facc8ab3cc75595c1826d676167

# Diff at Fri, 23 Aug 2024 10:04:16 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 40563041
- current block number: 40563041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 40563041 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

Generated with discovered.json: 0xc6a57a74888bec5bfd5711e822644f1288c9ee3a

# Diff at Fri, 23 Aug 2024 10:04:03 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 2775705
- current block number: 2775705

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 2775705 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      values.$upgradeCount:
+        4
    }
```

Generated with discovered.json: 0xa7883e1a4c30e9eafe71b1f49c2387e02272785d

# Diff at Fri, 23 Aug 2024 10:03:53 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 5983401
- current block number: 5983401

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 5983401 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

Generated with discovered.json: 0x63c3f20c04bdcea530fb8d4de42b603f056595eb

# Diff at Fri, 23 Aug 2024 10:02:50 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 7788134
- current block number: 7788134

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7788134 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0x89518b8861a7b468c0a794b437d67c3362083723

# Diff at Fri, 23 Aug 2024 09:58:57 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 66927056
- current block number: 66927056

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 66927056 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      values.$upgradeCount:
+        4
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

Generated with discovered.json: 0x8396918b08f37fcb72fbdcea51ded3941aa2cb28

# Diff at Fri, 23 Aug 2024 09:58:11 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 122588960
- current block number: 122588960

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 122588960 (main branch discovery), not current.

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

Generated with discovered.json: 0xc3bb7d997fb08eb6ca552258ca348a1edfd931dd

# Diff at Fri, 23 Aug 2024 09:57:57 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 7681920
- current block number: 7681920

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7681920 (main branch discovery), not current.

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

Generated with discovered.json: 0xdc59fa8ac919c4ce129af4e5c7295cba97e1ad8b

# Diff at Fri, 23 Aug 2024 09:57:49 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 17596075
- current block number: 17596075

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17596075 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

Generated with discovered.json: 0x4fb288a3d6eccd2f8d0f1933ef73cb56b5a01660

# Diff at Fri, 23 Aug 2024 09:57:28 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 236183206
- current block number: 236183206

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 236183206 (main branch discovery), not current.

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

Generated with discovered.json: 0x3b88e8afdd381e9d7f2f7e669da66f71644d3f2a

# Diff at Fri, 23 Aug 2024 09:56:34 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@67597c7d6c810bc726594446890178150240711e block: 20389275
- current block number: 20389275

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389275 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      values.$upgradeCount:
+        3
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      values.$upgradeCount:
+        1
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      values.$upgradeCount:
+        2
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      values.$upgradeCount:
+        4
    }
```

Generated with discovered.json: 0xa61b7eed3c4f548f19043a311599895f4e12d72b

# Diff at Wed, 21 Aug 2024 10:09:04 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 40563041
- current block number: 40563041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 40563041 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98","via":[]}]
    }
```

```diff
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x3334552599C9aA1FE08CfF276A02033FF37646ca","via":[]}]
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08","via":[]}]
    }
```

Generated with discovered.json: 0xfd83ed71bd8a078fd622c1de22d19854c253cf0a

# Diff at Wed, 21 Aug 2024 10:09:01 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 2775705
- current block number: 2775705

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 2775705 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x44a65dc12865A1e5249b45b4868f32b0E37168FF"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x44a65dc12865A1e5249b45b4868f32b0E37168FF","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05","via":[]}]
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","via":[]},{"permission":"upgrade","target":"0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0","via":[]}]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3","via":[]}]
    }
```

```diff
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3","via":[]}]
    }
```

Generated with discovered.json: 0xe19028f424ef4a163e30f8def71e379e29f1a236

# Diff at Wed, 21 Aug 2024 10:08:58 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 5983401
- current block number: 5983401

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 5983401 (main branch discovery), not current.

```diff
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x730200f698cc8Ff16C00F4E8520Fd780B916D50E","via":[]}]
    }
```

```diff
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x730200f698cc8Ff16C00F4E8520Fd780B916D50E","via":[]}]
    }
```

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD","0x3f64e2e09732969813904a8473074CFADeE66AF1"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD","via":[]},{"permission":"upgrade","target":"0x3f64e2e09732969813904a8473074CFADeE66AF1","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19","via":[]}]
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b","via":[]}]
    }
```

Generated with discovered.json: 0xba17e846374d11726b45eed293ba3894a17344ac

# Diff at Wed, 21 Aug 2024 10:08:56 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 7788134
- current block number: 7788134

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7788134 (main branch discovery), not current.

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xC4673dAbfAf04D2A430e244B63F040D27199102f","via":[]}]
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c","via":[]}]
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77","via":[]}]
    }
```

```diff
    contract AdminMultisig (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x119B9459D9119D07c23aD06778AeaBec804Fd1a2","0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x119B9459D9119D07c23aD06778AeaBec804Fd1a2","via":[]},{"permission":"upgrade","target":"0xd8428A59B60Df2d81514D429D57DF23293f1bCe7","via":[]}]
    }
```

Generated with discovered.json: 0x6d7752a9faa6ff12dbe96d4f680ce3ca3308fce1

# Diff at Wed, 21 Aug 2024 10:08:50 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 66927056
- current block number: 66927056

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 66927056 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","via":[]},{"permission":"upgrade","target":"0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82","via":[]}]
    }
```

```diff
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60","via":[]}]
    }
```

```diff
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60","via":[]}]
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2","via":[]}]
    }
```

Generated with discovered.json: 0xc5b39424495a8c0ac94d36d9f41f211f96b4c40b

# Diff at Wed, 21 Aug 2024 10:08:31 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 122588960
- current block number: 122588960

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 122588960 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b","via":[]}]
    }
```

```diff
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4","via":[]}]
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x5Bd51296423A9079b931414C1De65e7057326EaA"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x5Bd51296423A9079b931414C1De65e7057326EaA","via":[]}]
    }
```

```diff
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

Generated with discovered.json: 0x2f5a06fc86d39de1707c614e8f662e8aedfd57b6

# Diff at Wed, 21 Aug 2024 10:08:19 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 7681920
- current block number: 7681920

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7681920 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec","via":[]}]
    }
```

```diff
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0Bff4B38792a95314b3463E1Bf9831BDa1995391","via":[]}]
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x62cE247f34dc316f93D3830e4Bf10959FCe630f8","via":[]}]
    }
```

Generated with discovered.json: 0xc9e4ea4138df34eb0d2b8fb49cfc888beea54032

# Diff at Wed, 21 Aug 2024 10:08:08 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 17596075
- current block number: 17596075

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17596075 (main branch discovery), not current.

```diff
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE","via":[]}]
    }
```

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x80d12A78EfE7604F00ed07aB2f16F643301674D5"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x80d12A78EfE7604F00ed07aB2f16F643301674D5","via":[]}]
    }
```

```diff
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C","via":[]}]
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd","via":[]}]
    }
```

Generated with discovered.json: 0xf5ed5654a4bf603d5d83fd21c51942d132645e0c

# Diff at Wed, 21 Aug 2024 10:07:50 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 236183206
- current block number: 236183206

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 236183206 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585","via":[]}]
    }
```

```diff
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F","via":[]}]
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x7bd79DEd935B542fb22c74305a4d2A293C18483a","0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x7bd79DEd935B542fb22c74305a4d2A293C18483a","via":[]},{"permission":"upgrade","target":"0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x48698A17D193bFc882395AC06a1DEdbb222F2917","via":[]}]
    }
```

```diff
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F","via":[]}]
    }
```

Generated with discovered.json: 0x8d6ddf15c40cfd5925b8a53c7bea3c0cf263e367

# Diff at Wed, 21 Aug 2024 10:06:44 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20389275
- current block number: 20389275

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389275 (main branch discovery), not current.

```diff
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xAd16eDCF7DEB7e90096A259c81269d811544B6B6","via":[]}]
    }
```

```diff
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

```diff
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9","via":[]}]
    }
```

```diff
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2","via":[]}]
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","0x273D59aed2d793167c162E64b9162154B07583C0","0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158","0x5fD9F73286b7E8683Bab45019C94553b93e015Cf","0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D","0x803460416C2682Ac54FccF03eF77b10A12f2809b","0x83Bc7394738A7A084081aF22EEC0051908c0055c","0x986c905087a663db3C81ad319b94c1E9dd388e92","0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269","0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","via":[]},{"permission":"upgrade","target":"0x273D59aed2d793167c162E64b9162154B07583C0","via":[]},{"permission":"upgrade","target":"0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158","via":[]},{"permission":"upgrade","target":"0x5fD9F73286b7E8683Bab45019C94553b93e015Cf","via":[]},{"permission":"upgrade","target":"0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D","via":[]},{"permission":"upgrade","target":"0x803460416C2682Ac54FccF03eF77b10A12f2809b","via":[]},{"permission":"upgrade","target":"0x83Bc7394738A7A084081aF22EEC0051908c0055c","via":[]},{"permission":"upgrade","target":"0x986c905087a663db3C81ad319b94c1E9dd388e92","via":[]},{"permission":"upgrade","target":"0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269","via":[]},{"permission":"upgrade","target":"0xeCD189e0f390826E137496a4e4a23ACf76c942Ab","via":[]}]
    }
```

```diff
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

```diff
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xdb4D755E3b8735314147b9bB146327C269701E2D","via":[]}]
    }
```

Generated with discovered.json: 0xd0c699fa1ecd3ab39127652bf279e28e11fb35e4

# Diff at Fri, 09 Aug 2024 12:03:57 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 236183206
- current block number: 236183206

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 236183206 (main branch discovery), not current.

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      assignedPermissions.upgrade.1:
-        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
+        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
      assignedPermissions.upgrade.0:
-        "0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"
+        "0x7bd79DEd935B542fb22c74305a4d2A293C18483a"
    }
```

Generated with discovered.json: 0xaf2aa8acf3242c7ea466c9adf4e46b5b5631c8b2

# Diff at Fri, 09 Aug 2024 12:03:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bf40aa32f030fd312056ca0ef198c8550467d1d7 block: 20389275
- current block number: 20389275

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389275 (main branch discovery), not current.

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      assignedPermissions.upgrade.9:
-        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
+        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      assignedPermissions.upgrade.8:
-        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
+        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      assignedPermissions.upgrade.7:
-        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
+        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
      assignedPermissions.upgrade.6:
-        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
+        "0x83Bc7394738A7A084081aF22EEC0051908c0055c"
      assignedPermissions.upgrade.5:
-        "0x273D59aed2d793167c162E64b9162154B07583C0"
+        "0x803460416C2682Ac54FccF03eF77b10A12f2809b"
      assignedPermissions.upgrade.4:
-        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
      assignedPermissions.upgrade.3:
-        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
+        "0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
      assignedPermissions.upgrade.1:
-        "0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D"
+        "0x273D59aed2d793167c162E64b9162154B07583C0"
      assignedPermissions.upgrade.0:
-        "0x5fD9F73286b7E8683Bab45019C94553b93e015Cf"
+        "0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002"
    }
```

Generated with discovered.json: 0x5a2da4664d1fdf7f031ace8c5c557531374754ab

# Diff at Fri, 09 Aug 2024 10:15:12 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 40563041
- current block number: 40563041

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 40563041 (main branch discovery), not current.

```diff
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"]
      assignedPermissions.upgrade:
+        ["0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A"]
      values.$multisigThreshold:
-        "5 of 8 (63%)"
      values.getOwners:
-        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        5
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 8 (63%)"
    }
```

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"]
      assignedPermissions.upgrade:
+        ["0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08"]
    }
```

Generated with discovered.json: 0x4d5d69268c2ca065474e71d7ff199b2301573618

# Diff at Fri, 09 Aug 2024 10:15:08 GMT:

- chain: mantapacific
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 2775705
- current block number: 2775705

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 2775705 (main branch discovery), not current.

```diff
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x44a65dc12865A1e5249b45b4868f32b0E37168FF"]
      assignedPermissions.upgrade:
+        ["0x44a65dc12865A1e5249b45b4868f32b0E37168FF"]
    }
```

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"]
      assignedPermissions.upgrade:
+        ["0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"]
      values.$multisigThreshold:
-        "5 of 8 (63%)"
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xC75EFCffEE930706daec5CaCA012551f6a1845D7"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 8 (63%)"
    }
```

Generated with discovered.json: 0x07d235a5bfd9154b2b77e5ce71d976492c259e26

# Diff at Fri, 09 Aug 2024 10:15:05 GMT:

- chain: blast
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 5983401
- current block number: 5983401

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 5983401 (main branch discovery), not current.

```diff
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD","0x3f64e2e09732969813904a8473074CFADeE66AF1"]
      assignedPermissions.upgrade:
+        ["0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD","0x3f64e2e09732969813904a8473074CFADeE66AF1"]
      values.$multisigThreshold:
-        "6 of 8 (75%)"
      values.getOwners:
-        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"]
      values.getThreshold:
-        6
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"]
      values.$threshold:
+        6
      values.multisigThreshold:
+        "6 of 8 (75%)"
    }
```

```diff
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"]
      assignedPermissions.upgrade:
+        ["0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b"]
    }
```

Generated with discovered.json: 0x8b58f760dcebb2fbffdb7b03c378922d1f540983

# Diff at Fri, 09 Aug 2024 10:15:03 GMT:

- chain: scroll
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 7788134
- current block number: 7788134

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7788134 (main branch discovery), not current.

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"]
      assignedPermissions.upgrade:
+        ["0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c"]
    }
```

```diff
    contract AdminMultisig (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x119B9459D9119D07c23aD06778AeaBec804Fd1a2","0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"]
      assignedPermissions.upgrade:
+        ["0x119B9459D9119D07c23aD06778AeaBec804Fd1a2","0xd8428A59B60Df2d81514D429D57DF23293f1bCe7"]
      values.$multisigThreshold:
-        "5 of 7 (71%)"
      values.getOwners:
-        ["0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5","0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144","0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272","0x45b62A07c525278F2ecd7915130E797B04B05C48"]
      values.getThreshold:
-        5
      values.$members:
+        ["0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5","0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xb2c9E9a8eDEF1488E75F9E5b65Be14751733B144","0xda9f561F0d8d7061fa47e47E352eAD6844Ae3272","0x45b62A07c525278F2ecd7915130E797B04B05C48"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 7 (71%)"
    }
```

Generated with discovered.json: 0xb3abeaadde332589421296e5a42eef7517e05214

# Diff at Fri, 09 Aug 2024 10:14:58 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 66927056
- current block number: 66927056

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 66927056 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"]
      assignedPermissions.upgrade:
+        ["0xD784d7128B46B60Ca7d8BdC17dCEC94917455657","0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0"]
      values.$multisigThreshold:
-        "5 of 8 (63%)"
      values.getOwners:
-        ["0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5","0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        5
      values.$members:
+        ["0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5","0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 8 (63%)"
    }
```

```diff
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"]
      assignedPermissions.upgrade:
+        ["0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2"]
    }
```

Generated with discovered.json: 0x515218ccc8a2023cbc1df91afe6d29537249c724

# Diff at Fri, 09 Aug 2024 10:14:38 GMT:

- chain: optimism
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 122588960
- current block number: 122588960

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 122588960 (main branch discovery), not current.

```diff
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"]
      assignedPermissions.upgrade:
+        ["0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b"]
      values.$multisigThreshold:
-        "4 of 7 (57%)"
      values.getOwners:
-        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        4
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        4
      values.multisigThreshold:
+        "4 of 7 (57%)"
    }
```

```diff
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x5Bd51296423A9079b931414C1De65e7057326EaA"]
      assignedPermissions.upgrade:
+        ["0x5Bd51296423A9079b931414C1De65e7057326EaA"]
    }
```

Generated with discovered.json: 0x2089e3eb3876579f2d95597b91f2ebd5d89feef2

# Diff at Fri, 09 Aug 2024 10:14:26 GMT:

- chain: linea
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 7681920
- current block number: 7681920

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 7681920 (main branch discovery), not current.

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"]
      assignedPermissions.upgrade:
+        ["0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB"]
      values.$multisigThreshold:
-        "5 of 8 (63%)"
      values.getOwners:
-        ["0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5","0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        5
      values.$members:
+        ["0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5","0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 8 (63%)"
    }
```

```diff
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"]
      assignedPermissions.upgrade:
+        ["0x62cE247f34dc316f93D3830e4Bf10959FCe630f8"]
    }
```

Generated with discovered.json: 0x4347b60465d4f469d7a829995eb1b4548deaf759

# Diff at Fri, 09 Aug 2024 10:14:15 GMT:

- chain: base
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 17596075
- current block number: 17596075

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 17596075 (main branch discovery), not current.

```diff
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x80d12A78EfE7604F00ed07aB2f16F643301674D5"]
      assignedPermissions.upgrade:
+        ["0x80d12A78EfE7604F00ed07aB2f16F643301674D5"]
    }
```

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"]
      assignedPermissions.upgrade:
+        ["0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd"]
      values.$multisigThreshold:
-        "4 of 7 (57%)"
      values.getOwners:
-        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        4
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        4
      values.multisigThreshold:
+        "4 of 7 (57%)"
    }
```

Generated with discovered.json: 0x95ee912601a055d0374480a11c0f88d66cf984e0

# Diff at Fri, 09 Aug 2024 10:13:57 GMT:

- chain: arbitrum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 236183206
- current block number: 236183206

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 236183206 (main branch discovery), not current.

```diff
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"]
      assignedPermissions.upgrade:
+        ["0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585"]
    }
```

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x7bd79DEd935B542fb22c74305a4d2A293C18483a","0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A"]
      assignedPermissions.upgrade:
+        ["0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A","0x7bd79DEd935B542fb22c74305a4d2A293C18483a"]
      values.$multisigThreshold:
-        "5 of 8 (63%)"
      values.getOwners:
-        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        5
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 8 (63%)"
    }
```

Generated with discovered.json: 0xb371747445419ec29fa13f67744c8632cccd2814

# Diff at Fri, 09 Aug 2024 10:13:07 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20389275
- current block number: 20389275

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20389275 (main branch discovery), not current.

```diff
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"]
      assignedPermissions.upgrade:
+        ["0xAd16eDCF7DEB7e90096A259c81269d811544B6B6"]
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      assignedPermissions.admin:
-        ["0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","0x273D59aed2d793167c162E64b9162154B07583C0","0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158","0x5fD9F73286b7E8683Bab45019C94553b93e015Cf","0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D","0x803460416C2682Ac54FccF03eF77b10A12f2809b","0x83Bc7394738A7A084081aF22EEC0051908c0055c","0x986c905087a663db3C81ad319b94c1E9dd388e92","0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269","0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"]
      assignedPermissions.upgrade:
+        ["0x5fD9F73286b7E8683Bab45019C94553b93e015Cf","0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D","0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158","0xeCD189e0f390826E137496a4e4a23ACf76c942Ab","0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269","0x273D59aed2d793167c162E64b9162154B07583C0","0x986c905087a663db3C81ad319b94c1E9dd388e92","0x83Bc7394738A7A084081aF22EEC0051908c0055c","0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002","0x803460416C2682Ac54FccF03eF77b10A12f2809b"]
      values.$multisigThreshold:
-        "5 of 8 (63%)"
      values.getOwners:
-        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
-        5
      values.$members:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xC75EFCffEE930706daec5CaCA012551f6a1845D7","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.$threshold:
+        5
      values.multisigThreshold:
+        "5 of 8 (63%)"
    }
```

Generated with discovered.json: 0x00aa46468de35ce7b94c77f6909a9f0e2568a09a

# Diff at Sun, 04 Aug 2024 10:28:44 GMT:

- chain: linea
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@14945a4ebc63b3db3867f33067f31f159fedd9a9 block: 6349728
- current block number: 7681920

## Description

One signer in the Owner MS is replaced and one validator removed.

## Watched changes

```diff
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391) {
    +++ description: None
      values.getOwners.5:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.getOwners.4:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
      values.getOwners.3:
-        "0xC75EFCffEE930706daec5CaCA012551f6a1845D7"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.getOwners.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.getOwners.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.getOwners.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
    }
```

```diff
-   Status: DELETED
    contract  (0x217C85a8B14466963905C22E817Dd1553fa62DFC)
    +++ description: None
```

```diff
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05) {
    +++ description: None
      values.validators.2:
-        "0x509ff56c152315EdeE91A2e0f059195519507e01"
      values.validators.1:
-        "0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb"
+        "0x509ff56c152315EdeE91A2e0f059195519507e01"
      values.validators.0:
-        "0x217C85a8B14466963905C22E817Dd1553fa62DFC"
+        "0x54B39C0e4089f0789b9f8EdE20D725e1AFF805Cb"
    }
```

Generated with discovered.json: 0x809763bec8085ad7f96fd287369ad8a7647a56b2

# Diff at Tue, 30 Jul 2024 11:18:43 GMT:

- chain: zksync2
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b2b6471ff62871f4956541f42ec025c356c08f7e block: 38562106
- current block number: 38562106

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 38562106 (main branch discovery), not current.

```diff
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98) {
    +++ description: None
      unverified:
-        true
      values.owner:
+        "0x3334552599C9aA1FE08CfF276A02033FF37646ca"
    }
```

Generated with discovered.json: 0xdb8ff93053129b28521c5831fc3d87d513d1428e

# Diff at Fri, 26 Jul 2024 09:00:25 GMT:

- chain: mantle
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 66795905
- current block number: 66927056

## Description

One signer is added to the Owner MS, and the threshold is increased to 5.

## Watched changes

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      values.$multisigThreshold:
-        "4 of 7 (57%)"
+        "5 of 8 (63%)"
      values.getOwners.7:
+        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
      values.getOwners.6:
-        "0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"
+        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
      values.getOwners.5:
-        "0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9"
+        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
      values.getOwners.4:
-        "0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db"
+        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
      values.getOwners.3:
-        "0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92"
+        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
      values.getOwners.2:
-        "0xF801886AE2e127A269B0F11892edb54F692d02dF"
+        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
      values.getOwners.1:
-        "0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5"
+        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
      values.getOwners.0:
-        "0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10"
+        "0xd30898ECdc21C72250a5fd1dbD37FF7D63237Db5"
      values.getThreshold:
-        4
+        5
    }
```

Generated with discovered.json: 0x48895f2e81c94c737dd2f79015ae61f53db17593

# Diff at Fri, 26 Jul 2024 08:11:43 GMT:

- chain: base
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 16993704
- current block number: 17596075

## Description

Base admin / owner MS threshold is lowered to 4/7.

## Watched changes

```diff
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C) {
    +++ description: None
      values.$multisigThreshold:
-        "5 of 7 (71%)"
+        "4 of 7 (57%)"
      values.getThreshold:
-        5
+        4
    }
```

Generated with discovered.json: 0x597584cf793814ce5a34508814da3c40519a17dd

# Diff at Fri, 26 Jul 2024 08:09:58 GMT:

- chain: arbitrum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 231384315
- current block number: 236183206

## Description

The admin / owner MS threshold is lowered to 5/8.

## Watched changes

```diff
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F) {
    +++ description: None
      values.$multisigThreshold:
-        "6 of 8 (75%)"
+        "5 of 8 (63%)"
      values.getThreshold:
-        6
+        5
    }
```

Generated with discovered.json: 0xf6aa6335d2d9c7bfd38d9bd5081837c100dc94a7

# Diff at Fri, 26 Jul 2024 08:03:49 GMT:

- chain: mantapacific
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 2708488
- current block number: 2775705

## Description

Apparently a threshold change, but the contract is still unverified. (partial match source available on blockscout)

## Watched changes

```diff
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3) {
    +++ description: None
      values.$multisigThreshold:
-        "6 of 8 (75%)"
+        "5 of 8 (63%)"
    }
```

Generated with discovered.json: 0xedbd057508280d9873d1196125e4fa0e7282bc84

# Diff at Fri, 26 Jul 2024 07:58:46 GMT:

- chain: scroll
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 7357351
- current block number: 7788134

## Description

The governance (owner, admin roles) of the scroll contracts are transferred from an EOA to a new Multisig.

## Watched changes

```diff
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2) {
    +++ description: None
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.getGovernor:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
    }
```

```diff
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f) {
    +++ description: None
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
    }
```

```diff
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7) {
    +++ description: None
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77"
    }
```

```diff
+   Status: CREATED
    contract AdminMultisig (0xeCa8EB8B909A29C2F912d5b0cBB153a43c860c77)
    +++ description: None
```

## Source code changes

```diff
.../scroll/.flat/AdminMultisig/GnosisSafeL2.sol    | 1031 ++++++++++++++++++++
 .../.flat/AdminMultisig/GnosisSafeProxy.p.sol      |   34 +
 2 files changed, 1065 insertions(+)
```

Generated with discovered.json: 0x1429d9ddac3ecc8a4b4dc214718d0c0d33972334

# Diff at Fri, 26 Jul 2024 07:37:44 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f98f9bf0ba32e20ec33942af664ae6ed27e8172d block: 20289552
- current block number: 20389275

## Description

The ScrollL1Gateway admin and owner are changed from the zkLinkNova deployer to the EthereumOwner MS. The same MS is already owner and admin of all other gateways on ethereum.

## Watched changes

```diff
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92) {
    +++ description: None
      values.$admin:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
      values.owner:
-        "0x344A908d1a7b7d06B7AD7169C1db81fc9d496dE9"
+        "0xdb4D755E3b8735314147b9bB146327C269701E2D"
    }
```

```diff
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D) {
    +++ description: None
      assignedPermissions.admin.9:
+        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
      assignedPermissions.admin.8:
-        "0xeCD189e0f390826E137496a4e4a23ACf76c942Ab"
+        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
      assignedPermissions.admin.7:
-        "0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269"
+        "0x986c905087a663db3C81ad319b94c1E9dd388e92"
      values.$multisigThreshold:
-        "6 of 8 (75%)"
+        "5 of 8 (63%)"
      values.getThreshold:
-        6
+        5
    }
```

Generated with discovered.json: 0xab25db57124d1d2d28a30d457b8e868e0416a172

# Diff at Tue, 23 Jul 2024 08:08:52 GMT:

- chain: mantle
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1286bb7168d7a169aadeaa92b326e3a5a9f00bf4 block: 66630033
- current block number: 66795905

## Description

Change the explorer from blockscout to etherscan like for Mantle.
The source is verified on both but only Etherscan one returns a correct result.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 66630033 (main branch discovery), not current.

```diff
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60) {
    +++ description: None
      unverified:
-        true
      values.domainSeparator:
+        "0x8ebc72747d383ee6fea9342b35202682cad3166f782cebee00f825155d20b2e4"
      values.getChainId:
+        5000
      values.getOwners:
+        ["0x7785bccF9110C188Dad39bE49D4Cdf6c6CC03F10","0x4D9b22B92Ff9faFAc013f82faCA88BDa8E778cb5","0xF801886AE2e127A269B0F11892edb54F692d02dF","0xd8F26118505417Ef6468Ac8A2AE1E5117245Db92","0x824C9364A6CF8f5EB542ad2ca8F5705561C8b1db","0x24a257B7D975E7ec6219C4cFCbcF6E504253c7A9","0xcC1A2bd1a459be0C7fAd3B7F9Fa9a6CBBFE9BFa5"]
      values.getThreshold:
+        4
      values.VERSION:
+        "1.3.0"
      template:
+        "GnosisSafe"
    }
```

Generated with discovered.json: 0x9c38ef301be16ede2a03d4ef7be10db31587c37d

# Diff at Mon, 08 Jul 2024 11:13:47 GMT:

- chain: zksync2
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 38562106

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract EraOwner (0x3334552599C9aA1FE08CfF276A02033FF37646ca)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0xaB3DDB86072a35d74beD49AA0f9210098ebf2D08)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xaFe8C7Cf33eD0fee179DFF20ae174C660883273A)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EraProxyAdmin (0xe8184919c7200EF09e7007DFaB89BA4a99CeDc98)
    +++ description: None
```

Generated with discovered.json: 0x35ed1bc9d854f4ae1497773397ef884bc0f57ae9

# Diff at Fri, 05 Jul 2024 13:17:46 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 20240549

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract Arbitrator (0x1Ee09A2cAa0813A5183f90F5a6d0E4871f4C6002)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ArbitrumL1Gateway (0x273D59aed2d793167c162E64b9162154B07583C0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthereumProxyAdmin (0x315255c1bA35A1DdAc48CF054bc4e3a0929160b2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastL1Gateway (0x41FaF46Ca4Dfd912B65B66D29BdD432782BB1158)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseL1Gateway (0x4eEA93966AA5cd658225E0D43b665A5a491d2b7E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0x5fD9F73286b7E8683Bab45019C94553b93e015Cf)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantaL1Gateway (0x649Dfa2c4d09D877419fA1eDC4005BfbEF7CD82D)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismL1Gateway (0x668e8F67adB8219e1816C2E5bBEa055A78AF3026)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LineaL1Gateway (0x803460416C2682Ac54FccF03eF77b10A12f2809b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthereumL1Gateway (0x83Bc7394738A7A084081aF22EEC0051908c0055c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollL1Gateway (0x986c905087a663db3C81ad319b94c1E9dd388e92)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0xAd16eDCF7DEB7e90096A259c81269d811544B6B6)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EthereumOwner (0xdb4D755E3b8735314147b9bB146327C269701E2D)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleL1Gateway (0xdE1Ce751405Fe6D836349226EEdCDFFE1C3BE269)
    +++ description: None
```

```diff
+   Status: CREATED
    contract EraL1Gateway (0xeCD189e0f390826E137496a4e4a23ACf76c942Ab)
    +++ description: None
```

Generated with discovered.json: 0xca456511d105080dbc231beb25223ed9fdb9bf4c

# Diff at Thu, 04 Jul 2024 14:15:56 GMT:

- chain: linea
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 6349728

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract LineaOwner (0x0Bff4B38792a95314b3463E1Bf9831BDa1995391)
    +++ description: None
```

```diff
+   Status: CREATED
    contract  (0x217C85a8B14466963905C22E817Dd1553fa62DFC)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ValidatorTimelock (0x509ff56c152315EdeE91A2e0f059195519507e01)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0x5Cb18b6e4e6F3b46Ce646b0f4704D53724C5Df05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x62cE247f34dc316f93D3830e4Bf10959FCe630f8)
    +++ description: None
```

```diff
+   Status: CREATED
    contract LineaL2Gateway (0x7b5780d6df85A7dF96a3e1A019639a1dbDe937dB)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Verifier (0x902C3806A84f4e855a8746e92d7F1C9a51400458)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Governance (0xeF528a8Ca4B6aFDB6716Ef9f11bCa0c5C47454ec)
    +++ description: None
```

Generated with discovered.json: 0x4e01f9510bb002c5303c9be45611bc4e29f50750

# Diff at Thu, 04 Jul 2024 14:14:21 GMT:

- chain: mantapacific
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 2587849

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract MantaProxyAdmin (0x01aFbE3D5DC8A0C8271de9bCB091224f037EfE05)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x44a65dc12865A1e5249b45b4868f32b0E37168FF)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantaOwner (0x6ed8745d9ad0EE1fEeB060d63c7cf78A7E4c2dE3)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantaL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0)
    +++ description: None
```

Generated with discovered.json: 0x3ac15f495d5328c8ecd593969f7928413892579e

# Diff at Thu, 04 Jul 2024 14:11:04 GMT:

- chain: mantle
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 65985974

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract MantleOwner (0x1aB4D3cfcCCB28DBc8993454f461f3565281BB60)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x62351b47e060c61868Ab7E05920Cb42bD9A5f2B2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xD784d7128B46B60Ca7d8BdC17dCEC94917455657)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleL2Gateway (0xe946aBB40928326ce5bFF303E7B8f0f253EA39D0)
    +++ description: None
```

```diff
+   Status: CREATED
    contract MantleProxyAdmin (0xeAe8e5180EAE503E4Ffef2F5D48E20164eD41b82)
    +++ description: None
```

Generated with discovered.json: 0xb86797b97573e6d0defa28430623799a7e5e5952

# Diff at Thu, 04 Jul 2024 14:10:31 GMT:

- chain: blast
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 5646203

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract zkLink (0x29BA92Fe724beD5c5EBfd0099F2F64a6DC5078FD)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastL2Gateway (0x3f64e2e09732969813904a8473074CFADeE66AF1)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastOwner (0x730200f698cc8Ff16C00F4E8520Fd780B916D50E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x8Df0c2bA3916bF4789c50dEc5A79b2fc719F500b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BlastProxyAdmin (0xB5111Bda1E59b220d0Cf8D519CEDac46cb3B4c19)
    +++ description: None
```

Generated with discovered.json: 0xa51534df8bfe3518dad65a0bf2236ff93765bf84

# Diff at Thu, 04 Jul 2024 14:10:17 GMT:

- chain: optimism
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 122251717

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract OptimismOwner (0x2c3FF918E3925CC3ba95f41307D1cfBEFDF93dB9)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0x46C8D02E93d5a03899dFa7Cf8A40A07589A3fA1b)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x5Bd51296423A9079b931414C1De65e7057326EaA)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismProxyAdmin (0xA688B4E1375Ed6b9129dF4959da4a271B33e50a4)
    +++ description: None
```

```diff
+   Status: CREATED
    contract OptimismL2Gateway (0xaD5d729291C0d6A299E370814CA6Ce1c8C25b51c)
    +++ description: None
```

Generated with discovered.json: 0x8fcd3cdd6b188eeda0d5b3e26aa9565887e41916

# Diff at Thu, 04 Jul 2024 14:09:46 GMT:

- chain: scroll
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 7132743

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract zkLink (0x119B9459D9119D07c23aD06778AeaBec804Fd1a2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x3C7c0ebFCD5786ef48df5ed127cdDEb806db976c)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollProxyAdmin (0xC4673dAbfAf04D2A430e244B63F040D27199102f)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ScrollL2Gateway (0xd8428A59B60Df2d81514D429D57DF23293f1bCe7)
    +++ description: None
```

Generated with discovered.json: 0xd40a7f76a3c835dc8caeb94c859893b3483f8a4b

# Diff at Thu, 04 Jul 2024 14:09:20 GMT:

- chain: base
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 16656405

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract BaseL2Gateway (0x1054Ff8B3B7B9F68d2e55C4A42E8952332c69011)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0x80d12A78EfE7604F00ed07aB2f16F643301674D5)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseProxyAdmin (0x85F0d9da054C5FE399E079Cc0b47de74be5b22AE)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xE473ce141b1416Fe526eb63Cf7433b7B8d7264Dd)
    +++ description: None
```

```diff
+   Status: CREATED
    contract BaseOwner (0xEf1c84A2fdCE663b75dB3F822cBe1cFddaaa162C)
    +++ description: None
```

Generated with discovered.json: 0x85cbc6a4cd4dcbb2283e6b810b1867b8faaeacc6

# Diff at Thu, 04 Jul 2024 14:08:47 GMT:

- chain: arbitrum
- author: Luca Donno (<donnoh99@gmail.com>)
- current block number: 228694559

## Description

Provide description of changes. This section will be preserved.

## Initial discovery

```diff
+   Status: CREATED
    contract ArbitrumProxyAdmin (0x48698A17D193bFc882395AC06a1DEdbb222F2917)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ArbitrumL2Gateway (0x7bd79DEd935B542fb22c74305a4d2A293C18483a)
    +++ description: None
```

```diff
+   Status: CREATED
    contract ArbitrumOwner (0xa29fFe244898CBec19DFEaAfB5cE671389FfF60F)
    +++ description: None
```

```diff
+   Status: CREATED
    contract L1ERC20Bridge (0xfB0Ad0B3C2605A7CA33d6badd0C685E11b8F5585)
    +++ description: None
```

```diff
+   Status: CREATED
    contract zkLink (0xFF73a1a1d27951A005eb23276dc99CB7F8d5420A)
    +++ description: None
```

