Generated with discovered.json: 0x4dc3075658bb2b43be8d59c420d3220db31f2348

# Diff at Mon, 28 Dec 2026 13:03:15 GMT:

- id: 687e1f77
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e21b502cf2d1df5009f3e545076605b106dd6d08 block: 1796919975
- current timestamp: 1798461307

## Description

Proofs move from BN254 to BLS12-381, as Lighter on Ethereum did on 2026-12-10: new ZkLighterVerifier (no sources published yet), new DesertVerifier with the same verification key as on Ethereum.

## Watched changes

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        9
+        10
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (robinhood:0x93c83bdA3A45241729Ce150C1e3677bA7389c0D0) [N/A]
    +++ description: None
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      sourceHashes.1:
-        "0xbe47b96795c2ada86e139cf559bfaaca4ccd44604520144767aac97b9d07797f"
+        "0xa6b8a3c95ddf82c633662cca6e0342b1fbd86fad61a3eef2a95c29761284be7e"
      values.$implementation.0:
-        "robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70"
+        "robinhood:0x7b6283062e3C1E8D2FaA65fE2501c8A17fF9f906"
      values.$implementation.1:
-        "robinhood:0x8E1aF081a30C5d632999b8ECA8438B911a4670EB"
+        "robinhood:0xB9B3B8EEA9f3a01644Db285F10C5628B658c8E73"
      values.$pastUpgrades.6:
+        ["2026-12-24T21:00:44.000Z","0xd884239ecede20cd8964e465f565ddb20cc6a00398799d1436382b64c9aca244",["robinhood:0x7b6283062e3C1E8D2FaA65fE2501c8A17fF9f906"]]
      values.$upgradeCount:
-        6
+        7
      values.additionalZkLighter:
-        "robinhood:0x8E1aF081a30C5d632999b8ECA8438B911a4670EB"
+        "robinhood:0xB9B3B8EEA9f3a01644Db285F10C5628B658c8E73"
+++ severity: HIGH
      values.desertVerifier:
-        "robinhood:0x93c83bdA3A45241729Ce150C1e3677bA7389c0D0"
+        "robinhood:0xfAc0278BFFbB989489a2c2E16E77dbaBF57AA396"
      values.getTarget:
-        "robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70"
+        "robinhood:0x7b6283062e3C1E8D2FaA65fE2501c8A17fF9f906"
      implementationNames.robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70:
-        "ZkLighter"
      implementationNames.robinhood:0x8E1aF081a30C5d632999b8ECA8438B911a4670EB:
-        "AdditionalZkLighter"
      implementationNames.robinhood:0x7b6283062e3C1E8D2FaA65fE2501c8A17fF9f906:
+        "ZkLighter"
      implementationNames.robinhood:0xB9B3B8EEA9f3a01644Db285F10C5628B658c8E73:
+        "AdditionalZkLighter"
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x1d059fe557cbd3efc13150cb0fb82dde5038054e5dcef4b2aff9c30cd35d460c"
+        "0xff5339b2a0a4e679502cba5c326ac598ecfdee00574d4866fbc2cd484b13fef1"
      values.$implementation:
-        "robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8"
+        "robinhood:0xc5e96aDb4826Bf0779e14E0931d01843B318f35f"
      values.$pastUpgrades.8:
+        ["2026-12-24T21:00:44.000Z","0xd884239ecede20cd8964e465f565ddb20cc6a00398799d1436382b64c9aca244",["robinhood:0xc5e96aDb4826Bf0779e14E0931d01843B318f35f"]]
      values.$upgradeCount:
-        8
+        9
      values.getTarget:
-        "robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8"
+        "robinhood:0xc5e96aDb4826Bf0779e14E0931d01843B318f35f"
      implementationNames.robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8:
-        "ZkLighterVerifier"
      implementationNames.robinhood:0xc5e96aDb4826Bf0779e14E0931d01843B318f35f:
+        "ZkLighterVerifier"
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (robinhood:0xfAc0278BFFbB989489a2c2E16E77dbaBF57AA396) [N/A]
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
```

## Source code changes

```diff
.../{.flat@1796919975 => .flat}/DesertVerifier.sol | 833 ++++++++++-----------
 .../Lighter/AdditionalZkLighter.2.sol              |   5 +-
 .../Lighter/ZkLighter.1.sol                        |  11 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        | 822 ++++++++++----------
 4 files changed, 775 insertions(+), 896 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796919975 (main branch discovery), not current.

```diff
    contract DesertVerifier (robinhood:0x93c83bdA3A45241729Ce150C1e3677bA7389c0D0) [N/A] {
    +++ description: None
      description:
-        "Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch)."
      critical:
-        true
    }
```

Generated with discovered.json: 0x920f50e949ba1efde860b0ae75061c21f1bd91ab

# Diff at Mon, 14 Dec 2026 17:53:03 GMT:

- id: 7517d635
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796919975
- current timestamp: 1796919975

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796919975 (main branch discovery), not current.

```diff
    contract SafeL2 (robinhood:0x51aa1F735ee60FF7f3EBF81c9c20C373Bddd0435) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SafeL2 (robinhood:0x7F21cE90Bc7566ADB84130997070782c4628b15E) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract SafeL2 (robinhood:0x8Caf9FF9392F39E87cBC65A130c026caaCD321ef) [GnosisSafe] {
    +++ description: None
      values.$safeGuard:
+        "robinhood:0x0000000000000000000000000000000000000000"
    }
```

Generated with discovered.json: 0xb926f36bd0d4fb0ad2418d576f0df97b684d8dc6

# Diff at Thu, 10 Dec 2026 16:27:18 GMT:

- id: 36c49ce3
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7587c94f3de785ce237bdb563abe42cb4bb6a2da block: 1796379572
- current timestamp: 1796919975

## Description

Seven new Robinhood stock tokens registered: PEP, KO, MNST, SBUX, DPZ, CMG and DASH.

## Watched changes

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      values.registeredAssets.30:
+        {"assetIndex":32,"tokenAddress":"robinhood:0x9B9C7ef9F0831DD4Af6dE6C525A04A792d577cC4"}
      values.registeredAssets.31:
+        {"assetIndex":33,"tokenAddress":"robinhood:0xd938E7a9DFC827151815F0caA2Da82dca01De137"}
      values.registeredAssets.32:
+        {"assetIndex":34,"tokenAddress":"robinhood:0x22D8e3B004288DA6Da60195A17031eba47d537E7"}
      values.registeredAssets.33:
+        {"assetIndex":35,"tokenAddress":"robinhood:0x176CdE2a6ae48dC6aF7C3b6FFf52b3f15CDda6d2"}
      values.registeredAssets.34:
+        {"assetIndex":36,"tokenAddress":"robinhood:0x999129F011665F03516186BbF1a61476BC531323"}
      values.registeredAssets.35:
+        {"assetIndex":37,"tokenAddress":"robinhood:0x677406e6d47a78Dd9416Cad79D93f8551282e5f6"}
      values.registeredAssets.36:
+        {"assetIndex":38,"tokenAddress":"robinhood:0x9cEEd531991D5C04c69A2497056c4b3e984Bca4d"}
    }
```

Generated with discovered.json: 0x5d490fdad19e19c99919b7fb2b4904c8267ffbaa

# Diff at Fri, 04 Dec 2026 10:41:10 GMT:

- id: b8b10b70
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7bba754cb81c253be2fd2b4a4db2d9358a2a35f9 block: 1795519632
- current timestamp: 1796379572

## Description

New verifier deployed (no sources published yet). ZkLighter implementation upgraded to change the state root (because of the cicuit updates).

## Watched changes

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        8
+        9
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      sourceHashes.1:
-        "0xa487039dbc3c481c5afc59f1bb3d5a3fb364cd58cc965f573d2a4d7bae0e4e88"
+        "0xbe47b96795c2ada86e139cf559bfaaca4ccd44604520144767aac97b9d07797f"
      values.$implementation.0:
-        "robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA"
+        "robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70"
      values.$pastUpgrades.5:
+        ["2026-12-03T16:13:51.000Z","0xc0d5b00207e1c6d94d3972f9dcff2eaca5c51b63e52a52378911b4aec5774c08",["robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70"]]
      values.$upgradeCount:
-        5
+        6
      values.getTarget:
-        "robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA"
+        "robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70"
      implementationNames.robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA:
-        "ZkLighter"
      implementationNames.robinhood:0xABC46EA5F2F8528aB48785f445FF06d4EEd6ce70:
+        "ZkLighter"
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x020d69201a7fde88b16a01da83de6719640fb7ad4524c577b001f4f446f1dcb2"
+        "0x1d059fe557cbd3efc13150cb0fb82dde5038054e5dcef4b2aff9c30cd35d460c"
      values.$implementation:
-        "robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4"
+        "robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8"
      values.$pastUpgrades.7:
+        ["2026-12-03T16:13:51.000Z","0xc0d5b00207e1c6d94d3972f9dcff2eaca5c51b63e52a52378911b4aec5774c08",["robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8"]]
      values.$upgradeCount:
-        7
+        8
      values.getTarget:
-        "robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4"
+        "robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8"
      implementationNames.robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4:
-        "ZkLighterVerifier"
      implementationNames.robinhood:0xE0B8C532B3E7186d7c1305E396925449024114D8:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../{.flat@1795519632 => .flat}/Lighter/ZkLighter.1.sol           | 2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 2 files changed, 5 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x0e0edda6eea5a73b5dadc8c3d52a2cc3a3972687

# Diff at Tue, 24 Nov 2026 11:28:22 GMT:

- id: dece369c
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a0e8d2c645ce72f78de158365893b06c7072f0d5 block: 1795177545
- current timestamp: 1795519632

## Description

Added TTEQ as a new asset.

## Watched changes

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      values.registeredAssets.29:
+        {"assetIndex":31,"tokenAddress":"robinhood:0x80E10255A83B257F5A8674D363F547842aa53b8e"}
    }
```

Generated with discovered.json: 0x9466cda64e3653ef4ec4c5c4f9c9d41def6ea9d4

# Diff at Fri, 20 Nov 2026 12:27:00 GMT:

- id: a702cdef
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@70eb482e73c71d6052a8738548d44b628a0ca452 block: 1794829276
- current timestamp: 1795177545

## Description

Registered ANT stock on Robinhood lighter.

## Watched changes

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      values.registeredAssets.28:
+        {"assetIndex":30,"tokenAddress":"robinhood:0xbbB6c29bCc3a1028A2B54310DF73F4F7A3bcB373"}
    }
```

Generated with discovered.json: 0xfcc1221ed60722f85f7324dcc9d9262ab3ed4e28

# Diff at Mon, 16 Nov 2026 11:42:21 GMT:

- id: e9efe747
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@470153e37b9b4db6f9c1f929151e642b8c8f0012 block: 1791898285
- current timestamp: 1794829276

## Description

Rotated insurance fund operator and treasury.

## Watched changes

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      values.insuranceFundOperator:
-        "robinhood:0x6cCdD1f3f599C69fA74eeDc3dab28559fe99aB0A"
+        "robinhood:0x51aa1F735ee60FF7f3EBF81c9c20C373Bddd0435"
      values.treasury:
-        "robinhood:0xAc71eC137c892d02d531e48cEb1D060f9C9AC357"
+        "robinhood:0x7F21cE90Bc7566ADB84130997070782c4628b15E"
    }
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x51aa1F735ee60FF7f3EBF81c9c20C373Bddd0435) [GnosisSafe]
    +++ description: None
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x7F21cE90Bc7566ADB84130997070782c4628b15E) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../SafeL2.sol                                     | 1864 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   63 +
 .../SafeL2.sol                                     | 1864 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   63 +
 .../SafeL2.sol                                     |    0
 .../SafeProxy.p.sol                                |    0
 6 files changed, 3854 insertions(+)
```

Generated with discovered.json: 0xf808f925e888f67a4d4794ef745abe31baa5a261

# Diff at Mon, 26 Oct 2026 08:55:10 GMT:

- id: 09a49de8
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1492cd63d867e9138efeb5e6a04dedf3b7590b2e block: 1791898285
- current timestamp: 1791898285

## Description

Governance and ZkLighterVerifier use the UpgradeGatekeeper proxy type, and Lighter gets `$pastUpgrades`: all come from the UpgradeGatekeeper's `UpgradeComplete` events, the only record of zkLighter upgrades.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791898285 (main branch discovery), not current.

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      values.$pastUpgrades:
+        [["2026-06-26T12:42:27.000Z","0x56119cbe72da40648b646b402e71c66a174a4e0e62a10d3a90f9c3b0d8ecdad3",["robinhood:0x6C23703ba62a845893758ea35E5eD854639ef8BA"]],["2026-07-17T05:23:48.000Z","0x5181eb1330f92fc9eac8a8c732c081403c2343a503a36f9861a320c7a69c0280",["robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B"]],["2026-08-21T14:54:41.000Z","0x9c6057cc94adc86e19803d3a40f879531829b2d921cb65f6e232d18bb85d1b0d",["robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90"]],["2026-10-08T10:58:45.000Z","0xfb3043dfd28378f1bfabd4c0b60ff2f9a54a2a4f393f27e3b25ad518139601c2",["robinhood:0xEaDfD60eb47C472e4021F3917C7c3a9a48cf36e1"]],["2026-10-08T14:19:06.000Z","0x8ad402ee186907414bea85e0a3218e425e5ecf9d45c7c9bbfa86ff450d751de9",["robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA"]]]
      values.$upgradeCount:
+        5
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      proxyType:
-        "EIP1967 proxy"
+        "UpgradeGatekeeper proxy"
      values.$pastUpgrades.0:
+        ["2026-06-26T12:42:27.000Z","0x56119cbe72da40648b646b402e71c66a174a4e0e62a10d3a90f9c3b0d8ecdad3",["robinhood:0x807973D47e4DA8eF312060c01eF24Ee3E4aFc1E1"]]
      values.$pastUpgrades.1:
+        ["2026-06-28T19:17:37.000Z","0x091b043b446536db90f58cf5e81f5baabf6f61f2c39da72192c2dca4004e1738",["robinhood:0x335dE9265A1F54296252acbAc2D05dd6E8CeD9cE"]]
      values.$pastUpgrades.2:
+        ["2026-06-30T16:55:12.000Z","0x1125517c448cb5f720bf12cfc61489ab74bd7391253318cec5fb7e439b558678",["robinhood:0xecC8482041F2a4969C8Cf570969d4016B8db36cD"]]
      values.$pastUpgrades.3:
+        ["2026-07-12T19:12:00.000Z","0x31e788341529a053186923dfdeefa3495042a5536f8f770e6df969d06dcf79ea",["robinhood:0xA3c70B197AcE329D9e09C753DA7874B78F1D00f4"]]
      values.$pastUpgrades.4:
+        ["2026-08-21T14:54:41.000Z","0x9c6057cc94adc86e19803d3a40f879531829b2d921cb65f6e232d18bb85d1b0d",["robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa"]]
      values.$pastUpgrades.5:
+        ["2026-09-01T17:40:17.000Z","0xdb46f86078aeede8cf03c5e226424ea8a0e9251cc5a291ad12dbbf9b13e6f793",["robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2"]]
      values.$pastUpgrades.6:
+        ["2026-10-08T14:19:06.000Z","0x8ad402ee186907414bea85e0a3218e425e5ecf9d45c7c9bbfa86ff450d751de9",["robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4"]]
      values.$upgradeCount:
-        0
+        7
    }
```

```diff
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      proxyType:
-        "EIP1967 proxy"
+        "UpgradeGatekeeper proxy"
      values.$pastUpgrades.0:
+        ["2026-06-26T12:42:27.000Z","0x56119cbe72da40648b646b402e71c66a174a4e0e62a10d3a90f9c3b0d8ecdad3",["robinhood:0x3468Dcab5a2D81Af207B3e301DFA889321989a61"]]
      values.$upgradeCount:
-        0
+        1
    }
```

Generated with discovered.json: 0xc9eb22a4cae1c70c82f72f3b296ba62827ab1cae

# Diff at Fri, 16 Oct 2026 05:36:51 GMT:

- id: b2223e17
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791898285
- current timestamp: 1791898285

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791898285 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      fieldMeta.securityCouncilAddress:
+        {"severity":"MEDIUM"}
      fieldMeta.getMaster:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      fieldMeta:
+        {"networkGovernor":{"severity":"MEDIUM"}}
    }
```

Generated with discovered.json: 0x6a020c4556af82c75085a078e0c0bdd53af500d3

# Diff at Tue, 13 Oct 2026 13:47:36 GMT:

- id: b94370c0
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f86fa8ee6214e9cba302685affb910adddc04f2d block: 1790671691
- current timestamp: 1791898285

## Description

Lighter upgrade with a new ZkLighterVerifier and a new DesertVerifier (no sources published yet). Main contract changes:
- L1 `createOrder` now takes a public market index instead of a perps market index.
- `changePubKey` accepts `NIL_ACCOUNT_INDEX` to target the caller's own master account.
- Minor validation changes.

## Watched changes

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        6
+        8
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
      sourceHashes.1:
-        "0x3a35ceb50e1870902c0afbda8de806932d6a7168c2e27af00ca755fc5db60b93"
+        "0xa487039dbc3c481c5afc59f1bb3d5a3fb364cd58cc965f573d2a4d7bae0e4e88"
      values.$implementation.0:
-        "robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90"
+        "robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA"
      values.$implementation.1:
-        "robinhood:0xDa2B59fFB41485a6f21E14e479AE7B7AB29a997c"
+        "robinhood:0x8E1aF081a30C5d632999b8ECA8438B911a4670EB"
      values.getTarget:
-        "robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90"
+        "robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA"
      values.additionalZkLighter:
+        "robinhood:0x8E1aF081a30C5d632999b8ECA8438B911a4670EB"
      values.assetConfigNative:
+        {"tokenAddress":"robinhood:0x0000000000000000000000000000000000000000","withdrawalsEnabled":1,"extensionMultiplier":100,"tickSize":10000000000,"depositCapTicks":"1152921504606846975","minDepositTicks":100000}
      values.assetConfigQuote:
+        {"tokenAddress":"robinhood:0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168","withdrawalsEnabled":1,"extensionMultiplier":1000000,"tickSize":1,"depositCapTicks":"1152921504606846975","minDepositTicks":1000000}
+++ severity: HIGH
      values.desertVerifier:
+        "robinhood:0x93c83bdA3A45241729Ce150C1e3677bA7389c0D0"
      values.governance:
+        "robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7"
      values.MAX_PUBLIC_MARKET_INDEX:
+        281474976710655
      values.NIL_PUBLIC_MARKET_INDEX:
+        255
      values.registeredAssets:
+        [{"assetIndex":1,"tokenAddress":"robinhood:0x0000000000000000000000000000000000000000"},{"assetIndex":3,"tokenAddress":"robinhood:0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168"},{"assetIndex":4,"tokenAddress":"robinhood:0xaF3D76f1834A1d425780943C99Ea8A608f8a93f9"},{"assetIndex":5,"tokenAddress":"robinhood:0x12f190a9F9d7D37a250758b26824B97CE941bF54"},{"assetIndex":6,"tokenAddress":"robinhood:0x2e0847E8910a9732eB3fb1bb4b70a580ADAD4FE3"},{"assetIndex":7,"tokenAddress":"robinhood:0xc0D6457C16Cc70d6790Dd43521C899C87ce02f35"},{"assetIndex":8,"tokenAddress":"robinhood:0xe93237C50D904957Cf27E7B1133b510C669c2e74"},{"assetIndex":9,"tokenAddress":"robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC"},{"assetIndex":10,"tokenAddress":"robinhood:0x322F0929c4625eD5bAd873c95208D54E1c003b2d"},{"assetIndex":11,"tokenAddress":"robinhood:0xb0992820E760d836549ba69BC7598b4af75dEE03"},{"assetIndex":12,"tokenAddress":"robinhood:0x4a0E65A3EcceC6dBe60AE065F2e7bb85Fae35eEa"},{"assetIndex":13,"tokenAddress":"robinhood:0xad25Ac6C84D497db898fa1E8387bf6Af3532a1c4"},{"assetIndex":14,"tokenAddress":"robinhood:0x822CC93fFD030293E9842c30BBD678F530701867"},{"assetIndex":15,"tokenAddress":"robinhood:0xd917B029C761D264c6A312BBbcDA868658eF86a6"},{"assetIndex":16,"tokenAddress":"robinhood:0xa30FA36Db767ad9eD3f7a60fC79526fB4d56D344"},{"assetIndex":17,"tokenAddress":"robinhood:0x6330D8C3178a418788dF01a47479c0ce7CCF450b"},{"assetIndex":18,"tokenAddress":"robinhood:0xdF0992E440dD0be65BD8439b609d6D4366bf1CB5"},{"assetIndex":19,"tokenAddress":"robinhood:0xD5f3879160bc7c32ebb4dC785F8a4F505888de68"},{"assetIndex":20,"tokenAddress":"robinhood:0x117cc2133c37B721F49dE2A7a74833232B3B4C0C"},{"assetIndex":21,"tokenAddress":"robinhood:0x92FD66527192E3e61d4DDd13322Aa222DE86F9B5"},{"assetIndex":22,"tokenAddress":"robinhood:0x411eFb0E7f985935DAec3D4C3ebaEa0d0AD7D89f"},{"assetIndex":23,"tokenAddress":"robinhood:0x86923f96303D656E4aa86D9d42D1e57ad2023fdC"},{"assetIndex":24,"tokenAddress":"robinhood:0xc72b96e0E48ecd4DC75E1e45396e26300BC39681"},{"assetIndex":25,"tokenAddress":"robinhood:0xfF080c8ce2E5feadaCa0Da81314Ae59D232d4afD"},{"assetIndex":26,"tokenAddress":"robinhood:0xB90A19fF0Af67f7779afF50A882A9CfF42446400"},{"assetIndex":27,"tokenAddress":"robinhood:0x5f10A1C971B69e47e059e1dC91901B59b3fB49C3"},{"assetIndex":28,"tokenAddress":"robinhood:0x894E1EC2D74FFE5AEF8Dc8A9e84686acCB964F2A"},{"assetIndex":29,"tokenAddress":"robinhood:0x39dBED3a2bd333467115dE45665cC57F813C4571"}]
+++ severity: HIGH
      values.verifier:
+        "robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31"
      implementationNames.robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90:
-        "ZkLighter"
      implementationNames.robinhood:0xDa2B59fFB41485a6f21E14e479AE7B7AB29a997c:
-        "AdditionalZkLighter"
      implementationNames.robinhood:0x998ecf039Eb110b72F5F6C1Ea31C2fA41a458FAA:
+        "ZkLighter"
      implementationNames.robinhood:0x8E1aF081a30C5d632999b8ECA8438B911a4670EB:
+        "AdditionalZkLighter"
      template:
+        "lighter/ZkLighterWithSpotQuoteAsset"
      description:
+        "The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter."
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xa54f86e01624213bae74fb0e5155537807b948cb043a804c3b2acb905aa631d1"
+        "0x020d69201a7fde88b16a01da83de6719640fb7ad4524c577b001f4f446f1dcb2"
      values.$implementation:
-        "robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2"
+        "robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4"
      values.getTarget:
-        "robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2"
+        "robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4"
      implementationNames.robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2:
-        "ZkLighterVerifier"
      implementationNames.robinhood:0x7817a34136c56A6097C7042B3cAAe24b9eEd9fb4:
+        "ZkLighterVerifier"
      template:
+        "lighter/ZkLighterVerifier"
      description:
+        "The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation."
      critical:
+        true
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (robinhood:0x93c83bdA3A45241729Ce150C1e3677bA7389c0D0) [N/A]
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
```

## Source code changes

```diff
.../lighter-robinhood/.flat/DesertVerifier.sol     | 1297 ++++++++++++++++++++
 .../Lighter/AdditionalZkLighter.2.sol              |   93 +-
 .../Lighter/ZkLighter.1.sol                        |  112 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |   46 +-
 4 files changed, 1450 insertions(+), 98 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671691 (main branch discovery), not current.

```diff
-   Status: DELETED
    contract DesertVerifier (robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10) [N/A]
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      values.additionalZkLighter:
-        "robinhood:0xDa2B59fFB41485a6f21E14e479AE7B7AB29a997c"
+++ severity: HIGH
      values.desertVerifier:
-        "robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10"
      values.governance:
-        "robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7"
+++ severity: HIGH
      values.verifier:
-        "robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31"
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [N/A] {
    +++ description: None
      critical:
-        true
    }
```

Generated with discovered.json: 0x74db8f3862124920db08fd872fb9b86f97e3fd3b

# Diff at Sun, 04 Oct 2026 05:55:33 GMT:

- id: 5b20bc62
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1790671691
- current timestamp: 1790671691

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790671691 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      fieldMeta.approvedUpgradeNoticePeriod.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.approvedUpgradeNoticePeriodFmt.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xf4585785e3f4d0e7c2eac835f418955049c0536c

# Diff at Mon, 28 Sep 2026 13:34:29 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fbb62178514657dac087ecb2d9e8937daa7f4e31 block: 1789726631
- current timestamp: 1790600981

## Description

Verified lighter implementation on robinhood.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789726631 (main branch discovery), not current.

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      unverified:
-        true
      implementationNames.robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90:
-        ""
+        "ZkLighter"
      sourceHashes:
+        ["0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6","0x3a35ceb50e1870902c0afbda8de806932d6a7168c2e27af00ca755fc5db60b93"]
    }
```

Generated with discovered.json: 0xfd19b81dd4f580286c920192740dc9e87a5df190

# Diff at Wed, 23 Sep 2026 05:47:40 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789726631
- current timestamp: 1789726631

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789726631 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      fieldMeta.getMaster:
-        {"severity":"HIGH"}
      fieldMeta.approvedUpgradeNoticePeriod:
+        {"severity":"HIGH","description":"Raw upgrade delay in seconds. It can be skipped by the security council."}
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      sourceHashes:
-        ["0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6","0x3a35ceb50e1870902c0afbda8de806932d6a7168c2e27af00ca755fc5db60b93"]
      implementationNames.robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90:
-        "ZkLighter"
+        ""
      unverified:
+        true
    }
```

```diff
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      fieldMeta:
-        {"networkGovernor":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x5cf82fd1eec968f7b7a7f1e16b9a95f8f2c7c7dc

# Diff at Sat, 19 Sep 2026 21:02:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6eca6e945b1a287f385087f86e711c3126587332 block: 1789726631
- current timestamp: 1789726631

## Description

critical contracts and severities for the ossification perimeter (reapplied after merging main)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789726631 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      description:
-        "Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb."
+        "Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished."
      fieldMeta.approvedUpgradeNoticePeriodFmt.description:
-        "upgrade delay, can be skipped by the 'securityCouncil' role."
+        "upgrade delay, can be skipped by the 'securityCouncil' role (and routinely is: it is zeroed shortly before each upgrade completes, then restored)."
      fieldMeta.approvedUpgradeNoticePeriodFmt.severity:
+        "HIGH"
      critical:
+        true
    }
```

```diff
    contract DesertVerifier (robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10) [N/A] {
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
      description:
+        "Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch)."
      critical:
+        true
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      critical:
+        true
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [N/A] {
    +++ description: None
      critical:
+        true
    }
```

```diff
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      critical:
+        true
    }
```

Generated with discovered.json: 0xa92a24c47f9fc448cb23677dd789d3e12d52e3e7

# Diff at Fri, 18 Sep 2026 10:40:29 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@d903624f4bbcd7c3db85ae1858dfd3303fa28c5c block: 1787570584
- current timestamp: 1789726631

## Description

Upgraded lighter verifier on robinhood. The new version is not yet reproduced from the sources. The .sol sources were missing from the blockscout and sourcify, I reconstructed and submitted them.

## Watched changes

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb.
      values.versionId:
-        5
+        6
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [N/A] {
    +++ description: None
      template:
-        "lighter/ZkLighterVerifier"
      sourceHashes.1:
-        "0xe9918698c11cc35630c3cd99d564142087c3968ded02116451208d19007b069a"
+        "0xa54f86e01624213bae74fb0e5155537807b948cb043a804c3b2acb905aa631d1"
      description:
-        "The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation."
      values.$implementation:
-        "robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa"
+        "robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2"
      values.getTarget:
-        "robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa"
+        "robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2"
      implementationNames.robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa:
-        "ZkLighterVerifier"
      implementationNames.robinhood:0xCBF92533F5816c6Ee0e4250F4E138b3f49962EF2:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                    | 10 +++++-----
 1 file changed, 5 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x47e75ff0c9912a7d053b3b4d514b89f6d0bd8c35

# Diff at Mon, 24 Aug 2026 11:55:55 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2a46bd4322e5006deef913ce76a8462980544454 block: 1787136754
- current timestamp: 1787570584

## Description

New verifier deployed (no sources published yet).
Also, upgraded Lighter contract to add `PricedOnly` asset margin mode (the same diff as this Lighter upgrade: https://disco.l2beat.com/diff/eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483/eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e).

## Watched changes

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb.
      values.versionId:
-        4
+        5
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      sourceHashes.1:
-        "0x7ce2f744c6d607ee57b68b69025659533ae352619bab2cea5c26e5cc9175d95d"
+        "0x3a35ceb50e1870902c0afbda8de806932d6a7168c2e27af00ca755fc5db60b93"
      values.$implementation.0:
-        "robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B"
+        "robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90"
      values.$implementation.1:
-        "robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5"
+        "robinhood:0xDa2B59fFB41485a6f21E14e479AE7B7AB29a997c"
      values.additionalZkLighter:
-        "robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5"
+        "robinhood:0xDa2B59fFB41485a6f21E14e479AE7B7AB29a997c"
      values.getTarget:
-        "robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B"
+        "robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90"
      implementationNames.robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B:
-        "ZkLighter"
      implementationNames.robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5:
-        "AdditionalZkLighter"
      implementationNames.robinhood:0x82DE5B1161C93afDFE21bA0D5343f01Cd7401d90:
+        "ZkLighter"
      implementationNames.robinhood:0xDa2B59fFB41485a6f21E14e479AE7B7AB29a997c:
+        "AdditionalZkLighter"
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x59e0ec2f0ddd3e5e201753df9c0d5acf7b63eaeffcef7037e926b825152d4278"
+        "0xe9918698c11cc35630c3cd99d564142087c3968ded02116451208d19007b069a"
      values.$implementation:
-        "robinhood:0xA3c70B197AcE329D9e09C753DA7874B78F1D00f4"
+        "robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa"
      values.getTarget:
-        "robinhood:0xA3c70B197AcE329D9e09C753DA7874B78F1D00f4"
+        "robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa"
      implementationNames.robinhood:0xA3c70B197AcE329D9e09C753DA7874B78F1D00f4:
-        "ZkLighterVerifier"
      implementationNames.robinhood:0x61CA82e45F5a57d00E66b522Be72D8bA41e634Aa:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/AdditionalZkLighter.2.sol                          | 10 ++++++----
 .../{.flat@1787136754 => .flat}/Lighter/ZkLighter.1.sol        | 10 ++++++----
 .../ZkLighterVerifier/ZkLighterVerifier.sol                    | 10 +++++-----
 3 files changed, 17 insertions(+), 13 deletions(-)
```

Generated with discovered.json: 0xffaeb84469796685d025db3187e5324c70bd9a86

# Diff at Wed, 19 Aug 2026 12:10:28 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a370e767776b076bdee7fe699dbe0b6597849e65 block: 1786615810
- current timestamp: 1787136754

## Description

Verified all contracts and removed spam.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1786615810 (main branch discovery), not current.

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      unverified:
-        true
      implementationNames.robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5:
-        ""
+        "AdditionalZkLighter"
      sourceHashes:
+        ["0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6","0x7ce2f744c6d607ee57b68b69025659533ae352619bab2cea5c26e5cc9175d95d"]
    }
```

Generated with discovered.json: 0x762eefd9aa9099dd9504c8370f54e277a4717442

# Diff at Thu, 13 Aug 2026 10:41:42 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6d00177786a5d027e88302fc923a55fb5e236536 block: 1785767480
- current timestamp: 1786615810

## Description

Network governor and upgrade master changed from an EOA to a 3/5 ms (old EOA is one of the members).

Also, many lighter contract fields got discovered, probably due to one of the contracts becoming verified.

## Watched changes

```diff
    EOA Lighter Governor (robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7","description":"manage validators, update the address that manages the insurance fund, update the treasury address that collects fees from markets, add and update markets and assets.","role":".networkGovernor"},{"permission":"upgrade","from":"robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d","role":"admin","via":[{"address":"robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716","delay":1814400}]},{"permission":"upgrade","from":"robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31","role":"admin","via":[{"address":"robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716","delay":1814400}]},{"permission":"upgrade","from":"robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7","role":"admin","via":[{"address":"robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716","delay":1814400}]}]
      directlyReceivedPermissions:
-        [{"permission":"act","from":"robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716","delay":1814400,"role":".getMaster"}]
      eoaWithUpgradePermissions:
-        true
    }
```

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb.
+++ severity: HIGH
      values.getMaster:
-        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
+        "robinhood:0x8Caf9FF9392F39E87cBC65A130c026caaCD321ef"
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      values.lastVerifiedStateRoot:
-        "0x7bb3507766d0a6cf31a2fcc1e3185206f797ce0fac1126dc276e1be5de9a8135"
+        "0x0baaad506ee8ac901c9464f0aa869df325e25c5720ebaf12fe0088652a908c88"
      values.lastVerifiedValidiumRoot:
-        "0x479fc285e15020f8af391a5de57116592c83633d7a7384a93df0261bee1042d7"
+        "0x941b1cc85a411f5ce91565555a0778cdd701e5299f2abda7e1dc31353f8dbfc9"
      values.stateRoot:
-        "0x7bb3507766d0a6cf31a2fcc1e3185206f797ce0fac1126dc276e1be5de9a8135"
+        "0x0baaad506ee8ac901c9464f0aa869df325e25c5720ebaf12fe0088652a908c88"
      values.validiumRoot:
-        "0x479fc285e15020f8af391a5de57116592c83633d7a7384a93df0261bee1042d7"
+        "0x941b1cc85a411f5ce91565555a0778cdd701e5299f2abda7e1dc31353f8dbfc9"
    }
```

```diff
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
+++ severity: HIGH
      values.networkGovernor:
-        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
+        "robinhood:0x8Caf9FF9392F39E87cBC65A130c026caaCD321ef"
    }
```

```diff
+   Status: CREATED
    contract SafeL2 (robinhood:0x8Caf9FF9392F39E87cBC65A130c026caaCD321ef) [GnosisSafe]
    +++ description: None
```

## Source code changes

```diff
.../lighter-robinhood/.flat/SafeL2/SafeL2.sol      | 1286 ++++++++++++++++++++
 .../lighter-robinhood/.flat/SafeL2/SafeProxy.p.sol |   42 +
 2 files changed, 1328 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785767480 (main branch discovery), not current.

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
+++ severity: HIGH
      values.desertMode:
+        false
      values.insuranceFundOperator:
+        "robinhood:0x6cCdD1f3f599C69fA74eeDc3dab28559fe99aB0A"
      values.lastVerifiedStateRoot:
+        "0x7bb3507766d0a6cf31a2fcc1e3185206f797ce0fac1126dc276e1be5de9a8135"
      values.lastVerifiedValidiumRoot:
+        "0x479fc285e15020f8af391a5de57116592c83633d7a7384a93df0261bee1042d7"
      values.MAX_ACCOUNT_INDEX:
+        281474976710654
      values.MAX_API_KEY_INDEX:
+        254
      values.MAX_ASSET_INDEX:
+        62
      values.MAX_BATCH_DEPOSIT_LENGTH:
+        1000
      values.MAX_DEPOSIT_CAP_TICKS:
+        "1152921504606846975"
      values.MAX_MASTER_ACCOUNT_INDEX:
+        140737488355327
      values.MAX_ORDER_BASE_AMOUNT:
+        281474976710655
      values.MAX_ORDER_PRICE:
+        4294967295
      values.MAX_ORDER_QUOTE_AMOUNT:
+        281474976710655
      values.MAX_PERPS_MARKET_INDEX:
+        254
      values.MAX_POOL_SHARES_TO_MINT_OR_BURN:
+        "1152921504606846975"
      values.MAX_SPOT_MARKET_INDEX:
+        4094
      values.MAX_STAKING_SHARES_TO_MINT_OR_BURN:
+        "1152921504606846975"
      values.MAX_TICK_SIZE:
+        "340282366920938463463374607431768211455"
      values.MIN_ASSET_INDEX:
+        1
      values.MIN_ORDER_PRICE:
+        1
      values.MIN_POOL_SHARES_TO_MINT_OR_BURN:
+        1
      values.MIN_SPOT_MARKET_INDEX:
+        2048
      values.MIN_STAKING_SHARES_TO_MINT_OR_BURN:
+        1
      values.NATIVE_ASSET_INDEX:
+        1
      values.NIL_ACCOUNT_INDEX:
+        281474976710655
      values.QUOTE_ASSET_INDEX:
+        3
      values.stateRoot:
+        "0x7bb3507766d0a6cf31a2fcc1e3185206f797ce0fac1126dc276e1be5de9a8135"
      values.treasury:
+        "robinhood:0xAc71eC137c892d02d531e48cEb1D060f9C9AC357"
      values.validiumRoot:
+        "0x479fc285e15020f8af391a5de57116592c83633d7a7384a93df0261bee1042d7"
      fieldMeta.desertMode:
+        {"severity":"HIGH"}
      implementationNames.robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B:
-        ""
+        "ZkLighter"
    }
```

Generated with discovered.json: 0x35f0856968b5f4f51e2907a834580fee7fb666c4

# Diff at Mon, 03 Aug 2026 14:32:34 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@44e2212a46e585fd2ddb21d6755695cf74e1f876 block: 1785249432
- current timestamp: 1785767480

## Description

Verified the source code of desert verifier. It is equivalent to the one in Lighter deployment on Ethereum.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1785249432 (main branch discovery), not current.

```diff
    contract DesertVerifier (robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10) [N/A] {
    +++ description: None
      unverified:
-        true
      implementationNames.robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10:
-        ""
+        "DesertVerifier"
      sourceHashes:
+        ["0xcedbddf6ef097d451ba200328780c0cc492b65383f8dc44e760ec70eee4f8850"]
    }
```

```diff
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      deployerAddress:
+        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
      sinceTimestamp:
+        1782477747
      sinceBlock:
+        229410
    }
```

Generated with discovered.json: 0xf704c3228f6a40b431bfe9843954067403a4382d

# Diff at Tue, 28 Jul 2026 14:38:19 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@fb0b50e4a7f7900d17e186f908b2b3ca3e977527 block: 1784882184
- current timestamp: 1785249432

## Description

Deployer address, timestamp and block resolved for UpgradeGatekeeper, DesertVerifier and Lighter.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784882184 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb.
      deployerAddress:
+        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
      sinceTimestamp:
+        1782477747
      sinceBlock:
+        229410
    }
```

```diff
    contract DesertVerifier (robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10) [N/A] {
    +++ description: None
      deployerAddress:
+        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
      sinceTimestamp:
+        1784265403
      sinceBlock:
+        11861471
    }
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      deployerAddress:
+        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
      sinceTimestamp:
+        1782477747
      sinceBlock:
+        229410
    }
```

```diff
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      deployerAddress:
+        "robinhood:0x42cDb51c23D03c69c05Fa691c3B5517Ace876213"
      sinceTimestamp:
+        1782477747
      sinceBlock:
+        229410
    }
```

Generated with discovered.json: 0xa63ba73bc31c2571c9d38b3c1ebca4200477a281

# Diff at Mon, 20 Jul 2026 11:15:48 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@b461afee5f10587a00295a471b2542eba2686ebb block: 1783954937
- current timestamp: 1784545986

## Description

Lighter Robinhood upgraded ZkLighter and AdditionalZkLighter contracts and
replaced the desert-mode verifier. The new implementations are not verified on
Blockscout, so their source cannot be fetched.

## Watched changes

```diff
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb.
      values.versionId:
-        3
+        4
    }
```

```diff
-   Status: DELETED
    contract DesertVerifierAlwaysTrueOld (robinhood:0x443Cc0c7f773D0955E3Bd8DA393b708152cFA5Bc) [lighter/DesertVerifierAlwaysTrue]
    +++ description: The verifier used for desert-mode withdrawals. It does not validate proofs or public inputs.
```

```diff
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [N/A] {
    +++ description: None
      template:
-        "lighter/ZkLighterWithSpotQuoteAsset"
      sourceHashes:
-        ["0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6","0x86f638acded19238eadee62f3969d0beb270e3406a22bb47e816b5a3b0acdd42"]
      description:
-        "The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter."
      values.$implementation.0:
-        "robinhood:0x6C23703ba62a845893758ea35E5eD854639ef8BA"
+        "robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B"
      values.$implementation.1:
-        "robinhood:0x57af7CA7F40Ee33ac974c4eE864932241671c7D4"
+        "robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5"
      values.additionalZkLighter:
-        "robinhood:0x57af7CA7F40Ee33ac974c4eE864932241671c7D4"
+        "robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5"
      values.assetConfigNative:
-        {"tokenAddress":"robinhood:0x0000000000000000000000000000000000000000","withdrawalsEnabled":1,"extensionMultiplier":100,"tickSize":10000000000,"depositCapTicks":"1152921504606846975","minDepositTicks":100000}
      values.assetConfigQuote:
-        {"tokenAddress":"robinhood:0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168","withdrawalsEnabled":1,"extensionMultiplier":1000000,"tickSize":1,"depositCapTicks":"1152921504606846975","minDepositTicks":1000000}
      values.committedBatchesCount:
-        17940
      values.committedPriorityRequestCount:
-        1213
      values.createdMarkets:
-        ["ETH","BTC","HYPE","SOL","ZEC","LIT","XRP","NEAR","VVV","SUI","AAPL","AMZN","GOOGL","META","MSFT","NVDA","TSLA","ORCL","SPCX","BABA","BE","USAR","USO","COIN","CRCL","QQQ","SPY","SGOV","SLV","AMD","INTC","MU","SNDK","CRWV","PLTR","AAPL/USDG","AMZN/USDG","GOOGL/USDG","META/USDG","MSFT/USDG","NVDA/USDG","TSLA/USDG","ORCL/USDG","SPCX/USDG","BABA/USDG","BE/USDG","USAR/USDG","USO/USDG","COIN/USDG","CRCL/USDG","QQQ/USDG","SPY/USDG","SGOV/USDG","SLV/USDG","AMD/USDG","INTC/USDG","MU/USDG","SNDK/USDG","CRWV/USDG","PLTR/USDG","ETH/USDG","SOXL","CASHCAT"]
      values.desertMode:
-        false
+++ severity: HIGH
      values.desertVerifier:
-        "robinhood:0x443Cc0c7f773D0955E3Bd8DA393b708152cFA5Bc"
+        "robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10"
      values.executedBatchesCount:
-        17874
      values.executedOnChainBatchesCount:
-        323
      values.executedPriorityRequestCount:
-        1210
      values.getTarget:
-        "robinhood:0x6C23703ba62a845893758ea35E5eD854639ef8BA"
+        "robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B"
      values.insuranceFundOperator:
-        "robinhood:0x6cCdD1f3f599C69fA74eeDc3dab28559fe99aB0A"
      values.lastAccountIndex:
-        534
      values.lastVerifiedEndBlockNumber:
-        2882902
      values.lastVerifiedStateRoot:
-        "0xd34c146306c2222cccb52d484adb883b4ae4c823ec6d8830406124275070af05"
      values.lastVerifiedValidiumRoot:
-        "0x30f7666dda3b578e15770e3dd89523474811e9c75b2d861a7194e96ca6cb1108"
      values.MAX_ACCOUNT_INDEX:
-        281474976710654
      values.MAX_API_KEY_INDEX:
-        254
      values.MAX_ASSET_INDEX:
-        62
      values.MAX_BATCH_DEPOSIT_LENGTH:
-        1000
      values.MAX_DEPOSIT_CAP_TICKS:
-        "1152921504606846975"
      values.MAX_MASTER_ACCOUNT_INDEX:
-        140737488355327
      values.MAX_ORDER_BASE_AMOUNT:
-        281474976710655
      values.MAX_ORDER_PRICE:
-        4294967295
      values.MAX_ORDER_QUOTE_AMOUNT:
-        281474976710655
      values.MAX_PERPS_MARKET_INDEX:
-        254
      values.MAX_POOL_SHARES_TO_MINT_OR_BURN:
-        "1152921504606846975"
      values.MAX_SPOT_MARKET_INDEX:
-        4094
      values.MAX_STAKING_SHARES_TO_MINT_OR_BURN:
-        "1152921504606846975"
      values.MAX_TICK_SIZE:
-        "340282366920938463463374607431768211455"
      values.MIN_ASSET_INDEX:
-        1
      values.MIN_ORDER_PRICE:
-        1
      values.MIN_POOL_SHARES_TO_MINT_OR_BURN:
-        1
      values.MIN_SPOT_MARKET_INDEX:
-        2048
      values.MIN_STAKING_SHARES_TO_MINT_OR_BURN:
-        1
      values.NATIVE_ASSET_INDEX:
-        1
      values.NIL_ACCOUNT_INDEX:
-        281474976710655
      values.openPriorityRequestCount:
-        3
      values.pendingOnChainBatchesCount:
-        0
      values.QUOTE_ASSET_INDEX:
-        3
      values.registeredAssets:
-        [{"assetIndex":1,"tokenAddress":"robinhood:0x0000000000000000000000000000000000000000"},{"assetIndex":3,"tokenAddress":"robinhood:0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168"},{"assetIndex":4,"tokenAddress":"robinhood:0xaF3D76f1834A1d425780943C99Ea8A608f8a93f9"},{"assetIndex":5,"tokenAddress":"robinhood:0x12f190a9F9d7D37a250758b26824B97CE941bF54"},{"assetIndex":6,"tokenAddress":"robinhood:0x2e0847E8910a9732eB3fb1bb4b70a580ADAD4FE3"},{"assetIndex":7,"tokenAddress":"robinhood:0xc0D6457C16Cc70d6790Dd43521C899C87ce02f35"},{"assetIndex":8,"tokenAddress":"robinhood:0xe93237C50D904957Cf27E7B1133b510C669c2e74"},{"assetIndex":9,"tokenAddress":"robinhood:0xd0601CE157Db5bdC3162BbaC2a2C8aF5320D9EEC"},{"assetIndex":10,"tokenAddress":"robinhood:0x322F0929c4625eD5bAd873c95208D54E1c003b2d"},{"assetIndex":11,"tokenAddress":"robinhood:0xb0992820E760d836549ba69BC7598b4af75dEE03"},{"assetIndex":12,"tokenAddress":"robinhood:0x4a0E65A3EcceC6dBe60AE065F2e7bb85Fae35eEa"},{"assetIndex":13,"tokenAddress":"robinhood:0xad25Ac6C84D497db898fa1E8387bf6Af3532a1c4"},{"assetIndex":14,"tokenAddress":"robinhood:0x822CC93fFD030293E9842c30BBD678F530701867"},{"assetIndex":15,"tokenAddress":"robinhood:0xd917B029C761D264c6A312BBbcDA868658eF86a6"},{"assetIndex":16,"tokenAddress":"robinhood:0xa30FA36Db767ad9eD3f7a60fC79526fB4d56D344"},{"assetIndex":17,"tokenAddress":"robinhood:0x6330D8C3178a418788dF01a47479c0ce7CCF450b"},{"assetIndex":18,"tokenAddress":"robinhood:0xdF0992E440dD0be65BD8439b609d6D4366bf1CB5"},{"assetIndex":19,"tokenAddress":"robinhood:0xD5f3879160bc7c32ebb4dC785F8a4F505888de68"},{"assetIndex":20,"tokenAddress":"robinhood:0x117cc2133c37B721F49dE2A7a74833232B3B4C0C"},{"assetIndex":21,"tokenAddress":"robinhood:0x92FD66527192E3e61d4DDd13322Aa222DE86F9B5"},{"assetIndex":22,"tokenAddress":"robinhood:0x411eFb0E7f985935DAec3D4C3ebaEa0d0AD7D89f"},{"assetIndex":23,"tokenAddress":"robinhood:0x86923f96303D656E4aa86D9d42D1e57ad2023fdC"},{"assetIndex":24,"tokenAddress":"robinhood:0xc72b96e0E48ecd4DC75E1e45396e26300BC39681"},{"assetIndex":25,"tokenAddress":"robinhood:0xfF080c8ce2E5feadaCa0Da81314Ae59D232d4afD"},{"assetIndex":26,"tokenAddress":"robinhood:0xB90A19fF0Af67f7779afF50A882A9CfF42446400"},{"assetIndex":27,"tokenAddress":"robinhood:0x5f10A1C971B69e47e059e1dC91901B59b3fB49C3"},{"assetIndex":28,"tokenAddress":"robinhood:0x894E1EC2D74FFE5AEF8Dc8A9e84686acCB964F2A"}]
      values.stateRoot:
-        "0xd34c146306c2222cccb52d484adb883b4ae4c823ec6d8830406124275070af05"
      values.stateRootUpgradeVerifier:
-        "robinhood:0x0000000000000000000000000000000000000000"
      values.treasury:
-        "robinhood:0xAc71eC137c892d02d531e48cEb1D060f9C9AC357"
      values.validiumRoot:
-        "0x30f7666dda3b578e15770e3dd89523474811e9c75b2d861a7194e96ca6cb1108"
      values.verifiedBatchesCount:
-        17874
      values.verifiedPriorityRequestCount:
-        1210
      fieldMeta.desertMode:
-        {"severity":"HIGH"}
      implementationNames.robinhood:0x6C23703ba62a845893758ea35E5eD854639ef8BA:
-        "ZkLighter"
      implementationNames.robinhood:0x57af7CA7F40Ee33ac974c4eE864932241671c7D4:
-        "AdditionalZkLighter"
      implementationNames.robinhood:0xE470e41Cacc197EA07f879577765A8c81234ED7B:
+        ""
      implementationNames.robinhood:0x1be72833f96e47366610CCFb9Bec081FE69EECf5:
+        ""
      unverified:
+        true
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (robinhood:0x56aeED6920DBB9E198C2C0072147A45684A06E10) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../DesertVerifierAlwaysTrueOld.sol => /dev/null   |   22 -
 .../Lighter/AdditionalZkLighter.2.sol => /dev/null | 3838 ---------------
 .../Lighter/ZkLighter.1.sol => /dev/null           | 5015 --------------------
 3 files changed, 8875 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1783954937 (main branch discovery), not current.

```diff
    contract DesertVerifierAlwaysTrueOld (robinhood:0x443Cc0c7f773D0955E3Bd8DA393b708152cFA5Bc) [lighter/DesertVerifierAlwaysTrue] {
    +++ description: The verifier used for desert-mode withdrawals. It does not validate proofs or public inputs.
      name:
-        "DesertVerifier"
+        "DesertVerifierAlwaysTrueOld"
    }
```

Generated with discovered.json: 0x47b2c0cd4fa39920b052f421440f6d68ed564c81

# Diff at Mon, 13 Jul 2026 15:03:25 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- current timestamp: 1783954937

## Description

Initial discovery of the USDG-quoted Lighter instance on Robinhood Chain.

## Initial discovery

```diff
+   Status: CREATED
    contract UpgradeGatekeeper (robinhood:0x43CfF77CD060A155dCe5deb12B93b875f69F2716) [lighter/UpgradeGatekeeper]
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by robinhood:0x4972E0CaCb2AC45644BA054838e96fF4f6f7eFDb.
```

```diff
+   Status: CREATED
    contract DesertVerifier (robinhood:0x443Cc0c7f773D0955E3Bd8DA393b708152cFA5Bc) [lighter/DesertVerifierAlwaysTrue]
    +++ description: The verifier used for desert-mode withdrawals. It does not validate proofs or public inputs.
```

```diff
+   Status: CREATED
    contract Lighter (robinhood:0x94bAB9693Ba2f6358507eFfcbd372b0660AFfF9d) [lighter/ZkLighterWithSpotQuoteAsset]
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit priority requests and controls desert mode (escape hatch). This variant uses a configurable quote asset and commits state differences through host-chain calldata instead of EIP-4844 blob hashes. Logic is split between two contracts because of code-size limits, with many operations delegated to AdditionalZkLighter.
```

```diff
+   Status: CREATED
    contract ZkLighterVerifier (robinhood:0xe1aFBE2D670eFF0e7C8A41F080792C011916ac31) [lighter/ZkLighterVerifier]
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
```

```diff
+   Status: CREATED
    contract Governance (robinhood:0xf6F6Bd6eEA2b9A2041328732CcAe4c5e1DD278B7) [lighter/Governance]
    +++ description: Manages the list of validators and the network governor.
```
