Generated with discovered.json: 0x8fa602af08acaad303c045225a289fc3c3896466

# Diff at Mon, 28 Dec 2026 12:55:13 GMT:

- id: 737c7495
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e21b502cf2d1df5009f3e545076605b106dd6d08 block: 1796982478
- current timestamp: 1798461304

## Description

Two new verifiers deployed one after another (2026-12-23 and 2026-12-27), only the latest is in use. No sources published yet.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        83
+        85
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x0e5232a8d6974689bb4e9fe23cb6f91cba762417d71d887f9badd7ac59bd85b4"
+        "0x35588c43c410fa61754cf8dbf87877e6d2e234d79c6c6d197b99784fd21deea2"
      values.$implementation:
-        "eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C"
+        "eth:0x62FEFe16B5853E9b0fAad58788473fa9eed46B03"
      values.$pastUpgrades.73:
+        ["2026-12-23T20:57:47.000Z","0xe940974ac77e61599775b7940a66402db271c7b60c3af7cc19b8762341f16ba9",["eth:0x4A38A874756C16CD0b1F9B5258783c964a12156f"]]
      values.$pastUpgrades.74:
+        ["2026-12-27T15:40:11.000Z","0x19da338b71c9f22bb64bcfe5bb034ab6d9b46996bee40dc12b25a265ce7cbca8",["eth:0x62FEFe16B5853E9b0fAad58788473fa9eed46B03"]]
      values.$upgradeCount:
-        73
+        75
      values.getTarget:
-        "eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C"
+        "eth:0x62FEFe16B5853E9b0fAad58788473fa9eed46B03"
      implementationNames.eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C:
-        "ZkLighterVerifier"
      implementationNames.eth:0x62FEFe16B5853E9b0fAad58788473fa9eed46B03:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol              | 16 ++++++++--------
 1 file changed, 8 insertions(+), 8 deletions(-)
```

Generated with discovered.json: 0x4004c09ad006249135df2b42c061942f5822e9a6

# Diff at Mon, 14 Dec 2026 17:53:03 GMT:

- id: d568aa1f
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796982478
- current timestamp: 1796982478

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796982478 (main branch discovery), not current.

```diff
    contract L1CoreMessaging (eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) [lighter/L1CoreMessaging] {
    +++ description: Entry point for all non-deposit L1 priority requests: users force withdrawals, orders, order cancellations, pool share burns and API key changes through it, and the network governor registers and updates assets, markets and the system config. Requests are validated here and appended to the priority queue of eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7, which accepts them only from this contract.
      values.$adminProvenance:
+        "slot"
      values.$bytecodeAddresses:
+        ["eth:0x15c3FEA3F0A18BfC308F5c9cE7996E44062aD1Bb"]
    }
```

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithCoreMessaging] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.$bytecodeAddresses:
+        ["eth:0xabe5F0eA56cB91a7F6E18fE6905520c7935c250A","eth:0xb3fffca23d4444eE73349825ACD84f7b5020e387"]
    }
```

```diff
    contract Safe (eth:0x3dD7c834EAa70c98e1C224808a3c62163b344daE) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract DesertVerifier (eth:0x8F9e35D7d6DAee0b0Abfe3d3a384f8db3071f68C) [N/A] {
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
      values.$bytecodeAddresses:
+        ["eth:0xeDa753299d7d483339D80809a1d80553BDa402ff"]
    }
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.$bytecodeAddresses:
+        ["eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7","eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045"]
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Safe (eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      values.$bytecodeAddresses:
+        ["eth:0x357353649F8782549d0FD6474DF101bC5A5eDB80"]
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      values.$bytecodeAddresses:
+        ["eth:0xeDa753299d7d483339D80809a1d80553BDa402ff"]
    }
```

Generated with discovered.json: 0x8af57a2d8f464bd0d1b217aced7cbaedcc720827

# Diff at Fri, 11 Dec 2026 11:32:49 GMT:

- id: de4f0be2
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7587c94f3de785ce237bdb563abe42cb4bb6a2da block: 1796379566
- current timestamp: 1796982478

## Description

Lighter switched its proof wrapper from BN254 to BLS12-381: new ZkLighterVerifier and DesertVerifier (gnark Plonk over BLS12-381, verified with the EIP-2537 precompiles, new trusted setup with 20 contributions). ZkLighter and AdditionalZkLighter now reduce verifier inputs modulo the BLS12-381 scalar field and accept a new ECDSA public-key change request from L1CoreMessaging: https://disco.ethbeat.org/diff/eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F/eth:0xabe5F0eA56cB91a7F6E18fE6905520c7935c250A.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithCoreMessaging] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x1ee76354e1289060084fba1a560431820a1e56bab23959a9308ca827f21a27e8"
+        "0xed266f6f90c932a3ef30c02254717a0064d80c0c6c763292cde01e6e6e433b43"
      values.$implementation.0:
-        "eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F"
+        "eth:0xabe5F0eA56cB91a7F6E18fE6905520c7935c250A"
      values.$implementation.1:
-        "eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6"
+        "eth:0xEA569bD8139089F476B6eB4A78132091b46f4bAE"
      values.$pastUpgrades.27:
+        ["2026-12-10T23:38:23.000Z","0xbd3ea78b5526ffb7d72d251b5affb93fd938d7f60fed65caede1e5db49628d0b",["eth:0xabe5F0eA56cB91a7F6E18fE6905520c7935c250A"]]
      values.$upgradeCount:
-        27
+        28
      values.additionalZkLighter:
-        "eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6"
+        "eth:0xEA569bD8139089F476B6eB4A78132091b46f4bAE"
      values.desertVerifier:
-        "eth:0xEC6B495B02F506FD3027E9235465f3d163C06FDc"
+        "eth:0x8F9e35D7d6DAee0b0Abfe3d3a384f8db3071f68C"
      values.getTarget:
-        "eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F"
+        "eth:0xabe5F0eA56cB91a7F6E18fE6905520c7935c250A"
      implementationNames.eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F:
-        "ZkLighter"
      implementationNames.eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6:
-        "AdditionalZkLighter"
      implementationNames.eth:0xabe5F0eA56cB91a7F6E18fE6905520c7935c250A:
+        "ZkLighter"
      implementationNames.eth:0xEA569bD8139089F476B6eB4A78132091b46f4bAE:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        82
+        83
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x0cd18461515739d79d7bca801793c519d6694792a62ab67238f8d1bb5898d7d5"
+        "0x0e5232a8d6974689bb4e9fe23cb6f91cba762417d71d887f9badd7ac59bd85b4"
      values.$implementation:
-        "eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B"
+        "eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C"
      values.$pastUpgrades.72:
+        ["2026-12-10T23:38:23.000Z","0xbd3ea78b5526ffb7d72d251b5affb93fd938d7f60fed65caede1e5db49628d0b",["eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C"]]
      values.$precompiles.0:
-        "bn254Add"
      values.$precompiles.1:
-        "bn254Mul"
+        "bls12G1Msm"
      values.$precompiles.2:
-        "bn254Pairing"
+        "bls12PairingCheck"
      values.$upgradeCount:
-        72
+        73
      values.getTarget:
-        "eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B"
+        "eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C"
      implementationNames.eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B:
-        "ZkLighterVerifier"
      implementationNames.eth:0xc3c3fCb808Df22f817261d1F1E60250e0bF79B6C:
+        "ZkLighterVerifier"
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0xEC6B495B02F506FD3027E9235465f3d163C06FDc) [N/A]
    +++ description: None
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0x8F9e35D7d6DAee0b0Abfe3d3a384f8db3071f68C) [N/A]
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
```

## Source code changes

```diff
.../{.flat@1796379566 => .flat}/DesertVerifier.sol | 833 ++++++++++-----------
 .../Lighter/AdditionalZkLighter.2.sol              |  28 +-
 .../Lighter/ZkLighter.1.sol                        |  34 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        | 822 ++++++++++----------
 4 files changed, 817 insertions(+), 900 deletions(-)
```

Generated with discovered.json: 0x55772c1da31a796270ecc099783926a08fd690f3

# Diff at Mon, 07 Dec 2026 10:11:09 GMT:

- id: ebf913c6
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796379566
- current timestamp: 1796379566

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796379566 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithCoreMessaging] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Safe (eth:0x3dD7c834EAa70c98e1C224808a3c62163b344daE) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract Safe (eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

```diff
    contract DesertVerifier (eth:0xEC6B495B02F506FD3027E9235465f3d163C06FDc) [N/A] {
    +++ description: None
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing","modexp"]
    }
```

Generated with discovered.json: 0x697137d09905f7ddcf4f95a550ca87fbc19528ea

# Diff at Thu, 03 Dec 2026 10:30:41 GMT:

- id: ee9df520
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@180d3f22a6641a62c9d60eea60349f862c45d459 block: 1795691872
- current timestamp: 1796293778

## Description

Added two new markets.

## Watched changes

```diff
    contract L1CoreMessaging (eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) [lighter/L1CoreMessaging] {
    +++ description: Entry point for all non-deposit L1 priority requests: users force withdrawals, orders, order cancellations, pool share burns and API key changes through it, and the network governor registers and updates assets, markets and the system config. Requests are validated here and appended to the priority queue of eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7, which accepts them only from this contract.
      values.createdMarkets.3:
+        "INJ"
      values.createdMarkets.4:
+        "SOXS"
    }
```

Generated with discovered.json: 0x8fe272f956cb75fcd337d0e407841ac791d526ff

# Diff at Thu, 26 Nov 2026 11:18:55 GMT:

- id: 559acaf2
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3b475876fb5d8d57231ef4725c99e8ee6d056615 block: 1795519933
- current timestamp: 1795691872

## Description

L1CoreMessaging is added to UpgradeGatekeeper's managed contracts, so it can now be upgraded through the gatekeeper.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
+++ description: The proxies whose implementations this gatekeeper can upgrade.
+++ severity: HIGH
      values.managedContracts.3:
+        "eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D"
    }
```

Generated with discovered.json: 0x58c916ace1cf5552d3eca5920d4a6c969459a1b7

# Diff at Tue, 24 Nov 2026 11:39:31 GMT:

- id: 99913a6f
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a0e8d2c645ce72f78de158365893b06c7072f0d5 block: 1795177526
- current timestamp: 1795519933

## Description

New verifier and desert verifier deployed (no sources published yet). Also registered new SNDK market.

## Watched changes

```diff
    contract L1CoreMessaging (eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) [lighter/L1CoreMessaging] {
    +++ description: Entry point for all non-deposit L1 priority requests: users force withdrawals, orders, order cancellations, pool share burns and API key changes through it, and the network governor registers and updates assets, markets and the system config. Requests are validated here and appended to the priority queue of eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7, which accepts them only from this contract.
      values.createdMarkets.2:
+        "SNDK"
    }
```

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithCoreMessaging] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0xab7e96eb43f2c53f7e8b2b14eb2a96994fb87c634a21e49c60d658247ded4f0a"
+        "0x1ee76354e1289060084fba1a560431820a1e56bab23959a9308ca827f21a27e8"
      values.$implementation.0:
-        "eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f"
+        "eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F"
      values.$pastUpgrades.26:
+        ["2026-11-22T16:42:59.000Z","0x8a99567ce9e46ddb3b95e77b190cbddb6c6ba551dcd722c6f508e163a6b7ad6f",["eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F"]]
      values.$upgradeCount:
-        26
+        27
      values.desertVerifier:
-        "eth:0x975210588389526a3A1DeF1628e7A4d7aBdFD121"
+        "eth:0xEC6B495B02F506FD3027E9235465f3d163C06FDc"
      values.getTarget:
-        "eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f"
+        "eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F"
      implementationNames.eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f:
-        "ZkLighter"
      implementationNames.eth:0x94E1f6d3e0c6fC3966747879299A089baF76A80F:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        81
+        82
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0x975210588389526a3A1DeF1628e7A4d7aBdFD121) [N/A]
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xff69a3bb75f703b9371e471da0cc78589c58ea4d3d75e5dc924485c695639d52"
+        "0x0cd18461515739d79d7bca801793c519d6694792a62ab67238f8d1bb5898d7d5"
      values.$implementation:
-        "eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f"
+        "eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B"
      values.$pastUpgrades.71:
+        ["2026-11-22T16:42:59.000Z","0x8a99567ce9e46ddb3b95e77b190cbddb6c6ba551dcd722c6f508e163a6b7ad6f",["eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B"]]
      values.$upgradeCount:
-        71
+        72
      values.getTarget:
-        "eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f"
+        "eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B"
      implementationNames.eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f:
-        "ZkLighterVerifier"
      implementationNames.eth:0x701bD48e94d17f64B6C50d6aF12635be9FaB8B1B:
+        "ZkLighterVerifier"
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0xEC6B495B02F506FD3027E9235465f3d163C06FDc) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../lighter/{.flat@1795177526 => .flat}/DesertVerifier.sol        | 8 ++++----
 .../lighter/{.flat@1795177526 => .flat}/Lighter/ZkLighter.1.sol   | 2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 3 files changed, 9 insertions(+), 9 deletions(-)
```

Generated with discovered.json: 0xc45aaf6fa4bc8e20396b65bcf09285ccd9f82ed7

# Diff at Fri, 20 Nov 2026 12:26:42 GMT:

- id: a6fcf65e
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@70eb482e73c71d6052a8738548d44b628a0ca452 block: 1795005121
- current timestamp: 1795177526

## Description

Rotated lighter ms member.

## Watched changes

```diff
-   Status: DELETED
    EOA (eth:0x06eD0b0bD3A9e0C517B6cD7C8B851Cc1e8e1a90A)
    +++ description: None
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) [GnosisSafe] {
    +++ description: None
      values.$members.6:
-        "eth:0x06eD0b0bD3A9e0C517B6cD7C8B851Cc1e8e1a90A"
+        "eth:0x6e889Ad7803F9Bd2537710250D046675E9Ea2D79"
    }
```

Generated with discovered.json: 0x15d614604346cd84a4f78a659c24453985ee97dd

# Diff at Wed, 18 Nov 2026 13:02:31 GMT:

- id: efc977ec
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3dfa2521afaa0ee629ab37834547459cfd2fa49a block: 1794829260
- current timestamp: 1795005121

## Description

Emergency upgrade of Lighter contract to stop ~$5M of hacked funds in the exit queue (https://disco.ethbeat.org/diff/eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f/eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f). Adds a hardcoded blacklist (with one address currently) and a hardcoded withdrawal redirection for the hacker account.

Also, upgraded governance so upgrades clear pause state: https://disco.ethbeat.org/diff/eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43/eth:0x357353649F8782549d0FD6474DF101bC5A5eDB80.

## Watched changes

```diff
    contract L1CoreMessaging (eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) [lighter/L1CoreMessaging] {
    +++ description: Entry point for all non-deposit L1 priority requests: users force withdrawals, orders, order cancellations, pool share burns and API key changes through it, and the network governor registers and updates assets, markets and the system config. Requests are validated here and appended to the priority queue of eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7, which accepts them only from this contract.
      values.createdMarkets.1:
+        "ANT"
    }
```

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithCoreMessaging] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x80f076a3e553ee1ed01e5bdc4ed1257e8d33905f1a835cc85a32e586082e512d"
+        "0xab7e96eb43f2c53f7e8b2b14eb2a96994fb87c634a21e49c60d658247ded4f0a"
      values.$implementation.0:
-        "eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f"
+        "eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f"
      values.$pastUpgrades.25:
+        ["2026-11-16T17:50:59.000Z","0x68d0fc6274acbbacdac97074e05dd7cde056dcfb798a96fe93768d38b738b290",["eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f"]]
      values.$upgradeCount:
-        25
+        26
      values.getTarget:
-        "eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f"
+        "eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f"
      implementationNames.eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f:
-        "ZkLighter"
      implementationNames.eth:0x9b4A5f3cf3bc80494fB02Dd2EB5F20F86b27eC4f:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        80
+        81
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      sourceHashes.1:
-        "0x87a6efe7d369db405cf65a6d33bb772aae12a632406fb4533c845a4b4a2e8869"
+        "0x54124ce8dfe63677bd848871bb38f839e1ecad982742e3285c1a8348261ea45d"
      values.$implementation:
-        "eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43"
+        "eth:0x357353649F8782549d0FD6474DF101bC5A5eDB80"
      values.$pastUpgrades.2:
+        ["2026-11-16T17:50:59.000Z","0x68d0fc6274acbbacdac97074e05dd7cde056dcfb798a96fe93768d38b738b290",["eth:0x357353649F8782549d0FD6474DF101bC5A5eDB80"]]
      values.$upgradeCount:
-        2
+        3
      values.getTarget:
-        "eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43"
+        "eth:0x357353649F8782549d0FD6474DF101bC5A5eDB80"
      values.pauseGuardianState.startedAt:
-        1794740819
+        0
      values.pauseGuardianState.cooldownEndsAt:
-        1794836087
+        0
      implementationNames.eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43:
-        "Governance"
      implementationNames.eth:0x357353649F8782549d0FD6474DF101bC5A5eDB80:
+        "Governance"
    }
```

## Source code changes

```diff
.../Governance/Governance.sol                      | 17 +++++++++
 .../Lighter/ZkLighter.1.sol                        | 43 ++++++++++++++++------
 2 files changed, 48 insertions(+), 12 deletions(-)
```

Generated with discovered.json: 0x12e39896f1a9d7b4fc058b6b02562abf8a5f657f

# Diff at Mon, 16 Nov 2026 11:42:07 GMT:

- id: ec9f75b9
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@470153e37b9b4db6f9c1f929151e642b8c8f0012 block: 1794219721
- current timestamp: 1794829260

## Description

Pause Guardian paused Lighter on Nov 15 for 8h due to a compromised external party, the governor lifted the pause early after ~2.5h. During the pause the governor deactivated market 150 (ASELS), then re-created it on Nov 16 via L1CoreMessaging.

## Watched changes

```diff
    contract L1CoreMessaging (eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) [lighter/L1CoreMessaging] {
    +++ description: Entry point for all non-deposit L1 priority requests: users force withdrawals, orders, order cancellations, pool share burns and API key changes through it, and the network governor registers and updates assets, markets and the system config. Requests are validated here and appended to the priority queue of eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7, which accepts them only from this contract.
      values.createdMarkets.0:
+        "ASELS"
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      values.pauseGuardianState.startedAt:
-        1792223063
+        1794740819
      values.pauseGuardianState.expiresAt:
-        1792230263
+        0
      values.pauseGuardianState.cooldownEndsAt:
-        1792316663
+        1794836087
    }
```

Generated with discovered.json: 0xc0953c11d874f07351c941b8a13cf8aff51bfbaf

# Diff at Mon, 09 Nov 2026 10:23:06 GMT:

- id: 4a717802
- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@88f41001b8a578d927f6c346f74cfee94e90d0c1 block: 1793620813
- current timestamp: 1794219721

## Description

Lighter upgrade: forced withdrawals, orders, order cancellations, pool share burns, API key changes and governor asset, market and system config requests move to the new L1CoreMessaging, which is the only contract allowed to append them to the priority queue; deposits stay on Lighter. Verifier, DesertVerifier and the `14d` priority expiration are unchanged.

- [ZkLighter diff](https://disco.l2beat.com/diff/eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6/eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f)
- [AdditionalZkLighter diff](https://disco.l2beat.com/diff/eth:0xE1A19e35320218E41526ad619cf55985cfF20810/eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6)

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithCoreMessaging] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      template:
-        "lighter/ZkLighterWithSpot"
+        "lighter/ZkLighterWithCoreMessaging"
      sourceHashes.1:
-        "0xeaf6f957c231363efad1efa621d45707326b4cf3eeda29f4d13157f50d7e18c9"
+        "0x80f076a3e553ee1ed01e5bdc4ed1257e8d33905f1a835cc85a32e586082e512d"
      description:
-        "The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter."
+        "The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, keeps the priority queue (deposits are submitted here, all other L1 requests only through eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter."
      values.$implementation.0:
-        "eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6"
+        "eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f"
      values.$implementation.1:
-        "eth:0xE1A19e35320218E41526ad619cf55985cfF20810"
+        "eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6"
      values.$pastUpgrades.24:
+        ["2026-11-08T13:32:47.000Z","0xc6cd9e9cd61fbb08f22ce05c7853ca65c76f9354a5266037550af6687ce38e36",["eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f"]]
      values.$upgradeCount:
-        24
+        25
      values.additionalZkLighter:
-        "eth:0xE1A19e35320218E41526ad619cf55985cfF20810"
+        "eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6"
      values.getTarget:
-        "eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6"
+        "eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f"
      values.coreMessaging:
+        "eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D"
      implementationNames.eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6:
-        "ZkLighter"
      implementationNames.eth:0xE1A19e35320218E41526ad619cf55985cfF20810:
-        "AdditionalZkLighter"
      implementationNames.eth:0x9b4FDAE9f4490e3bBdC1eAF3C06b48172AC0f94f:
+        "ZkLighter"
      implementationNames.eth:0xa40ecAFe53Abae5C62014F60819d6f907e58dfE6:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        79
+        80
      directlyReceivedPermissions.0:
+        {"permission":"upgrade","from":"eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D","role":"admin"}
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) [GnosisSafe] {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]}
    }
```

```diff
+   Status: CREATED
    contract L1CoreMessaging (eth:0x183ef7195d443a3dA7EC1d7003BaCa1ff490757D) [lighter/L1CoreMessaging]
    +++ description: Entry point for all non-deposit L1 priority requests: users force withdrawals, orders, order cancellations, pool share burns and API key changes through it, and the network governor registers and updates assets, markets and the system config. Requests are validated here and appended to the priority queue of eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7, which accepts them only from this contract.
```

## Source code changes

```diff
.../.flat/L1CoreMessaging/L1CoreMessaging.sol      | 4378 ++++++++++++++++++++
 .../lighter/.flat/L1CoreMessaging/Proxy.p.sol      |  154 +
 .../Lighter/AdditionalZkLighter.2.sol              |  782 +---
 .../Lighter/ZkLighter.1.sol                        | 1030 +----
 4 files changed, 4926 insertions(+), 1418 deletions(-)
```

Generated with discovered.json: 0xfdc1778f0146333f79fb7494a23d6f78204183fa

# Diff at Mon, 02 Nov 2026 13:39:44 GMT:

- id: a85f1c96
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7de2489d6143463905a64a13eea216e581898f3f block: 1792751506
- current timestamp: 1793620813

## Description

Lighter upgrade: new ZkLighterVerifier and a new DesertVerifier (no circuit sources published yet).

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x2342f78a8cb132fb471dd913415e6f66e931c65f6daf8455b37b341c722bf51f"
+        "0xeaf6f957c231363efad1efa621d45707326b4cf3eeda29f4d13157f50d7e18c9"
      values.$implementation.0:
-        "eth:0xE16c893252616dD49913969f145e733b96a3E5A7"
+        "eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6"
      values.$pastUpgrades.23:
+        ["2026-11-01T14:31:47.000Z","0x09995618b691658e611ee788ac4ae5222f2f61563b82db9d146a25a102824839",["eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6"]]
      values.$upgradeCount:
-        23
+        24
      values.desertVerifier:
-        "eth:0x866418061d4C1168e1c8E8f6facE79675395E008"
+        "eth:0x975210588389526a3A1DeF1628e7A4d7aBdFD121"
      values.getTarget:
-        "eth:0xE16c893252616dD49913969f145e733b96a3E5A7"
+        "eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6"
      implementationNames.eth:0xE16c893252616dD49913969f145e733b96a3E5A7:
-        "ZkLighter"
      implementationNames.eth:0x45A06c03Eedc123C34A66bad4691d7DDb26A80a6:
+        "ZkLighter"
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0x866418061d4C1168e1c8E8f6facE79675395E008) [N/A]
    +++ description: None
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        77
+        79
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x98cdd7bd388e4b7e4ed3c0c1d15f0c8dfdb6233164923805cec57cd0156f36fc"
+        "0xff69a3bb75f703b9371e471da0cc78589c58ea4d3d75e5dc924485c695639d52"
      values.$implementation:
-        "eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200"
+        "eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f"
      values.$pastUpgrades.69:
+        ["2026-10-29T05:27:11.000Z","0xd65ede2c2524a56e660946fc4f2426a938d8fe26865ae1614dc5dda74bd4d192",["eth:0xb8E5cD87d2180064648FA95954152A5fBcad206e"]]
      values.$pastUpgrades.70:
+        ["2026-11-01T14:31:47.000Z","0x09995618b691658e611ee788ac4ae5222f2f61563b82db9d146a25a102824839",["eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f"]]
      values.$upgradeCount:
-        69
+        71
      values.getTarget:
-        "eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200"
+        "eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f"
      implementationNames.eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200:
-        "ZkLighterVerifier"
      implementationNames.eth:0x329d7d7f7B3F2879991B83E1A53BCe6D7ce63E6f:
+        "ZkLighterVerifier"
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0x975210588389526a3A1DeF1628e7A4d7aBdFD121) [N/A]
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
```

## Source code changes

```diff
.../{.flat@1792751506 => .flat}/DesertVerifier.sol | 44 +++++++++++-----------
 .../Lighter/ZkLighter.1.sol                        |  2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |  8 ++--
 3 files changed, 27 insertions(+), 27 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751506 (main branch discovery), not current.

```diff
    contract DesertVerifier (eth:0x866418061d4C1168e1c8E8f6facE79675395E008) [N/A] {
    +++ description: None
      description:
-        "Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch)."
      critical:
-        true
    }
```

Generated with discovered.json: 0x72ecc6af8c8b861f00582ba7dd3c61c76412056f

# Diff at Mon, 26 Oct 2026 08:54:44 GMT:

- id: c052cf43
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1492cd63d867e9138efeb5e6a04dedf3b7590b2e block: 1792751506
- current timestamp: 1792751506

## Description

Governance and ZkLighterVerifier use the UpgradeGatekeeper proxy type: `$pastUpgrades` now comes from the UpgradeGatekeeper's `UpgradeComplete` events, the only record of zkLighter upgrades.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751506 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.$pastUpgrades:
+        [["2025-01-17T05:05:35.000Z","0x228496195e6c4a6cdbf9fc3c153cce0fb652e5aeee5a4f0a966b16257ebb34b9",["eth:0xF5FE2d298ce8C322760f89c3F4E3EDE704bedBDC"]],["2025-01-19T07:56:23.000Z","0xa52f3641ad982d5b0e09c7ac1e79cb581a48079ba93b13363754ddb41a94858e",["eth:0xcb41DA19C2f50Ce0B7E4162bdf1B80F4D0b67DBC"]],["2025-01-19T08:11:47.000Z","0x6c8d7629d060da8f8d1f7a9820217af1a9154dbefaea7187fc8ba562726196a4",["eth:0x976Aa7fD3296e01DaCf48B020A3549Bccd38F93A"]],["2025-03-25T23:14:23.000Z","0xfc21149bf7617045c6d712a98f8f295bbbd11711b3735bd8b5eb820a13fc9d2f",["eth:0x727A1b1dc3DDB929Dd53CF810E973B5D0A1cDa5a"]],["2025-08-19T20:38:23.000Z","0xf2e42f9cfc2bed3790856bbf59b356b50c41c484918019f458576582d2a137b3",["eth:0xa7a0086e8A55280244fcB0e6dd737b88C5937a93"]],["2025-10-01T19:51:11.000Z","0xe14eed4202c18ee491ad3f6f382893c9fd751830675263589550b0c30c23a704",["eth:0x1D2624A65F8aaD1c4Bc406b4D2418ba577D218cb"]],["2025-10-26T15:00:59.000Z","0x22ab76561381e19943cbe1295afed904b7365e5d4563c0a5b056ae9e3c3901ea",["eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc"]],["2025-11-02T11:51:11.000Z","0x19c5561bbb435fc86359f88ecab343437083f7950a22ee2719558ce2155fcba5",["eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0"]],["2025-12-04T12:00:11.000Z","0x296d8eab328a0c8ab492d806082c40965da2433e95e22d02d5db028b56107aa1",["eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142"]],["2026-01-29T04:00:35.000Z","0x12d0b1ab84807853ddeb2b448d3c6c675e8de09f69635de335efc67485a768eb",["eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb"]],["2026-02-13T01:22:47.000Z","0x90e72d6dafdd25dfd773319e940fef87f2ebd100975f6cbd990acca5d8a66146",["eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878"]],["2026-02-17T02:19:35.000Z","0xdd1e3f155eee3a835a461e5cbf13737a695dbc80d643bd5abe33db89f05ba9a7",["eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408"]],["2026-03-08T14:49:59.000Z","0xd482ace4957446a98530bec155c60609eb387142f1a5e122b1d0ef610232574e",["eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8"]],["2026-04-24T15:46:47.000Z","0x8923691c2360182d281ac96d37d319d862e2def3591cbec06335fe99a2454932",["eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C"]],["2026-05-14T21:53:59.000Z","0x41e2eb68d35adedb5bff64d45d6d1096845888d0f5c437d1b4722acd51619ef9",["eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C"]],["2026-05-30T15:32:23.000Z","0x18ad0e043ddb0030244021674c1fc377902627a2451e75b73ac33d009e97ab59",["eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008"]],["2026-07-18T13:55:23.000Z","0x2c35ea5f0c22fd84de28ab6a5b35b22ad84cdf1eed003989135e32934c3e271f",["eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B"]],["2026-07-23T12:12:47.000Z","0x2ca4f16340bb2e315188773587abc5f4303473ea650a94934de0a12606b235ff",["eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483"]],["2026-08-09T16:27:47.000Z","0xfd927dd04081b15043890d0cb7acf06b781562b854d085b6a0b193e01ed60b67",["eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e"]],["2026-09-13T10:57:11.000Z","0xdc0622bd85573a485e6c1341bbd0c06595d4e486442c2612a1936a0f8c799666",["eth:0x78068b8b64d23F0dd3fA599FCAc00931D55BcF9b"]],["2026-09-13T13:00:59.000Z","0x9b8150e97075beb78f1fa7aae7e635af7d92238766c09f7b34b2c3f0806b451f",["eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e"]],["2026-09-20T13:16:59.000Z","0x53b096c0402d58dd25446adcabafe7fc04ae31219144df9123a33128067ce17b",["eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E"]],["2026-09-30T22:05:47.000Z","0x1e9044695ebca965fdfcc1a837e73bc52bdbbc1b4b6a09dbc07196e03396378d",["eth:0xE16c893252616dD49913969f145e733b96a3E5A7"]]]
      values.$upgradeCount:
+        23
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      proxyType:
-        "EIP1967 proxy"
+        "UpgradeGatekeeper proxy"
      values.$pastUpgrades.0:
+        ["2025-01-17T05:05:35.000Z","0x228496195e6c4a6cdbf9fc3c153cce0fb652e5aeee5a4f0a966b16257ebb34b9",["eth:0x46D3C0c01D5DAae4FE8e3f54f32901d9Fbde1f08"]]
      values.$pastUpgrades.1:
+        ["2026-09-30T22:05:47.000Z","0x1e9044695ebca965fdfcc1a837e73bc52bdbbc1b4b6a09dbc07196e03396378d",["eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43"]]
      values.$upgradeCount:
-        0
+        2
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      proxyType:
-        "EIP1967 proxy"
+        "UpgradeGatekeeper proxy"
      values.$pastUpgrades.0:
+        ["2025-01-17T05:05:35.000Z","0x228496195e6c4a6cdbf9fc3c153cce0fb652e5aeee5a4f0a966b16257ebb34b9",["eth:0x0F656194d3B8c2Aa076932CB8FA375eb8cc56113"]]
      values.$pastUpgrades.1:
+        ["2025-01-17T18:52:59.000Z","0xc80653f3b2c829922b19246cf7e60a8cb107930721fc9a5b3cd87885a8d9f5e5",["eth:0xAe317287A95a58DD8A2095E33be85BCb0fB876fa"]]
      values.$pastUpgrades.2:
+        ["2025-01-19T07:56:23.000Z","0xa52f3641ad982d5b0e09c7ac1e79cb581a48079ba93b13363754ddb41a94858e",["eth:0x414a6Eaa25F967E25436e1D9982EC4f0899B79a5"]]
      values.$pastUpgrades.3:
+        ["2025-01-23T09:11:11.000Z","0xe19967ba9f4ce12ae96045591b4b02f9b6eed92235b7ec2232995f920fe68652",["eth:0x811aB7298cb2e24e633F0fF349b240547c1E7C5b"]]
      values.$pastUpgrades.4:
+        ["2025-02-05T05:41:47.000Z","0x18780be243d7fcc3c504858b5fe099db9bbffb22ca12d2de82d72d4a0d5b5ef4",["eth:0xf84FCBfaAb4dd4B448CC6B7EA79FaA5631baec3c"]]
      values.$pastUpgrades.5:
+        ["2025-02-08T01:30:47.000Z","0xd83aa9e44f299fddb8764ad1d8274589acf094581286c45ea4c4544e2f1c129c",["eth:0x7B867660F6d269ed47A99E1ce9E834CE54Ec5290"]]
      values.$pastUpgrades.6:
+        ["2025-02-13T06:31:11.000Z","0xea950a8fd87d104c1c1b22fac0c4a277aa36598b0f7e071d8c466116337d2632",["eth:0x78bD150e281c1D8A40e7EC0bdB65C9aBeeb099C6"]]
      values.$pastUpgrades.7:
+        ["2025-03-05T14:50:35.000Z","0xd8586f11ba976b871d537161df62cd5fc5b61d619a088187d1130b699642ee5f",["eth:0xD4633d934550EFcB7809DE4Aba2E2C8C951F09cB"]]
      values.$pastUpgrades.8:
+        ["2025-03-10T23:06:11.000Z","0x25725c327e42148cd5e2ffb9f74ea51e30861909cf547f8df5ff69f97068aca4",["eth:0x3B7d826EcAC37152745f051BFb1a8bf663D00D66"]]
      values.$pastUpgrades.9:
+        ["2025-03-25T23:14:23.000Z","0xfc21149bf7617045c6d712a98f8f295bbbd11711b3735bd8b5eb820a13fc9d2f",["eth:0x73a64b7Ec827b257c84b1d0Da29671429d255FF9"]]
      values.$pastUpgrades.10:
+        ["2025-03-26T03:56:11.000Z","0x58a0982c3ece1185b2c2fa85177c16a528e8e002a8fb39a29a6e92a53cd543b3",["eth:0x6c542994c2f8ad487098284dA0918cBa1ad269C4"]]
      values.$pastUpgrades.11:
+        ["2025-03-26T16:49:11.000Z","0x49fb99191c71c9e8cdf81fc1f39c6ebb4cd012002e3537f78219fce7c95481b3",["eth:0x84a74B5FaCCF6B595C34b273A452FC46fA1d5512"]]
      values.$pastUpgrades.12:
+        ["2025-03-27T01:42:11.000Z","0x1be04f1a8d9fb527e6950565216e2c9bb3b68f5cf92b5cdb5616358b4e2024ee",["eth:0x7132Bb88E11D992963B928a6280A0d5a298ED328"]]
      values.$pastUpgrades.13:
+        ["2025-03-27T20:02:59.000Z","0x192616679ecfef3d096b82630517e5494932344b92ea66301c2d6adf01428eb3",["eth:0x7c91c0e85da0b6c49BFa4F92571A7191A845ACB9"]]
      values.$pastUpgrades.14:
+        ["2025-03-29T20:28:59.000Z","0x295b2538276bbf46b967c964d1723e278a171c83f46d63323c4dc104328155aa",["eth:0xfCfD7E36fd05eCD42E05147c2f5Af610aDba69f3"]]
      values.$pastUpgrades.15:
+        ["2025-04-08T18:25:47.000Z","0xbe31d7f434b7f0c46bed3783f1d1c8720980f73e0d0c6d11e30f5aeb40d94e74",["eth:0xA5264990AD1ea8C93b64f29Cd0509242EAC1c76D"]]
      values.$pastUpgrades.16:
+        ["2025-04-08T18:31:59.000Z","0x296fed36fd00f8794a7f1185f12dae23230a6a895a3043c7311b2a0a0ace3182",["eth:0xA92D3aEC1B4223474fC6c85124359e06245E9012"]]
      values.$pastUpgrades.17:
+        ["2025-04-09T16:06:47.000Z","0x0c2030d4ae004157d7da714d008d61835572a9175b0873385bbf60065d3b1216",["eth:0xB985c1B89d812c19F59f1abd3d50D924E6dc3972"]]
      values.$pastUpgrades.18:
+        ["2025-05-01T20:41:35.000Z","0xd93d24e203a43d9862fad372387bf7d0bd20acd9c74a715f67a520c557f27a9d",["eth:0x1913669621cE3d2819426A6a37577d21a64b7727"]]
      values.$pastUpgrades.19:
+        ["2025-05-07T00:46:23.000Z","0xd0ebdde6dc3bd12f1ada1ebe002b7805f43067d789bbc89c54b34658c6203073",["eth:0x3b8DC3cd945a1a12662220b017af8F4daD6BE78D"]]
      values.$pastUpgrades.20:
+        ["2025-06-07T07:10:35.000Z","0xadce4652999d2a125b9fd0f731d9547c1384a63803883e76fb2ccc7dd9eac847",["eth:0xD9c41dA29226Cfe6BC5fb6cD4c125Ed4b661f755"]]
      values.$pastUpgrades.21:
+        ["2025-06-07T10:16:35.000Z","0x1407c2b02575b8ae48f646dc8131055c2b579b03af5392dfbf0eba256703db64",["eth:0xB696b3333e0877Fd370aD3d4be9f8a664fC4663A"]]
      values.$pastUpgrades.22:
+        ["2025-06-07T16:00:11.000Z","0x2a7ddd9795b8621074d545d4ff9bedb9b61c0eb8178bce6ef59981ddfdb13fc1",["eth:0x14eeAEA3409cB5BCa5e318796d4E4d7287cbD018"]]
      values.$pastUpgrades.23:
+        ["2025-06-07T19:47:47.000Z","0x689cea75d744b55555bd05ba092d468e1dd7da8e0f4fa848e8b857727d44ce5b",["eth:0x412D2BfD2bCb366f4b0140259E6CA80fB267711E"]]
      values.$pastUpgrades.24:
+        ["2025-06-23T23:35:47.000Z","0x655490635753f123dbaecee43de8fa35e4ae371846f3513be55d3b1f05ef8500",["eth:0xc1C03d1fC0704a66745A93dE790C8D8d0F99Da12"]]
      values.$pastUpgrades.25:
+        ["2025-06-24T22:25:35.000Z","0x2b7865579b7e0fcb3df93cbb74602838ec7313e7bc1f3d393044f6f6034d68d1",["eth:0xa0868aa029A4977C1A73683F377AAb36135230AD"]]
      values.$pastUpgrades.26:
+        ["2025-07-04T02:35:59.000Z","0x494008324ee2bb06c0dd3f6aaba333673d76bac77d96fb146d4769fd8c6465a3",["eth:0xed6aF5f15451448a18C73cee76f454088426b102"]]
      values.$pastUpgrades.27:
+        ["2025-07-04T02:44:11.000Z","0x9b0131952945bb0a0568aaf9e96983d5b1e34c24973688fd3f9870fa6755d22a",["eth:0x66B2B3A7F3e1671B8EFb5D7088A5587f7C15CBEd"]]
      values.$pastUpgrades.28:
+        ["2025-07-29T00:48:59.000Z","0x4f40afbb6048ab0747305427c025439422d4faf28b972552e3d1792f8c21d2f2",["eth:0x9a3Cc15b31Aec100d0C49B16cC401eaEf5A0A500"]]
      values.$pastUpgrades.29:
+        ["2025-12-04T22:10:59.000Z","0xefd233b6841dd9b3db5bf5b66f86c85b8517498c55b5ed1601330ffc244307fc",["eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4"]]
      values.$pastUpgrades.30:
+        ["2025-12-25T00:20:23.000Z","0x1b6e33d17fccb83abe67c7d51a526d86bff25ea6a22d406319f40c230795b43c",["eth:0xd1e77113c6626f9879cDBC493746a31182137Da2"]]
      values.$pastUpgrades.31:
+        ["2026-01-04T23:37:35.000Z","0xbe4b9fb433ac2a73f745bc4f9685b4bf0a495bccdd2f59457441e3d80301016c",["eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2"]]
      values.$pastUpgrades.32:
+        ["2026-01-11T23:16:23.000Z","0x8a0b4647e7f91c2c49c17a1160667af3eee597f87e17b6c0112917a152e5bf68",["eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931"]]
      values.$pastUpgrades.33:
+        ["2026-01-20T12:22:23.000Z","0x28825bb17b92d82bfbf027ee8662cac2f3c6165cb989b2bb415f099c16e96970",["eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3"]]
      values.$pastUpgrades.34:
+        ["2026-01-29T04:00:35.000Z","0x12d0b1ab84807853ddeb2b448d3c6c675e8de09f69635de335efc67485a768eb",["eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7"]]
      values.$pastUpgrades.35:
+        ["2026-02-13T01:22:47.000Z","0x90e72d6dafdd25dfd773319e940fef87f2ebd100975f6cbd990acca5d8a66146",["eth:0xC5d17b2ae295F81209410B00a791720660efc706"]]
      values.$pastUpgrades.36:
+        ["2026-02-17T02:19:35.000Z","0xdd1e3f155eee3a835a461e5cbf13737a695dbc80d643bd5abe33db89f05ba9a7",["eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5"]]
      values.$pastUpgrades.37:
+        ["2026-02-20T22:22:35.000Z","0xedd322206cdf1b7e3a30f3fe5b35b1b306d18007cb0f61562ad368e0912c2788",["eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616"]]
      values.$pastUpgrades.38:
+        ["2026-03-08T14:49:59.000Z","0xd482ace4957446a98530bec155c60609eb387142f1a5e122b1d0ef610232574e",["eth:0x5D36a933de9A89550f6b1cDB561861c615199944"]]
      values.$pastUpgrades.39:
+        ["2026-03-11T11:51:23.000Z","0x5e01f97ffe6c33c5d1a3f6f3b44d4b7b47d11374d6deef2a4b78701a87dabef8",["eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8"]]
      values.$pastUpgrades.40:
+        ["2026-03-27T08:58:23.000Z","0xd0899abdc6ecb0def0594d2b8390b7c2d45c6979d731beb3ec3a75b33d63ff52",["eth:0xd37860196FA845bC6A92817f6140A43b62823350"]]
      values.$pastUpgrades.41:
+        ["2026-03-29T13:57:47.000Z","0xe5a720f80c9b7655b07b653f70cf2b0d4b238027f116ff950e09940070207aa9",["eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825"]]
      values.$pastUpgrades.42:
+        ["2026-04-12T15:49:11.000Z","0x2f4d630c9c7e21c1d1deea3e453aa59f2e440845b3d694fde538f382d4874bb2",["eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4"]]
      values.$pastUpgrades.43:
+        ["2026-04-20T05:23:47.000Z","0xf109116d6bd084e7830fe941a60f197a63f9a4000e0ff0d9caad938271f6bfda",["eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f"]]
      values.$pastUpgrades.44:
+        ["2026-04-24T15:46:47.000Z","0x8923691c2360182d281ac96d37d319d862e2def3591cbec06335fe99a2454932",["eth:0x5344f0022841CbF81dDDd5cEc0BF64B8ffb39A12"]]
      values.$pastUpgrades.45:
+        ["2026-04-24T19:27:59.000Z","0xd0606f27af9af02c2867665aebec784e3a637f486b4c0c2fde5694e25bb02ca3",["eth:0x8354C555C221B3BBaA62e34fb79CecAfBaf5C220"]]
      values.$pastUpgrades.46:
+        ["2026-04-25T01:28:47.000Z","0x34edd12a3b32dbdddc9e094376d7595ae7c8f89862e8e4fe7a353f36e229a8c7",["eth:0x3Cc2652498C0f1950c05e4111B9c20B9a38c6fC7"]]
      values.$pastUpgrades.47:
+        ["2026-04-25T13:13:11.000Z","0x047ed39a151c70d9b9ebf41c20e425b0e308cf7449539b82c8a7815603fb7ade",["eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2"]]
      values.$pastUpgrades.48:
+        ["2026-05-03T17:19:47.000Z","0x95be744efcfa341cefc4320e389856b7bcd12d857c52822c02a8e4c53fa1969a",["eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82"]]
      values.$pastUpgrades.49:
+        ["2026-05-05T14:37:23.000Z","0xbffc26955516ff0bbd0fa25f5edcc5a0472a898ff7d34299b27afa83cd69c844",["eth:0x9338A847A1d6218f6Eb67568433505f59bb52d9b"]]
      values.$pastUpgrades.50:
+        ["2026-05-11T13:08:59.000Z","0x000a90d3d1a1c98121033d69994368a424483a8a2da405d33d464a2f62e28cc2",["eth:0x21c7480b72c47fe93102BE5B865d18b770338098"]]
      values.$pastUpgrades.51:
+        ["2026-05-17T16:03:23.000Z","0xbfab05b3c43baf060e0d93e5b6f3721d23587ddfd7db3a5171b131c2ce4d5d33",["eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68"]]
      values.$pastUpgrades.52:
+        ["2026-05-27T15:35:35.000Z","0x2637713f76625917f08dea6a226a4f521ef17fd41967916711fe7d2001d248d1",["eth:0x5CC966453378D05302E1DCB4F8F272aA3c264Aa4"]]
      values.$pastUpgrades.53:
+        ["2026-05-30T15:32:23.000Z","0x18ad0e043ddb0030244021674c1fc377902627a2451e75b73ac33d009e97ab59",["eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6"]]
      values.$pastUpgrades.54:
+        ["2026-07-12T16:41:23.000Z","0xb7dafec9c0697fc24b7ca92a04672a99c7715e957205414c9e49e0d519dc6f35",["eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D"]]
      values.$pastUpgrades.55:
+        ["2026-07-18T13:55:23.000Z","0x2c35ea5f0c22fd84de28ab6a5b35b22ad84cdf1eed003989135e32934c3e271f",["eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428"]]
      values.$pastUpgrades.56:
+        ["2026-07-23T12:12:47.000Z","0x2ca4f16340bb2e315188773587abc5f4303473ea650a94934de0a12606b235ff",["eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa"]]
      values.$pastUpgrades.57:
+        ["2026-08-09T16:27:47.000Z","0xfd927dd04081b15043890d0cb7acf06b781562b854d085b6a0b193e01ed60b67",["eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1"]]
      values.$pastUpgrades.58:
+        ["2026-08-22T02:29:35.000Z","0xce02a6657e070ecf4e1e1a71fa3938c049b2a29aa0575adfc6cd1e30239080ff",["eth:0x8Edc9cC49C44B50452408667BFf3d84138C096DF"]]
      values.$pastUpgrades.59:
+        ["2026-08-23T13:14:11.000Z","0x3a2f706b954d205be00b2584a63571b08e931fbcb2604b5d0b679fa369ff86e9",["eth:0x9Ca512d2F131134972EB95515325F69812395332"]]
      values.$pastUpgrades.60:
+        ["2026-08-25T12:49:35.000Z","0x6a42d03a7547e1335cea9db28dcf796131a957ab2520e888e8f01b47ac06f3ea",["eth:0xB1386c4266974D81256afB9908e104B00587112A"]]
      values.$pastUpgrades.61:
+        ["2026-08-31T19:39:23.000Z","0x923ce4c50fc5b576b228c4f56d1e850d668f714198a06a61fc65fbc1cc054f40",["eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C"]]
      values.$pastUpgrades.62:
+        ["2026-09-08T20:46:11.000Z","0x1015146b573e50f8a18bcbc6314742c427e856930560d6a3353e589915fd0d05",["eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A"]]
      values.$pastUpgrades.63:
+        ["2026-09-13T13:00:59.000Z","0x9b8150e97075beb78f1fa7aae7e635af7d92238766c09f7b34b2c3f0806b451f",["eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE"]]
      values.$pastUpgrades.64:
+        ["2026-09-20T13:16:59.000Z","0x53b096c0402d58dd25446adcabafe7fc04ae31219144df9123a33128067ce17b",["eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046"]]
      values.$pastUpgrades.65:
+        ["2026-10-01T18:34:23.000Z","0xa23c2cbf56da3c129a56b5691a289b621d81b0da8946983e0b33898501322723",["eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11"]]
      values.$pastUpgrades.66:
+        ["2026-10-11T13:46:59.000Z","0x4d19276f7c56bbb0b723c97cdda41bb2fb3b3e84bb3467ebd614955fa366b624",["eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463"]]
      values.$pastUpgrades.67:
+        ["2026-10-18T12:47:47.000Z","0xedaf98f4d73c8175bb9552039d921d5988df3e233196c1cbdff3562526870ec6",["eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca"]]
      values.$pastUpgrades.68:
+        ["2026-10-20T11:02:23.000Z","0x5f793c7f171322041b01227219045e97b9884393658962513c63c8a9f4b0e287",["eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200"]]
      values.$upgradeCount:
-        0
+        69
    }
```

Generated with discovered.json: 0x138e8fa79d423048307cae21798b4cdba5302ee0

# Diff at Fri, 23 Oct 2026 10:33:11 GMT:

- id: fcf90a17
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e5da6875dac4af99f827db5faa99b87f99ca760f block: 1792492958
- current timestamp: 1792751506

## Description

New verifier deployed (no sources published yet). Also registered weETH.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.registeredAssets.12:
+        {"assetIndex":14,"tokenAddress":"eth:0xCd5fE23C85820F7B72D0926FC9b05b43E359b7ee"}
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        76
+        77
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x75beb39791d703e365a12e1aba1268f8971a636d6962a8a88960872f239102b2"
+        "0x98cdd7bd388e4b7e4ed3c0c1d15f0c8dfdb6233164923805cec57cd0156f36fc"
      values.$implementation:
-        "eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca"
+        "eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200"
      values.getTarget:
-        "eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca"
+        "eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200"
      implementationNames.eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca:
-        "ZkLighterVerifier"
      implementationNames.eth:0x2F7FC37b104d25a420A761c16ee515c2e23B9200:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x123ee34c95263fea6531af95151030a8c85883eb

# Diff at Tue, 20 Oct 2026 10:44:00 GMT:

- id: 9d12743b
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1791897358
- current timestamp: 1792492958

## Description

Configured pause guardian and emergency guardian addresses, following previous governance upgrade that introduced the pause logic. 

Pause guardian paused Lighter L2 operation for 2h on Oct 17, in what looks like a test.

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        75
+        76
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
+++ description: Can halt batch processing and withdrawals for up to 72h, with a 7d cooldown between pauses.
+++ severity: MEDIUM
      values.emergencyGuardian:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x26Bb4084573e27CF57394593A0c95FF0cd14dd16"
+++ description: Can halt batch processing and withdrawals for up to 24h, with a 24h cooldown between pauses.
+++ severity: MEDIUM
      values.pauseGuardian:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x3896449AFb8a6D07a7Dd3E7e1cDF4810112EA47a"
      values.pauseGuardianState.startedAt:
-        0
+        1792223063
      values.pauseGuardianState.expiresAt:
-        0
+        1792230263
      values.pauseGuardianState.cooldownEndsAt:
-        0
+        1792316663
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xb90e379e327aaf48e4d92789e2d24b41ab6c89ed69c958ddbab73b0fb6f47290"
+        "0x75beb39791d703e365a12e1aba1268f8971a636d6962a8a88960872f239102b2"
      values.$implementation:
-        "eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463"
+        "eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca"
      values.getTarget:
-        "eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463"
+        "eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca"
      implementationNames.eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463:
-        "ZkLighterVerifier"
      implementationNames.eth:0x9dF23Dd94d71228EFec935EdC2B5be4A861227ca:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0xdc8cec6f6473c8d196ef0d1487fc8fe7fce22f3d

# Diff at Fri, 16 Oct 2026 05:36:51 GMT:

- id: c28316b0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791897358
- current timestamp: 1791897358

## Description

Ossification review: perimeter and severity changes in config, template severities (role holders MEDIUM).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791897358 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      fieldMeta.securityCouncilAddress:
+        {"severity":"MEDIUM"}
      fieldMeta.getMaster:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      fieldMeta.networkGovernor:
+        {"severity":"MEDIUM"}
    }
```

Generated with discovered.json: 0x885535fa9f7e1efc35697a15b6aad5e4e2c15487

# Diff at Tue, 13 Oct 2026 13:17:25 GMT:

- id: eff7f903
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f86fa8ee6214e9cba302685affb910adddc04f2d block: 1790947397
- current timestamp: 1791897358

## Description

New verifier deployed. The verifier is regenerated from sources.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        74
+        75
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x4dc54ffb4008a4ca0179446fed46565fbd602cc3963270f555f70ed93eea7cbe"
+        "0xb90e379e327aaf48e4d92789e2d24b41ab6c89ed69c958ddbab73b0fb6f47290"
      values.$implementation:
-        "eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11"
+        "eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463"
      values.getTarget:
-        "eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11"
+        "eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463"
      implementationNames.eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11:
-        "ZkLighterVerifier"
      implementationNames.eth:0xE586511973e02b5A3bB9e4290adc4F406Aa8f463:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol        | 45 +++++++++++-----------
 1 file changed, 23 insertions(+), 22 deletions(-)
```

Generated with discovered.json: 0xcc1f45ba10d9b1ef318fd5f388dcab97286d5148

# Diff at Mon, 05 Oct 2026 08:49:21 GMT:

- id: 47bbc214
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@50466fc671947969db5d8bc59484f0d565783dfc block: 1790947397
- current timestamp: 1790947397

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1790947397 (main branch discovery), not current.

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      fieldMeta.approvedUpgradeNoticePeriod.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.approvedUpgradeNoticePeriodFmt.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      fieldMeta.pauseGuardian.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.emergencyGuardian.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.pauseGuardianPaused.severity:
-        "HIGH"
+        "MEDIUM"
      fieldMeta.emergencyGuardianPaused.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x2dfa250ff0c7296f1144a7d594786c70a9c35003

# Diff at Fri, 02 Oct 2026 13:29:44 GMT:

- id: 104a582f
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@11a44108bd8b596f3d406b83540ae9f7826e9817 block: 1790600976
- current timestamp: 1790947397

## Description

Governance has added a pause guardian and emergency guardian logic. Both could pause batch commit/verify/execute and withdrawals (Pause Guardian for 2h-24h with 24h cooldown, Emergency Guardian for 24h-72h with 7d cooldown). They are currently set to 0x adderess. Governor could always lift the pause.

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x41c035cf563a98a2dd11b60eb884c9bdc6c8db0b6edd02e2fa546f5711cfea4d"
+        "0x2342f78a8cb132fb471dd913415e6f66e931c65f6daf8455b37b341c722bf51f"
      values.$implementation.0:
-        "eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E"
+        "eth:0xE16c893252616dD49913969f145e733b96a3E5A7"
      values.$implementation.1:
-        "eth:0x1b2Fd2341cdC9d4F00CE5488A0db172d8C8a98E4"
+        "eth:0xE1A19e35320218E41526ad619cf55985cfF20810"
      values.additionalZkLighter:
-        "eth:0x1b2Fd2341cdC9d4F00CE5488A0db172d8C8a98E4"
+        "eth:0xE1A19e35320218E41526ad619cf55985cfF20810"
      values.getTarget:
-        "eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E"
+        "eth:0xE16c893252616dD49913969f145e733b96a3E5A7"
      implementationNames.eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E:
-        "ZkLighter"
      implementationNames.eth:0x1b2Fd2341cdC9d4F00CE5488A0db172d8C8a98E4:
-        "AdditionalZkLighter"
      implementationNames.eth:0xE16c893252616dD49913969f145e733b96a3E5A7:
+        "ZkLighter"
      implementationNames.eth:0xE1A19e35320218E41526ad619cf55985cfF20810:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        72
+        74
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "manage validators, update the address that manages the insurance fund, update the treasury address that collects fees from markets, add and update markets and assets."
+        "manage validators, update the address that manages the insurance fund, update the treasury address that collects fees from markets, add and update markets and assets, appoint the Pause and Emergency Guardians and lift their pauses early."
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/GovernancePausable] {
    +++ description: Manages the list of validators, the network governor and the emergency pause guardians.
      template:
-        "lighter/Governance"
+        "lighter/GovernancePausable"
      sourceHashes.1:
-        "0x0033a032557a6a464645acc1901ac15e72d841e4d56cc8b94c64a55cae92b122"
+        "0x87a6efe7d369db405cf65a6d33bb772aae12a632406fb4533c845a4b4a2e8869"
      description:
-        "Manages the list of validators and the network governor."
+        "Manages the list of validators, the network governor and the emergency pause guardians."
      values.$implementation:
-        "eth:0x46D3C0c01D5DAae4FE8e3f54f32901d9Fbde1f08"
+        "eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43"
      values.getTarget:
-        "eth:0x46D3C0c01D5DAae4FE8e3f54f32901d9Fbde1f08"
+        "eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43"
      values.MAX_DEPOSIT_AMOUNT:
-        1000000000000000
      values.MAX_EXCHANGE_USDC_AMOUNT:
-        "1152921504606846975"
      values.MAX_MARKET_INDEX:
-        254
      values.MAX_POSITION_AMOUNT:
-        "72057594037927935"
      values.MAX_POSITION_QUOTE_AMOUNT:
-        "72057594037927935"
      values.MIN_ORDER_BASE_AMOUNT:
-        1
      values.PRIORITY_EXPIRATION:
-        1555200
+        1209600
      values.EMERGENCY_GUARDIAN_COOLDOWN:
+        604800
      values.EMERGENCY_GUARDIAN_MAX_DURATION:
+        259200
      values.EMERGENCY_GUARDIAN_MIN_DURATION:
+        86400
+++ description: Can halt batch processing and withdrawals for up to 72h, with a 7d cooldown between pauses.
+++ severity: HIGH
      values.emergencyGuardian:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: True while an Emergency Guardian pause is active (batch processing and withdrawals halted).
+++ severity: HIGH
      values.emergencyGuardianPaused:
+        false
      values.emergencyGuardianState:
+        {"startedAt":0,"expiresAt":0,"cooldownEndsAt":0}
      values.MAX_ASSET_INDEX:
+        62
      values.MAX_BATCH_DEPOSIT_LENGTH:
+        1000
      values.MAX_DEPOSIT_CAP_TICKS:
+        "1152921504606846975"
      values.MAX_ORDER_QUOTE_AMOUNT:
+        281474976710655
      values.MAX_PERPS_MARKET_INDEX:
+        254
      values.MAX_POOL_SHARES_TO_MINT_OR_BURN:
+        "1152921504606846975"
      values.MAX_PUBLIC_MARKET_INDEX:
+        281474976710655
      values.MAX_SPOT_MARKET_INDEX:
+        4094
      values.MAX_STAKING_SHARES_TO_MINT_OR_BURN:
+        "1152921504606846975"
      values.MAX_TICK_SIZE:
+        "340282366920938463463374607431768211455"
      values.MIN_ASSET_INDEX:
+        1
      values.MIN_POOL_SHARES_TO_MINT_OR_BURN:
+        1
      values.MIN_SPOT_MARKET_INDEX:
+        2048
      values.MIN_STAKING_SHARES_TO_MINT_OR_BURN:
+        1
      values.NATIVE_ASSET_INDEX:
+        1
      values.NIL_PUBLIC_MARKET_INDEX:
+        255
      values.PAUSE_GUARDIAN_COOLDOWN:
+        86400
      values.PAUSE_GUARDIAN_MAX_DURATION:
+        86400
      values.PAUSE_GUARDIAN_MIN_DURATION:
+        7200
+++ description: Can halt batch processing and withdrawals for up to 24h, with a 24h cooldown between pauses.
+++ severity: HIGH
      values.pauseGuardian:
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: True while a Pause Guardian pause is active (batch processing and withdrawals halted).
+++ severity: HIGH
      values.pauseGuardianPaused:
+        false
      values.pauseGuardianState:
+        {"startedAt":0,"expiresAt":0,"cooldownEndsAt":0}
      values.USDC_ASSET_INDEX:
+        3
      implementationNames.eth:0x46D3C0c01D5DAae4FE8e3f54f32901d9Fbde1f08:
-        "Governance"
      implementationNames.eth:0xE935fa009Ae2F913A26B4411a901ECF6dBAb6D43:
+        "Governance"
      fieldMeta:
+        {"pauseGuardian":{"severity":"HIGH","description":"Can halt batch processing and withdrawals for up to 24h, with a 24h cooldown between pauses."},"emergencyGuardian":{"severity":"HIGH","description":"Can halt batch processing and withdrawals for up to 72h, with a 7d cooldown between pauses."},"pauseGuardianPaused":{"severity":"HIGH","description":"True while a Pause Guardian pause is active (batch processing and withdrawals halted)."},"emergencyGuardianPaused":{"severity":"HIGH","description":"True while an Emergency Guardian pause is active (batch processing and withdrawals halted)."}}
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xead67b34c39541947e19fe58d5e31758b4495fe958df8ee8580885c8db169ed5"
+        "0x4dc54ffb4008a4ca0179446fed46565fbd602cc3963270f555f70ed93eea7cbe"
      values.$implementation:
-        "eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046"
+        "eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11"
      values.getTarget:
-        "eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046"
+        "eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11"
      implementationNames.eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046:
-        "ZkLighterVerifier"
      implementationNames.eth:0xc4c2067ece6e33e50a30087ec14096715e56aE11:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Governance/Governance.sol                      | 387 +++++++++++++++++++--
 .../Lighter/AdditionalZkLighter.2.sol              |  48 ++-
 .../Lighter/ZkLighter.1.sol                        |  73 +++-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |   8 +-
 4 files changed, 451 insertions(+), 65 deletions(-)
```

Generated with discovered.json: 0xaaaa6d8e75c52c9565b375f6a061af0caea4aa26

# Diff at Mon, 28 Sep 2026 13:34:29 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fbb62178514657dac087ecb2d9e8937daa7f4e31 block: 1789748170
- current timestamp: 1790600976

## Description

New verifier deployed, successfully reproduced from sources.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x2c7c54c7dbae18fe5dd08d3aa5ccf1890e97148735d1d4a7768fe8fe9a67d6a3"
+        "0x41c035cf563a98a2dd11b60eb884c9bdc6c8db0b6edd02e2fa546f5711cfea4d"
      values.$implementation.0:
-        "eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e"
+        "eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E"
      values.getTarget:
-        "eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e"
+        "eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E"
      implementationNames.eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e:
-        "ZkLighter"
      implementationNames.eth:0x6e1433585b320880f488D0A7c1d2077D43B6Ca4E:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      values.versionId:
-        71
+        72
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xb7e4318fc7163594c3382febfcafc104afdbd2e77905ca0c7b2d26c8ff527538"
+        "0xead67b34c39541947e19fe58d5e31758b4495fe958df8ee8580885c8db169ed5"
      values.$implementation:
-        "eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE"
+        "eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046"
      values.getTarget:
-        "eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE"
+        "eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046"
      implementationNames.eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE:
-        "ZkLighterVerifier"
      implementationNames.eth:0xd3E043d6E17Cb28d73BAa469Aa632411e1dE8046:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/ZkLighter.1.sol                        |  2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        | 44 +++++++++++-----------
 2 files changed, 23 insertions(+), 23 deletions(-)
```

Generated with discovered.json: 0x20fd044517bbca872098b919f708d6b5dd9a7bd9

# Diff at Wed, 23 Sep 2026 05:55:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1789748170
- current timestamp: 1789748170

## Description

Review ossification configuration at the main-branch discovery block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789748170 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      fieldMeta.verifier:
-        {"severity":"HIGH"}
      fieldMeta.desertVerifier:
-        {"severity":"HIGH"}
      fieldMeta.governance:
-        {"severity":"HIGH"}
      fieldMeta.desertMode.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      fieldMeta.getMaster:
-        {"severity":"HIGH"}
      fieldMeta.approvedUpgradeNoticePeriod:
+        {"severity":"HIGH","description":"Raw upgrade delay in seconds. It can be skipped by the security council."}
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      fieldMeta:
-        {"networkGovernor":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0xc231309ed793c81d4008f951d4d9204dd8fe7e54

# Diff at Fri, 18 Sep 2026 16:17:19 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@6eca6e945b1a287f385087f86e711c3126587332 block: 1789464683
- current timestamp: 1789748170

## Description

lighter: critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1789464683 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      fieldMeta.desertMode.description:
+        "One-way escape-hatch state: once activated (after an expired, uncensorable priority request), normal operation halts permanently and users exit via desert-mode proofs."
      fieldMeta.governance:
+        {"severity":"HIGH"}
      fieldMeta.stateRootUpgradeVerifier:
+        {"severity":"HIGH","description":"If set to a non-zero address, a governor can replace the current state root with any new one accompanied by a proof this verifier accepts (the pointer self-clears after one use)."}
      fieldMeta.treasury:
+        {"severity":"MEDIUM","description":"L1 address bound to the treasury account (accountIndex 0) that collects trading fees on L2."}
      fieldMeta.insuranceFundOperator:
+        {"severity":"MEDIUM","description":"L1 address bound to the insurance fund account that backstops trading losses on L2."}
      fieldMeta.assetConfigUSDC:
+        {"severity":"MEDIUM"}
      fieldMeta.assetConfigETH:
+        {"severity":"MEDIUM"}
      critical:
+        true
    }
```

```diff
    contract DesertVerifier (eth:0x866418061d4C1168e1c8E8f6facE79675395E008) [N/A] {
    +++ description: Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch).
      description:
+        "Verifies the zk proofs that let users exit their funds directly on L1 while the system is in desert mode (escape hatch)."
      critical:
+        true
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished.
      description:
-        "Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045."
+        "Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045. In practice every upgrade so far has been fast-tracked: the security council zeroes the notice period right before each upgrade is finished."
      fieldMeta.approvedUpgradeNoticePeriodFmt.description:
-        "upgrade delay, can be skipped by the 'securityCouncil' role."
+        "upgrade delay, can be skipped by the 'securityCouncil' role (and routinely is: it is zeroed shortly before each upgrade completes, then restored)."
      fieldMeta.approvedUpgradeNoticePeriodFmt.severity:
+        "HIGH"
      fieldMeta.managedContracts:
+        {"severity":"HIGH","description":"The proxies whose implementations this gatekeeper can upgrade."}
      critical:
+        true
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      critical:
+        true
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      critical:
+        true
    }
```

Generated with discovered.json: 0xbe4a7b2ddb095205c8ea74f1421316a1da286dbd

# Diff at Tue, 15 Sep 2026 09:44:24 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@24f869586e8e8385e009b6c9ee143df521270ecb block: 1789042027
- current timestamp: 1789464683

## Description

New verifier deployed (no sources published yet). Upgraded the main contract: https://disco.l2beat.com/diff/eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e/eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e. Added functionality to conveniently change pubkey for master account, minor refactoring.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0xb4dce2f15590894c57a91457428ad19b912efa03f6198f09e308f82518d33234"
+        "0x2c7c54c7dbae18fe5dd08d3aa5ccf1890e97148735d1d4a7768fe8fe9a67d6a3"
      values.$implementation.0:
-        "eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e"
+        "eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e"
      values.$implementation.1:
-        "eth:0xaA5e1aaa81a39F828248ffFeaDC77CcEC8eC3906"
+        "eth:0x1b2Fd2341cdC9d4F00CE5488A0db172d8C8a98E4"
      values.additionalZkLighter:
-        "eth:0xaA5e1aaa81a39F828248ffFeaDC77CcEC8eC3906"
+        "eth:0x1b2Fd2341cdC9d4F00CE5488A0db172d8C8a98E4"
      values.getTarget:
-        "eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e"
+        "eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e"
      values.MAX_PUBLIC_MARKET_INDEX:
+        281474976710655
      values.NIL_PUBLIC_MARKET_INDEX:
+        255
      implementationNames.eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e:
-        "ZkLighter"
      implementationNames.eth:0xaA5e1aaa81a39F828248ffFeaDC77CcEC8eC3906:
-        "AdditionalZkLighter"
      implementationNames.eth:0xb9B30C7Ac4eCBf756bc68D7b12c842E415A9cA8e:
+        "ZkLighter"
      implementationNames.eth:0x1b2Fd2341cdC9d4F00CE5488A0db172d8C8a98E4:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        69
+        71
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xd6bd16e71487e79b2b73fdcd4ac6274826c2eea864e60a68d0527898b6aa449e"
+        "0xb7e4318fc7163594c3382febfcafc104afdbd2e77905ca0c7b2d26c8ff527538"
      values.$implementation:
-        "eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A"
+        "eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE"
      values.getTarget:
-        "eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A"
+        "eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE"
      implementationNames.eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A:
-        "ZkLighterVerifier"
      implementationNames.eth:0x21B036c441C2E3aeD710526189Cd6F5b3151AfbE:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/AdditionalZkLighter.2.sol              | 62 +++++++++++--------
 .../Lighter/ZkLighter.1.sol                        | 72 ++++++++++++----------
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |  8 +--
 3 files changed, 79 insertions(+), 63 deletions(-)
```

Generated with discovered.json: 0xaa52707e8c3be3c79db5869df938934f20f92ed9

# Diff at Thu, 10 Sep 2026 12:08:42 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f7783cd20948876b6d5829b7513d3f4c00170b8a block: 1788432281
- current timestamp: 1789042027

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        68
+        69
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x6a9f25dcb10a9155c210780fa3cb38f68ba814f2a1c593ce45855a2ad56d10b1"
+        "0xd6bd16e71487e79b2b73fdcd4ac6274826c2eea864e60a68d0527898b6aa449e"
      values.$implementation:
-        "eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C"
+        "eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A"
      values.getTarget:
-        "eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C"
+        "eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A"
      implementationNames.eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C:
-        "ZkLighterVerifier"
      implementationNames.eth:0x4E6505D3AE8Aa910e5d35557c76F567077622a6A:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x048f41ce81f16e49a2ebd4287ec80541f4bfdd33

# Diff at Thu, 03 Sep 2026 10:46:39 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@9f7b07492346f74d16743dd75dd367045293d930 block: 1787738123
- current timestamp: 1788432281

## Description

New verifier deployed (no sources published yet). Also, 7702 EOA delegation.

## Watched changes

```diff
    EOA  (eth:0x06eD0b0bD3A9e0C517B6cD7C8B851Cc1e8e1a90A) {
    +++ description: None
      proxyType:
-        "EOA"
+        "EIP7702 EOA"
      sourceHashes:
+        ["0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"]
      values:
+        {"$implementation":"eth:0x63c0c19a282a1B52b07dD5a65b58948A07DAE32B","delegationManager":"eth:0xdb9B1e94B5b69Df7e401DDbedE43491141047dB3","DOMAIN_VERSION":"1","eip712Domain":{"fields":"0x0f","name":"EIP7702StatelessDeleGator","version":"1","chainId":1,"verifyingContract":"eth:0x06eD0b0bD3A9e0C517B6cD7C8B851Cc1e8e1a90A","salt":"0x0000000000000000000000000000000000000000000000000000000000000000","extensions":[]},"entryPoint":"eth:0x0000000071727De22E5E9d8BAf0edAc6f37da032","getDeposit":0,"getDomainHash":"0x0d8be483cc5fa59dfb77bb3b3858ff01fb2ff458dc1e441e34f79ecc6c95858a","getNonce":0,"NAME":"EIP7702StatelessDeleGator","PACKED_USER_OP_TYPEHASH":"0xbc37962d8bd1d319c95199bdfda6d3f92baa8903a61b32d5f4ec1f4b36a3bc18","VERSION":"1.3.0"}
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        67
+        68
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x2bdf2a91d1eee5475a67f9eacc65aa114fe720836d91f4ec076ef9e1e19c9675"
+        "0x6a9f25dcb10a9155c210780fa3cb38f68ba814f2a1c593ce45855a2ad56d10b1"
      values.$implementation:
-        "eth:0xB1386c4266974D81256afB9908e104B00587112A"
+        "eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C"
      values.getTarget:
-        "eth:0xB1386c4266974D81256afB9908e104B00587112A"
+        "eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C"
      implementationNames.eth:0xB1386c4266974D81256afB9908e104B00587112A:
-        "ZkLighterVerifier"
      implementationNames.eth:0xA437933830d65a61F8Beaa7D4C65f424bBe90b4C:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                      | 9 ++++-----
 1 file changed, 4 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x9b2168889524b4adab2ef07d4899ff6a35ed6608

# Diff at Wed, 26 Aug 2026 09:56:58 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@00448b8c7fc6d3a3b8b155e386f5ffa195696a81 block: 1787570248
- current timestamp: 1787738123

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        66
+        67
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xb74e656664c529e0a1c04288f9e2e470923d276a463dcdb7e85e47c2c95336c8"
+        "0x2bdf2a91d1eee5475a67f9eacc65aa114fe720836d91f4ec076ef9e1e19c9675"
      values.$implementation:
-        "eth:0x9Ca512d2F131134972EB95515325F69812395332"
+        "eth:0xB1386c4266974D81256afB9908e104B00587112A"
      values.getTarget:
-        "eth:0x9Ca512d2F131134972EB95515325F69812395332"
+        "eth:0xB1386c4266974D81256afB9908e104B00587112A"
      implementationNames.eth:0x9Ca512d2F131134972EB95515325F69812395332:
-        "ZkLighterVerifier"
      implementationNames.eth:0xB1386c4266974D81256afB9908e104B00587112A:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x3a03bfae34aee447d1cf23f1429df1acf946a8cb

# Diff at Mon, 24 Aug 2026 11:19:02 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2a46bd4322e5006deef913ce76a8462980544454 block: 1787230600
- current timestamp: 1787570248

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        64
+        66
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x3bf884449870657809fb4cf5310746aa4313a80425fbc69bfc45706017c63607"
+        "0xb74e656664c529e0a1c04288f9e2e470923d276a463dcdb7e85e47c2c95336c8"
      values.$implementation:
-        "eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1"
+        "eth:0x9Ca512d2F131134972EB95515325F69812395332"
      values.getTarget:
-        "eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1"
+        "eth:0x9Ca512d2F131134972EB95515325F69812395332"
      implementationNames.eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1:
-        "ZkLighterVerifier"
      implementationNames.eth:0x9Ca512d2F131134972EB95515325F69812395332:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x809e6b2b75c50f63cf22dc848187963a797bbdfe

# Diff at Thu, 20 Aug 2026 12:57:43 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@00219f808cbf3466c6d2af96ddc96440efc3714c block: 1786360025
- current timestamp: 1787230600

## Description

Registered 3 new tokens: tether gold, S&P 500 tracker and QQQ tracker.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.registeredAssets.9:
+        {"assetIndex":11,"tokenAddress":"eth:0x68749665FF8D2d112Fa859AA293F07A622782F38"}
      values.registeredAssets.10:
+        {"assetIndex":12,"tokenAddress":"eth:0xE43A5b52e317dC57770ba96BcD33C2bd5dC97c5C"}
      values.registeredAssets.11:
+        {"assetIndex":13,"tokenAddress":"eth:0x227fF9D1a9931db2585a45c41fC84e3b3f48B37b"}
    }
```

Generated with discovered.json: 0x7ad0edd5a16bd029274886e4282da0dc8b713581

# Diff at Mon, 10 Aug 2026 11:16:21 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@352ff1eba99519e3c6090fccec5796e0475edcfa block: 1784884362
- current timestamp: 1786360025

## Description

Lighter contract upgraded: https://disco.l2beat.com/diff/eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483/eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e (added `PricedOnly` asset margin mode).

New verifier deployed (not reproduced yet).

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x2aaf3cdbc91592727e3f6f6f3573ad53f66468cc60ebb85d8a6b1997bd7e6ab4"
+        "0xb4dce2f15590894c57a91457428ad19b912efa03f6198f09e308f82518d33234"
      values.$implementation.0:
-        "eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483"
+        "eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e"
      values.$implementation.1:
-        "eth:0xaeC5dbA7C62482AAba4D330788366De60db16367"
+        "eth:0xaA5e1aaa81a39F828248ffFeaDC77CcEC8eC3906"
      values.additionalZkLighter:
-        "eth:0xaeC5dbA7C62482AAba4D330788366De60db16367"
+        "eth:0xaA5e1aaa81a39F828248ffFeaDC77CcEC8eC3906"
      values.getTarget:
-        "eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483"
+        "eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e"
      implementationNames.eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483:
-        "ZkLighter"
      implementationNames.eth:0xaeC5dbA7C62482AAba4D330788366De60db16367:
-        "AdditionalZkLighter"
      implementationNames.eth:0x8D692294a4824d868e35B3CEcd734aCf41B2342e:
+        "ZkLighter"
      implementationNames.eth:0xaA5e1aaa81a39F828248ffFeaDC77CcEC8eC3906:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        63
+        64
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xd76aeba5f144bc4e6d5d35dca28a475b8e6788929b0f250d000781bc2be56932"
+        "0x3bf884449870657809fb4cf5310746aa4313a80425fbc69bfc45706017c63607"
      values.$implementation:
-        "eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa"
+        "eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1"
      values.getTarget:
-        "eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa"
+        "eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1"
      implementationNames.eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa:
-        "ZkLighterVerifier"
      implementationNames.eth:0xf7b964eD0C05a7aA12fdC54865295531C9D2AEC1:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/AdditionalZkLighter.2.sol                          |  8 +++++---
 .../{.flat@1784884362 => .flat}/Lighter/ZkLighter.1.sol        | 10 ++++++----
 .../ZkLighterVerifier/ZkLighterVerifier.sol                    |  8 ++++----
 3 files changed, 15 insertions(+), 11 deletions(-)
```

Generated with discovered.json: 0xf2a5290b717edd45138b453699be42b0a39fb7f2

# Diff at Fri, 24 Jul 2026 09:14:52 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e4bae6c708e972febd09837213f50ce9cdf09201 block: 1784545026
- current timestamp: 1784884362

## Description

New lighter verifier deployed, regenerated from sources.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x77b8a3298ef7712fdc6678b0e692325e1c68dd049b035d9c515f030cc2384c79"
+        "0x2aaf3cdbc91592727e3f6f6f3573ad53f66468cc60ebb85d8a6b1997bd7e6ab4"
      values.$implementation.0:
-        "eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B"
+        "eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483"
      values.getTarget:
-        "eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B"
+        "eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483"
      implementationNames.eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B:
-        "ZkLighter"
      implementationNames.eth:0xE67606837D3d68a679B25B49b8abE5cB4B0Ae483:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        62
+        63
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xba3f35a68ac7f5eb875cf56eaf1e548eb868391c242a15a1726880db2c87b6ff"
+        "0xd76aeba5f144bc4e6d5d35dca28a475b8e6788929b0f250d000781bc2be56932"
      values.$implementation:
-        "eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428"
+        "eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa"
      values.getTarget:
-        "eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428"
+        "eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa"
      implementationNames.eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428:
-        "ZkLighterVerifier"
      implementationNames.eth:0xEd0a60EDaCd8c9B1221d2D9F753b6dF09Ea3baaa:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../lighter/{.flat@1784545026 => .flat}/Lighter/ZkLighter.1.sol   | 2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 2 files changed, 5 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x14e2f3ee5c3bd373121b3ee06a81582fc30316c5

# Diff at Mon, 20 Jul 2026 11:38:25 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7377ac7e3e345e802eb1ede5f0ed37baf517c024 block: 1783940397
- current timestamp: 1784545026

## Description

Upgraded zk lighter contract (https://disco.l2beat.com/diff/eth:0x22F05515497ce8D78f3898088C474403Ac9C668f/eth:0xaeC5dbA7C62482AAba4D330788366De60db16367). Added `indexPriceDivider` param (idk what it means) and refactored error types in additional ZKLighter contract.

Also upgraded Lighter verifier and Desert verifier, their sources are not published yet.

## Watched changes

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0x2aDBd91742B64105a097bC37D20Ebbca9a496085) [N/A]
    +++ description: None
```

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0xea510c6fde95f555b31105692afec66f16fd2244264f4f3c1f8e553f3c14baf7"
+        "0x77b8a3298ef7712fdc6678b0e692325e1c68dd049b035d9c515f030cc2384c79"
      values.$implementation.0:
-        "eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008"
+        "eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B"
      values.$implementation.1:
-        "eth:0x22F05515497ce8D78f3898088C474403Ac9C668f"
+        "eth:0xaeC5dbA7C62482AAba4D330788366De60db16367"
      values.additionalZkLighter:
-        "eth:0x22F05515497ce8D78f3898088C474403Ac9C668f"
+        "eth:0xaeC5dbA7C62482AAba4D330788366De60db16367"
+++ severity: HIGH
      values.desertVerifier:
-        "eth:0x2aDBd91742B64105a097bC37D20Ebbca9a496085"
+        "eth:0x866418061d4C1168e1c8E8f6facE79675395E008"
      values.getTarget:
-        "eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008"
+        "eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B"
      implementationNames.eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008:
-        "ZkLighter"
      implementationNames.eth:0x22F05515497ce8D78f3898088C474403Ac9C668f:
-        "AdditionalZkLighter"
      implementationNames.eth:0x9397837Fa581F7f527E0f71a0CB53eb633bF0F1B:
+        "ZkLighter"
      implementationNames.eth:0xaeC5dbA7C62482AAba4D330788366De60db16367:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        61
+        62
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xc6a75d062341c148fcc61fdcbf5be6050555aeafba7ce8dd3cb3a5638c9d634a"
+        "0xba3f35a68ac7f5eb875cf56eaf1e548eb868391c242a15a1726880db2c87b6ff"
      values.$implementation:
-        "eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D"
+        "eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428"
      values.getTarget:
-        "eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D"
+        "eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428"
      implementationNames.eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D:
-        "ZkLighterVerifier"
      implementationNames.eth:0xd33EA7286196F5fdAB5C06e9E90844e61E586428:
+        "ZkLighterVerifier"
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0x866418061d4C1168e1c8E8f6facE79675395E008) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../{.flat@1783940397 => .flat}/DesertVerifier.sol |  8 ++--
 .../Lighter/AdditionalZkLighter.2.sol              | 50 ++++++++++-----------
 .../Lighter/ZkLighter.1.sol                        | 52 ++++++++++------------
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |  8 ++--
 4 files changed, 55 insertions(+), 63 deletions(-)
```

Generated with discovered.json: 0x49419907df90d2b7672928f08eaca3077b6ccb05

# Diff at Mon, 13 Jul 2026 11:01:35 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@217e694bd321092d3ecc9f3d50e8788555454f01 block: 1780580402
- current timestamp: 1783940397

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        60
+        61
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x2cd881cfae823474fa05eed998178949d59cb45e2c799c860d06a546ac43ec67"
+        "0xc6a75d062341c148fcc61fdcbf5be6050555aeafba7ce8dd3cb3a5638c9d634a"
      values.$implementation:
-        "eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6"
+        "eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D"
      values.getTarget:
-        "eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6"
+        "eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D"
      implementationNames.eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6:
-        "ZkLighterVerifier"
      implementationNames.eth:0x52277Bc0f0cd1C2f64Aa20Edd7d535d67780640D:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0xc68a998337b513b44c1957e99f0d582a11608014

# Diff at Thu, 04 Jun 2026 13:41:37 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b3061d13527867199a7f8470f738f778234b8a4e block: 1779101278
- current timestamp: 1780580402

## Description

New zk lighter verifier deployed, successfully reproduced from sources.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0xcd208d248bde92753c9b72b60864c4e7985f46c4b2c5a6fcead7552029b7e8b8"
+        "0xea510c6fde95f555b31105692afec66f16fd2244264f4f3c1f8e553f3c14baf7"
      values.$implementation.0:
-        "eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C"
+        "eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008"
      values.getTarget:
-        "eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C"
+        "eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008"
      implementationNames.eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C:
-        "ZkLighter"
      implementationNames.eth:0x831EF69BaB8AF8B1037a4961B8d0674b124E7008:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        58
+        60
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xc5b23d2a9631b15ef2c834426594aba91acd8cbe91587ada60318431d4feb357"
+        "0x2cd881cfae823474fa05eed998178949d59cb45e2c799c860d06a546ac43ec67"
      values.$implementation:
-        "eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68"
+        "eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6"
      values.getTarget:
-        "eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68"
+        "eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6"
      implementationNames.eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68:
-        "ZkLighterVerifier"
      implementationNames.eth:0xAa0b5b65890162C5C96D82F088822247EC5Df5D6:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../lighter/{.flat@1779101278 => .flat}/Lighter/ZkLighter.1.sol   | 2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 2 files changed, 5 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x59098d0838f0d4f10fce3f99dcf83b4fc8319a8b

# Diff at Mon, 18 May 2026 11:25:30 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@81908b566e918425ebf298c08aed66029316c1ad block: 1778579977
- current timestamp: 1779101278

## Description

Small upgrade of the lighter rollup contract: https://disco.l2beat.com/diff/eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C/eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C, it refactors `performDesert` function. 

Also new lighter verifier and desert verifier deployed, succesfully regenerated from the sources.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x9569dcd94342470829bda3bb0fd36074a965e17d37bedd39697db12f774365e1"
+        "0xcd208d248bde92753c9b72b60864c4e7985f46c4b2c5a6fcead7552029b7e8b8"
      values.$implementation.0:
-        "eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C"
+        "eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C"
+++ severity: HIGH
      values.desertVerifier:
-        "eth:0xd4460475F00307845082d3a146f36661354FBc67"
+        "eth:0x2aDBd91742B64105a097bC37D20Ebbca9a496085"
      values.getTarget:
-        "eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C"
+        "eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C"
      implementationNames.eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C:
-        "ZkLighter"
      implementationNames.eth:0xc4F38883af6d07D826A20A581cB21fFc2a58009C:
+        "ZkLighter"
    }
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0xD80037fade5d25b9c8B23e5c43bB0577C165Dcf9"
      values.$members.1:
+        "eth:0xb08564C7fc68C3Ab1cD81300C8Ad150e04411F85"
      values.$members.1:
-        "eth:0x037C8e6aF4AEB15A597FC3C2a6F1B30B4b0Ae2B1"
      values.$threshold:
-        3
+        4
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "4 of 7 (57%)"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        56
+        58
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x01d2d0bcda8de284060e58013910fa6454b5a8fd3d146e173364e231f0cf04e0"
+        "0xc5b23d2a9631b15ef2c834426594aba91acd8cbe91587ada60318431d4feb357"
      values.$implementation:
-        "eth:0x21c7480b72c47fe93102BE5B865d18b770338098"
+        "eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68"
      values.getTarget:
-        "eth:0x21c7480b72c47fe93102BE5B865d18b770338098"
+        "eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68"
      implementationNames.eth:0x21c7480b72c47fe93102BE5B865d18b770338098:
-        "ZkLighterVerifier"
      implementationNames.eth:0xaa76aC5cC406037be638d483d8c1daF2AFDC1A68:
+        "ZkLighterVerifier"
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0xd4460475F00307845082d3a146f36661354FBc67) [lighter/DesertVerifier]
    +++ description: ZK verifier used to verify forced exits during desert mode.
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0x2aDBd91742B64105a097bC37D20Ebbca9a496085) [N/A]
    +++ description: None
```

## Source code changes

```diff
.../{.flat@1778579977 => .flat}/DesertVerifier.sol | 473 ++++++++++-----------
 .../Lighter/ZkLighter.1.sol                        |  59 ++-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |   8 +-
 3 files changed, 262 insertions(+), 278 deletions(-)
```

Generated with discovered.json: 0x9a0ec9edf50f0ec821971ac3536f1f0164e2e91c

# Diff at Tue, 12 May 2026 10:02:05 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6e08a4d47318721a3851fee0bc0991367ebd1fb4 block: 1777891445
- current timestamp: 1778579977

## Description

New verifier deployed (no sources published yet). Also, rotated two multisig members for upgrade master MS.

Config: use the new flattener implementation


## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        54
+        56
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x2994d343b6b17EC23E9E4a08082184Fd43F763a3"
      values.$members.1:
-        "eth:0x89f550Fce5c191b34AF95671c28bCF6CCDF1203a"
      values.$members.2:
-        "eth:0x6d340Dd53b89b1f0bD94b473227612427125Bc8D"
+        "eth:0xa0B3781B830DF57B1f018C434c58551c2Fc6b3Af"
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x5bee4c4522233c699516029292bf16813f3dea03e484fe718e479ac2ace77653"
+        "0x01d2d0bcda8de284060e58013910fa6454b5a8fd3d146e173364e231f0cf04e0"
      values.$implementation:
-        "eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82"
+        "eth:0x21c7480b72c47fe93102BE5B865d18b770338098"
      values.getTarget:
-        "eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82"
+        "eth:0x21c7480b72c47fe93102BE5B865d18b770338098"
      implementationNames.eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82:
-        "ZkLighterVerifier"
      implementationNames.eth:0x21c7480b72c47fe93102BE5B865d18b770338098:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891445 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) [lighter/ZkLighterWithSpot] {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.0:
-        "0xc3b09aa3d8c5332715cea375895325cd01f6a04b61f1a1c885d73502955c6460"
+        "0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6"
      sourceHashes.1:
-        "0xc3634a3489804f8dab544a9e3a5e4dd76fd81bfe5bbe3f69c88caf99c672e30f"
+        "0x9569dcd94342470829bda3bb0fd36074a965e17d37bedd39697db12f774365e1"
    }
```

```diff
    contract Safe (eth:0x3dD7c834EAa70c98e1C224808a3c62163b344daE) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) [lighter/UpgradeGatekeeper] {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      sourceHashes.0:
-        "0xf2bfc82ef31f512666c7b406fef29855df438601bbba758fb91bef2837a76c26"
+        "0x897bcb49a87330dfd6cf64b3848b2ecf503f7720b70c8c08b942741f952d681d"
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Safe (eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) [lighter/Governance] {
    +++ description: Manages the list of validators and the network governor.
      sourceHashes.0:
-        "0xc3b09aa3d8c5332715cea375895325cd01f6a04b61f1a1c885d73502955c6460"
+        "0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6"
      sourceHashes.1:
-        "0xf6cff14a43f325bcc62514ffd204ebdd7d556d2b7d8111003a5d5809859f2223"
+        "0x0033a032557a6a464645acc1901ac15e72d841e4d56cc8b94c64a55cae92b122"
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) [lighter/ZkLighterVerifier] {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.0:
-        "0xc3b09aa3d8c5332715cea375895325cd01f6a04b61f1a1c885d73502955c6460"
+        "0x317a8c60bf36af0b293fad7aaf9ae5d178a0c2ea316b493b5c8b962d4daea6f6"
    }
```

Generated with discovered.json: 0x5e689c2f9a6db33c6454095b48c2f234ae17f616

# Diff at Tue, 05 May 2026 10:22:21 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1777891445
- current timestamp: 1777891445

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777891445 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract Safe (eth:0x3dD7c834EAa70c98e1C224808a3c62163b344daE) {
    +++ description: None
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) {
    +++ description: None
      deployerAddress:
+        "eth:0x06eD0b0bD3A9e0C517B6cD7C8B851Cc1e8e1a90A"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) {
    +++ description: None
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract Safe (eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310) {
    +++ description: None
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) {
    +++ description: Manages the list of validators and the network governor.
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract DesertVerifier (eth:0xd4460475F00307845082d3a146f36661354FBc67) {
    +++ description: ZK verifier used to verify forced exits during desert mode.
      deployerAddress:
+        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

Generated with discovered.json: 0x2bba4148ad15dc9828c6acae49b4c5363929b108

# Diff at Mon, 04 May 2026 10:46:43 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@49e04c9893b7bab5ccd06ae4d7a23fa1d10918a8 block: 1777298658
- current timestamp: 1777891445

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        53
+        54
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x75000ee054e0747281836448e78e3cd5bf503d1f6a9e49a7e7ce4d7386542c8d"
+        "0x5bee4c4522233c699516029292bf16813f3dea03e484fe718e479ac2ace77653"
      values.$implementation:
-        "eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2"
+        "eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82"
      values.getTarget:
-        "eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2"
+        "eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82"
      implementationNames.eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2:
-        "ZkLighterVerifier"
      implementationNames.eth:0x01E5D9B6Db77FAA52Fc4Db1299A0163e5DaF5F82:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x77c538ca9bec61d4ab235a353a6bc2af438c8793

# Diff at Mon, 27 Apr 2026 14:25:37 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@69e1ffc0f6a844a7112dfb14a6042b7d790771c0 block: 1776697693
- current timestamp: 1777298658

## Description

Upgraded the main Rollup contract: https://disco.l2beat.com/diff/eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8/eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C. Main changes:

- Removed events when creating or updating assets on L2, so this data is removed from disco.
- Expanded registerAsset with new parameters `_priceDecimals`, `loanToValue`, `liquidationThreshold`, `liquidationFactor`, and `liquidationFee` to move to a more collateral-oriented design.
- Some code refactor like additional sanity checks on pubkey and moving asset validation logic into a separate function.

Also upgraded the verifier, sources are not published.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x9196f787ee56fceda2cb5edc19619ee00a4261076f58a5096729585a79c5c474"
+        "0xc3634a3489804f8dab544a9e3a5e4dd76fd81bfe5bbe3f69c88caf99c672e30f"
      values.$implementation.0:
-        "eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8"
+        "eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C"
      values.$implementation.1:
-        "eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936"
+        "eth:0x22F05515497ce8D78f3898088C474403Ac9C668f"
      values.additionalZkLighter:
-        "eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936"
+        "eth:0x22F05515497ce8D78f3898088C474403Ac9C668f"
      values.getTarget:
-        "eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8"
+        "eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C"
      values.MIN_ORDER_BASE_AMOUNT:
-        1
      values.NIL_ORDER_BASE_AMOUNT:
-        0
      implementationNames.eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8:
-        "ZkLighter"
      implementationNames.eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936:
-        "AdditionalZkLighter"
      implementationNames.eth:0x13d4Ed7Db9d2cF73C7A45bfA6e23aa9742e8598C:
+        "ZkLighter"
      implementationNames.eth:0x22F05515497ce8D78f3898088C474403Ac9C668f:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        49
+        53
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x04265b02f2d070121154f7b50d4de98012a3d8647ca41f78f926e9150b4799cd"
+        "0x75000ee054e0747281836448e78e3cd5bf503d1f6a9e49a7e7ce4d7386542c8d"
      values.$implementation:
-        "eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f"
+        "eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2"
      values.getTarget:
-        "eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f"
+        "eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2"
      implementationNames.eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f:
-        "ZkLighterVerifier"
      implementationNames.eth:0xD76E5C5507C56D721BB9cE6601DCd379d09AFaD2:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/AdditionalZkLighter.2.sol              | 267 ++++++++++---------
 .../Lighter/ZkLighter.1.sol                        | 290 ++++++++++++---------
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |   8 +-
 3 files changed, 314 insertions(+), 251 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1776697693 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.l2AssetConfigUpdates:
-        [[2,1,100000000,0]]
      values.l2AssetRegistrations:
-        ["0x4c49540000000000000000000000000000000000000000000000000000000000","0x4c494e4b00000000000000000000000000000000000000000000000000000000","0x554e490000000000000000000000000000000000000000000000000000000000","0x4141564500000000000000000000000000000000000000000000000000000000","0x534b590000000000000000000000000000000000000000000000000000000000","0x4c444f0000000000000000000000000000000000000000000000000000000000","0x415a544543000000000000000000000000000000000000000000000000000000"]
    }
```

Generated with discovered.json: 0x95a2cacf2964761bbb29495d5cb45a4931d8ba7b

# Diff at Mon, 20 Apr 2026 15:17:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@d9425d72430f52ecfaaa73cd408cc555f17ba016 block: 1776166144
- current timestamp: 1776697693

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        48
+        49
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xb37ab5d07d1186585f404614e3eb5043657d1065a63e3d6c4d148dfe380e4e0e"
+        "0x04265b02f2d070121154f7b50d4de98012a3d8647ca41f78f926e9150b4799cd"
      values.$implementation:
-        "eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4"
+        "eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f"
      values.getTarget:
-        "eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4"
+        "eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f"
      implementationNames.eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4:
-        "ZkLighterVerifier"
      implementationNames.eth:0x7B2cAc7b45E87d0392ACCf7c88764b7d2288938f:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x59d8ddbc024ac96e4b8ff3266dadc5200d5ed6d4

# Diff at Tue, 14 Apr 2026 11:31:36 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@cab23b784a70bbaea251f1f4559cea26a4d51f77 block: 1774881277
- current timestamp: 1776166144

## Description

New verifier deployed (no sources published yet).

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        47
+        48
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x5e3d7b6d29089561516de79ebfb16ec22a67f997f4b1b656f9ba7c4caec453d7"
+        "0xb37ab5d07d1186585f404614e3eb5043657d1065a63e3d6c4d148dfe380e4e0e"
      values.$implementation:
-        "eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825"
+        "eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4"
      values.getTarget:
-        "eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825"
+        "eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4"
      implementationNames.eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825:
-        "ZkLighterVerifier"
      implementationNames.eth:0xC8A6CCec3f41dF6a80905030251c39A6b434f0b4:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0xdc15817399e0dd691dbba44daabf025c72233b70

# Diff at Mon, 30 Mar 2026 14:47:07 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b5657976f9d454d5888a0b417a0c3fc9c8226d31 block: 1773307725
- current timestamp: 1774881277

## Description

Lighter verifier upgraded.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        45
+        47
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x4b84ec2617ebb82301e3dd281aa9b96b8b0d157cc7d8b3d6232bdcc01f2592ad"
+        "0x5e3d7b6d29089561516de79ebfb16ec22a67f997f4b1b656f9ba7c4caec453d7"
      values.$implementation:
-        "eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8"
+        "eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825"
      values.getTarget:
-        "eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8"
+        "eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825"
      implementationNames.eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8:
-        "ZkLighterVerifier"
      implementationNames.eth:0xb20De28D78b63bc0c94eef89Db53F6338af17825:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x372aa3fa417269196cc35e9aeadef96db8e2a0fc

# Diff at Thu, 12 Mar 2026 09:32:03 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@772f8119f304c646a4ace93e541cc34a088c72e3 block: 1773058103
- current timestamp: 1773307725

## Description

Upgraded Lighter verifier, sources are still not published.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        44
+        45
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xab9b5214c22d0889b51440a32845c66a27fb098824650b1525ac6dd4d5364f10"
+        "0x4b84ec2617ebb82301e3dd281aa9b96b8b0d157cc7d8b3d6232bdcc01f2592ad"
      values.$implementation:
-        "eth:0x5D36a933de9A89550f6b1cDB561861c615199944"
+        "eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8"
      values.getTarget:
-        "eth:0x5D36a933de9A89550f6b1cDB561861c615199944"
+        "eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8"
      implementationNames.eth:0x5D36a933de9A89550f6b1cDB561861c615199944:
-        "ZkLighterVerifier"
      implementationNames.eth:0x840b49E7d53699C7eC4333ffFe27Dc679B171Db8:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x379b994f75a4efc01e3939b62c3d50d7ffd7b35c

# Diff at Mon, 09 Mar 2026 12:22:10 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a89b6514caa7e0ef47b3b67a9f8ec554a3153e08 block: 1771850198
- current timestamp: 1773058103

## Description

Refactored taker and maker fee handling on the rollup contract: diff on ZkLighter https://disco.l2beat.com/diff/eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408/eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8, diff on AdditionalZkLighter: https://disco.l2beat.com/diff/eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9/eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936.

Updated the verifier, sources are not yet published.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0xb28249d5dff85a357d4365eb463ef3eb2778445cefe5c663c7966dce55b8c2a0"
+        "0x9196f787ee56fceda2cb5edc19619ee00a4261076f58a5096729585a79c5c474"
      values.$implementation.0:
-        "eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408"
+        "eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8"
      values.$implementation.1:
-        "eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9"
+        "eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936"
      values.additionalZkLighter:
-        "eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9"
+        "eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936"
      values.getTarget:
-        "eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408"
+        "eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8"
      implementationNames.eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408:
-        "ZkLighter"
      implementationNames.eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9:
-        "AdditionalZkLighter"
      implementationNames.eth:0xE315CbEDc21c5beC186bF478D899e91A604a6bC8:
+        "ZkLighter"
      implementationNames.eth:0x84E480C589e715D0CE7de004b1EEA69f8D714936:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        43
+        44
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x70c219a599bf68fee16b4e1d51e5613de77271898f7debaf4775315e10517ee4"
+        "0xab9b5214c22d0889b51440a32845c66a27fb098824650b1525ac6dd4d5364f10"
      values.$implementation:
-        "eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616"
+        "eth:0x5D36a933de9A89550f6b1cDB561861c615199944"
      values.getTarget:
-        "eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616"
+        "eth:0x5D36a933de9A89550f6b1cDB561861c615199944"
      implementationNames.eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616:
-        "ZkLighterVerifier"
      implementationNames.eth:0x5D36a933de9A89550f6b1cDB561861c615199944:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/AdditionalZkLighter.2.sol              | 27 +++++++++++++++++-----
 .../Lighter/ZkLighter.1.sol                        | 14 ++++++++---
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |  8 +++----
 3 files changed, 36 insertions(+), 13 deletions(-)
```

Generated with discovered.json: 0xc57e8194aff0d2c821abaf01f29905676fec4080

# Diff at Mon, 23 Feb 2026 12:39:26 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@20ede1de11e17f656c261821f0f270c0c75e5be0 block: 1771336788
- current timestamp: 1771850198

## Description

Updated zk verifier. The changes are in this commit: https://github.com/elliottech/lighter-prover/commit/dd7d2182f7d9ec29ca452f410a5ffb1f3dc13925.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        42
+        43
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x85e6398edfbc4cbd9f9a869520badf263bc93a16d3e5d72dcbe7e55d5f479781"
+        "0x70c219a599bf68fee16b4e1d51e5613de77271898f7debaf4775315e10517ee4"
      values.$implementation:
-        "eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5"
+        "eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616"
      values.getTarget:
-        "eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5"
+        "eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616"
      implementationNames.eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5:
-        "ZkLighterVerifier"
      implementationNames.eth:0xa271Df8660A318F155A31e64d0529ed85C2d1616:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x2799814c4f7261c4cef78afec00447fd5492a066

# Diff at Tue, 17 Feb 2026 14:00:52 GMT:

- author: vincfurc (<vincfurc@users.noreply.github.com>)
- comparing to: main@cc34830d90879dfb3c1a643a051dc1967f4700a5 block: 1770975901
- current timestamp: 1771336788

## Description

Updated ZK circuits and verifier. Main rollup contract has only 1 line diff in init params commitment:
https://disco.l2beat.com/diff/eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878/eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408.

ZkLighterVerifier updated with new verification keys (VK_QL_COM and VK_QK_COM):
https://disco.l2beat.com/diff/eth:0xC5d17b2ae295F81209410B00a791720660efc706/eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x4a50bcb82038f6198f88207da255045d7547680f7a48c66d23055539b0481a94"
+        "0xb28249d5dff85a357d4365eb463ef3eb2778445cefe5c663c7966dce55b8c2a0"
      values.$implementation.0:
-        "eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878"
+        "eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408"
      values.getTarget:
-        "eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878"
+        "eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408"
      implementationNames.eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878:
-        "ZkLighter"
      implementationNames.eth:0xdC2877f6C162991B47fC5f7Cc50F85c084B9B408:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        41
+        42
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x416b91076dec996ebb7ab201896a76509106ed06864f1e84a468a897241040c8"
+        "0x85e6398edfbc4cbd9f9a869520badf263bc93a16d3e5d72dcbe7e55d5f479781"
      values.$implementation:
-        "eth:0xC5d17b2ae295F81209410B00a791720660efc706"
+        "eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5"
      values.getTarget:
-        "eth:0xC5d17b2ae295F81209410B00a791720660efc706"
+        "eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5"
      implementationNames.eth:0xC5d17b2ae295F81209410B00a791720660efc706:
-        "ZkLighterVerifier"
      implementationNames.eth:0xae6961882D8Ad8d1d6840228CCca471ffffd5EA5:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../lighter/{.flat@1770975901 => .flat}/Lighter/ZkLighter.1.sol   | 2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 2 files changed, 5 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x4d2c039a81c63a5ed6b730f9a9208aac914925b2

# Diff at Fri, 13 Feb 2026 09:55:35 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@76c91db634aafdce14aca08d74e9d04bb256d971 block: 1769695256
- current timestamp: 1770975901

## Description

Upgraded zk circuits and the verifier, probably to allow unified collateral for spot and perps: https://x.com/Lighter_xyz/status/2022098082419085536. Main rollup contract has only 1 line diff in init params commitment: 
https://disco.l2beat.com/diff/eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb/eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878. Also added AZTEC token for spot and perps.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x6811045a7db4a2039e15ce02aad40f93a195abf3b68a900d217df71c7ab37294"
+        "0x4a50bcb82038f6198f88207da255045d7547680f7a48c66d23055539b0481a94"
      values.$implementation.0:
-        "eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb"
+        "eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878"
      values.getTarget:
-        "eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb"
+        "eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878"
      values.l2AssetRegistrations.6:
+        "0x415a544543000000000000000000000000000000000000000000000000000000"
      values.registeredAssets.8:
+        {"assetIndex":10,"tokenAddress":"eth:0xA27EC0006e59f245217Ff08CD52A7E8b169E62D2"}
      implementationNames.eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb:
-        "ZkLighter"
      implementationNames.eth:0x803bd6a0577c083c1EDe82Da455C8e69e697c878:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        40
+        41
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x57ba399070a3a90c1102fb18ab80843663d4f8d89d04de81a4269c20f966b8db"
+        "0x416b91076dec996ebb7ab201896a76509106ed06864f1e84a468a897241040c8"
      values.$implementation:
-        "eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7"
+        "eth:0xC5d17b2ae295F81209410B00a791720660efc706"
      values.getTarget:
-        "eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7"
+        "eth:0xC5d17b2ae295F81209410B00a791720660efc706"
      implementationNames.eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7:
-        "ZkLighterVerifier"
      implementationNames.eth:0xC5d17b2ae295F81209410B00a791720660efc706:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../lighter/{.flat@1769695256 => .flat}/Lighter/ZkLighter.1.sol   | 2 +-
 .../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 2 files changed, 5 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0x2e8428eaf25b87d841928a52b6994c53cfc58aae

# Diff at Thu, 29 Jan 2026 14:05:01 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@8ab8b3539ad858470e2faf1383cbd783a9c5cdc5 block: 1768992487
- current timestamp: 1769695256

## Description

Diff for Lighter implementation: https://disco.l2beat.com/diff/eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142/eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb, diff for additional lighter implementation: https://disco.l2beat.com/diff/eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d/eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9. 

Refactored some events, added only governance function `setSystemConfig` to set liquidityPoolCooldownPeriod and / or stakingPoolLockupPeriod.

Updated circuits and upgraded the verifier.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x016ec5f80bfe1e98a099c8e237105be90b1da112de262adc17dcec715a4ee173"
+        "0x6811045a7db4a2039e15ce02aad40f93a195abf3b68a900d217df71c7ab37294"
      values.$implementation.0:
-        "eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142"
+        "eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb"
      values.$implementation.1:
-        "eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d"
+        "eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9"
      values.additionalZkLighter:
-        "eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d"
+        "eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9"
      values.getTarget:
-        "eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142"
+        "eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb"
      values.MAX_STAKING_SHARES_TO_MINT_OR_BURN:
+        "1152921504606846975"
      values.MIN_STAKING_SHARES_TO_MINT_OR_BURN:
+        1
      implementationNames.eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142:
-        "ZkLighter"
      implementationNames.eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d:
-        "AdditionalZkLighter"
      implementationNames.eth:0x8bdccd961Ae8b8B99dBA5FbAd0e5AA92bE8c59Fb:
+        "ZkLighter"
      implementationNames.eth:0xF7627A2ab5cD6a5Cdbb84ffa96afE21A136B05d9:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        39
+        40
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x79079aeaad31dee0624b3c5ccc8c7486d4ec771dcf6ca6a7f0b178c94357be9b"
+        "0x57ba399070a3a90c1102fb18ab80843663d4f8d89d04de81a4269c20f966b8db"
      values.$implementation:
-        "eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3"
+        "eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7"
      values.getTarget:
-        "eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3"
+        "eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7"
      implementationNames.eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3:
-        "ZkLighterVerifier"
      implementationNames.eth:0x6d456bCAAc437EAa3f8603E06C5850d88D3A48F7:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../Lighter/AdditionalZkLighter.2.sol              | 142 ++++---
 .../Lighter/ZkLighter.1.sol                        |  56 ++-
 .../ZkLighterVerifier/ZkLighterVerifier.sol        | 471 ++++++++++-----------
 3 files changed, 346 insertions(+), 323 deletions(-)
```

Generated with discovered.json: 0x9dc5ff5f01c5e998004b1e8923dad813e1113b37

# Diff at Wed, 21 Jan 2026 10:50:19 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@244fb212545a72797e49afed711b24371c1ca962 block: 1768216772
- current timestamp: 1768992487

## Description

Upgraded Lighter verifier.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        38
+        39
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0xcd42bf75a7fe0596b2df88cb9118f3e431864309a1a3c8987ea5e4c50acd0e09"
+        "0x79079aeaad31dee0624b3c5ccc8c7486d4ec771dcf6ca6a7f0b178c94357be9b"
      values.$implementation:
-        "eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931"
+        "eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3"
      values.getTarget:
-        "eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931"
+        "eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3"
      implementationNames.eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931:
-        "ZkLighterVerifier"
      implementationNames.eth:0x023B02ad3b8f9045595Ac7139FdBA643b562cfe3:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0xfb2f9ffa84ff99b36f4fe49452a08831bb500d6e

# Diff at Mon, 12 Jan 2026 11:46:24 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@c2812ac033718c9db96c3996581a53eda6b78cb0 block: 1767970274
- current timestamp: 1768216772

## Description

ZkLighterVerifier implementation upgraded. Sources have not been published yet.

## Watched changes

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        37
+        38
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x9fb19e3d933b1d83369c32b6e1ec0333c42f0f814ee9e9ec8e5e1efea520d374"
+        "0xcd42bf75a7fe0596b2df88cb9118f3e431864309a1a3c8987ea5e4c50acd0e09"
      values.$implementation:
-        "eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2"
+        "eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931"
      values.getTarget:
-        "eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2"
+        "eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931"
      implementationNames.eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2:
-        "ZkLighterVerifier"
      implementationNames.eth:0xd42b2D9eFD409c2a3074AE4f874F3f42389DB931:
+        "ZkLighterVerifier"
    }
```

## Source code changes

```diff
.../ZkLighterVerifier/ZkLighterVerifier.sol                       | 8 ++++----
 1 file changed, 4 insertions(+), 4 deletions(-)
```

Generated with discovered.json: 0x10ec99a3b2ed549870085e478f20f57c93d6fc07

# Diff at Thu, 08 Jan 2026 09:32:46 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f947128dbe4bb63e2c3d88369b2e928bfd40e541 block: 1767691305
- current timestamp: 1767864703

## Description

Added two new EOAs to the network governor multisig (2/3 -> 3/5). Also registered LINK, UNI, AAVE, SKY, LDO l2 assets.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.l2AssetRegistrations.1:
+        "0x4c494e4b00000000000000000000000000000000000000000000000000000000"
      values.l2AssetRegistrations.2:
+        "0x554e490000000000000000000000000000000000000000000000000000000000"
      values.l2AssetRegistrations.3:
+        "0x4141564500000000000000000000000000000000000000000000000000000000"
      values.l2AssetRegistrations.4:
+        "0x534b590000000000000000000000000000000000000000000000000000000000"
      values.l2AssetRegistrations.5:
+        "0x4c444f0000000000000000000000000000000000000000000000000000000000"
      values.registeredAssets.3:
+        {"assetIndex":5,"tokenAddress":"eth:0x514910771AF9Ca656af840dff83E8264EcF986CA"}
      values.registeredAssets.4:
+        {"assetIndex":6,"tokenAddress":"eth:0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984"}
      values.registeredAssets.5:
+        {"assetIndex":7,"tokenAddress":"eth:0x7Fc66500c84A76Ad7e9c93437bFc5Ac33E2DDaE9"}
      values.registeredAssets.6:
+        {"assetIndex":8,"tokenAddress":"eth:0x56072C95FAA701256059aa122697B133aDEd9279"}
      values.registeredAssets.7:
+        {"assetIndex":9,"tokenAddress":"eth:0x5A98FcBEA516Cf06857215779Fd812CA3beF1B32"}
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) {
    +++ description: None
      values.$members.0:
+        "eth:0x67d6c2569AB98A1F535E36b3BaB1FBD825fa536E"
      values.$members.1:
+        "eth:0x89f550Fce5c191b34AF95671c28bCF6CCDF1203a"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 3 (67%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x9df496e06a2ee70a50f8e449931c3d11fc6636c4

# Diff at Tue, 06 Jan 2026 10:14:13 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@7a19fc9ed1e6fbc9472440b7a71d9e111ff56cee block: 1766409107
- current timestamp: 1767691305

## Description

Added Lighter token market. Changed insurance fund operator to a 3/5 multisig. Updated verifier, probably this PR: https://github.com/elliottech/lighter-prover/pull/2.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.insuranceFundOperator:
-        "eth:0x47104B9f952ff19DB43DAeB7689aE51A0eD4890c"
+        "eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310"
      values.l2AssetConfigUpdates.0:
+        [2,1,100000000,0]
      values.l2AssetRegistrations.0:
+        "0x4c49540000000000000000000000000000000000000000000000000000000000"
      values.registeredAssets.2:
+        {"assetIndex":2,"tokenAddress":"eth:0x232CE3bd40fCd6f80f3d55A522d03f25Df784Ee2"}
    }
```

```diff
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045) {
    +++ description: None
      values.$members.0:
+        "eth:0xEc589ee2DF6dd2E7e0873F229d18e024B97d0FA6"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 6 (50%)"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        35
+        37
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) {
    +++ description: None
      values.$members.0:
+        "eth:0x6d340Dd53b89b1f0bD94b473227612427125Bc8D"
      values.$members.1:
-        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x24b1700e66c7f9f26c170bb95a058d86a9579ecb84f8c3159cb71a1c46e7e008"
+        "0x9fb19e3d933b1d83369c32b6e1ec0333c42f0f814ee9e9ec8e5e1efea520d374"
      values.$implementation:
-        "eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4"
+        "eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2"
      values.getTarget:
-        "eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4"
+        "eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2"
      implementationNames.eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4:
-        "ZkLighterVerifier"
      implementationNames.eth:0x05F8176860955D94F974dB0CE8BB4F160AE425a2:
+        "ZkLighterVerifier"
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x9ccE444F8c60BD570986cd7D0ED7aEc29f127310)
    +++ description: None
```

## Source code changes

```diff
.../Safe.sol                                       |    0
 .../SafeProxy.p.sol                                |    0
 .../Safe.sol                                       | 1088 ++++++++++++++++++++
 .../SafeProxy.p.sol                                |   37 +
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |  237 ++++-
 5 files changed, 1337 insertions(+), 25 deletions(-)
```

Generated with discovered.json: 0x73884c5a1b398c3a049c875247bd3ff286b1b503

# Diff at Mon, 22 Dec 2025 13:14:46 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec298bd11932360ded4da7b1d8484fb988e7cc02 block: 1765380548
- current timestamp: 1766409107

## Description

permissioned actors change (EOA to 2/3 Multisig).

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.insuranceFundOperator:
-        "eth:0x3629C998Fe1045A86c423AcaacCB9cBF7c792011"
+        "eth:0x47104B9f952ff19DB43DAeB7689aE51A0eD4890c"
      values.treasury:
-        "eth:0x44A5F41Fb364e52878193A8Ba375A1B17906D8E4"
+        "eth:0x3dD7c834EAa70c98e1C224808a3c62163b344daE"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
+++ severity: HIGH
      values.getMaster:
-        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
+        "eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2"
    }
```

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","from":"eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]}
      receivedPermissions.2:
+        {"permission":"upgrade","from":"eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]}
      receivedPermissions.3:
+        {"permission":"upgrade","from":"eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]}
      directlyReceivedPermissions:
+        [{"permission":"act","from":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400,"role":".getMaster"}]
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) {
    +++ description: Manages the list of validators and the network governor.
      values.validators.0:
-        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
      values.validators.1:
-        "eth:0xFBC0dcd6c3518cB529bC1B585dB992A7d40005fa"
+        "eth:0x191fF0EC830F83916A427d169a234c33e48aA79f"
      values.validators.2:
-        "eth:0xfcB73F6405F6B9be91013d9477d81833a69C9c0D"
+        "eth:0x750bdb90AC72A78308d21eAC78999bBAE31cd63d"
      values.validators.3:
-        "eth:0x1c0F4f6daf0E0f32C5482672fa5342784915df21"
+        "eth:0xC0D2853e06F1E145177D5ef08Ab065a76e14354C"
    }
```

```diff
    EOA  (eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1","description":"can commit, verify, execute batches, and revert committed but not yet executed batches.","role":".validators"},{"permission":"upgrade","from":"eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]},{"permission":"upgrade","from":"eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]},{"permission":"upgrade","from":"eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA","role":"admin","via":[{"address":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400}]}]
      controlsMajorityOfUpgradePermissions:
-        true
      directlyReceivedPermissions:
-        [{"permission":"act","from":"eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67","delay":1814400,"role":".getMaster"}]
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x3dD7c834EAa70c98e1C224808a3c62163b344daE)
    +++ description: None
```

## Source code changes

```diff
.../src/projects/lighter/.flat/Safe/Safe.sol       | 1088 ++++++++++++++++++++
 .../projects/lighter/.flat/Safe/SafeProxy.p.sol    |   37 +
 2 files changed, 1125 insertions(+)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1765380548 (main branch discovery), not current.

```diff
    contract Lighter Multisig 2 (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2) {
    +++ description: None
      name:
-        "Safe"
+        "Lighter Multisig 2"
    }
```

Generated with discovered.json: 0x6d2780a260e6de90a129661efbbf94e3a7f9946e

# Diff at Wed, 10 Dec 2025 15:30:12 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@87479478fee0d2fb1eb3c2a36f88a2ceeb4087df block: 1764602180
- current timestamp: 1765380548

## Description

Added spot markets, and to do this, the ability to deposit other assets other than USDC. Many functions have been modified to support depositing and withdrawing multiple tokens. There are token specific configs that control various aspects of the flow, such as whether withdrawals are enabled. For some reason the token config is actually split between a part that is saved on L1 and one that is updated by sending a message on L2.
- [ZKLighter diff](https://disco.l2beat.com/diff/eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0/eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142)
- [AdditionalZKLighter diff](https://disco.l2beat.com/diff/eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6/eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d)
Verifiers have also been updated.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      template:
-        "lighter/ZkLighter"
+        "lighter/ZkLighterWithSpot"
      sourceHashes.1:
-        "0x655cbba8ed9e8bc798be3624c7ded712b4e2abf1c743d46361b14e173e92e58a"
+        "0x016ec5f80bfe1e98a099c8e237105be90b1da112de262adc17dcec715a4ee173"
      description:
-        "The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter."
+        "The main rollup contract. It processes L2 batches, manages token deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter."
      values.$implementation.0:
-        "eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0"
+        "eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142"
      values.$implementation.1:
-        "eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6"
+        "eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d"
      values.additionalZkLighter:
-        "eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6"
+        "eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d"
+++ severity: HIGH
      values.desertVerifier:
-        "eth:0x9BC70c62823BabFed57698d458833da55D0c88A4"
+        "eth:0xd4460475F00307845082d3a146f36661354FBc67"
      values.getTarget:
-        "eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0"
+        "eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142"
      values.MAX_DEPOSIT_AMOUNT:
-        1000000000000000
      values.MAX_EXCHANGE_USDC_AMOUNT:
-        "1152921504606846975"
      values.MAX_MARKET_INDEX:
-        254
      values.assetConfigETH:
+        {"tokenAddress":"eth:0x0000000000000000000000000000000000000000","withdrawalsEnabled":1,"extensionMultiplier":100,"tickSize":10000000000,"depositCapTicks":"1152921504606846975","minDepositTicks":100000}
      values.assetConfigUSDC:
+        {"tokenAddress":"eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","withdrawalsEnabled":1,"extensionMultiplier":1000000,"tickSize":1,"depositCapTicks":"1152921504606846975","minDepositTicks":1000000}
      values.l2AssetConfigUpdates:
+        []
      values.l2AssetRegistrations:
+        []
      values.MAX_ASSET_INDEX:
+        62
      values.MAX_DEPOSIT_CAP_TICKS:
+        "1152921504606846975"
      values.MAX_PERPS_MARKET_INDEX:
+        254
      values.MAX_SPOT_MARKET_INDEX:
+        4094
      values.MAX_TICK_SIZE:
+        "340282366920938463463374607431768211455"
      values.MIN_ASSET_INDEX:
+        1
      values.MIN_SPOT_MARKET_INDEX:
+        2048
      values.NATIVE_ASSET_INDEX:
+        1
      values.registeredAssets:
+        [{"assetIndex":1,"tokenAddress":"eth:0x0000000000000000000000000000000000000000"},{"assetIndex":3,"tokenAddress":"eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"}]
      values.USDC_ASSET_INDEX:
+        3
      implementationNames.eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0:
-        "ZkLighter"
      implementationNames.eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6:
-        "AdditionalZkLighter"
      implementationNames.eth:0xe5FB592Ef1b620909000Af0D5fb55a3593026142:
+        "ZkLighter"
      implementationNames.eth:0x9307350AF47B0C0e7f8cA5ED2D57993aF3a6df1d:
+        "AdditionalZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        33
+        35
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0x9BC70c62823BabFed57698d458833da55D0c88A4)
    +++ description: ZK verifier used to verify forced exits during desert mode.
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) {
    +++ description: Manages the list of validators and the network governor.
+++ severity: HIGH
      values.networkGovernor:
-        "eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41"
+        "eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2"
    }
```

```diff
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA) {
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
      sourceHashes.1:
-        "0x5191196a6fb417df695e41cac070ffb36ce01a4c49b7d89ad809fea72e6e18c4"
+        "0x24b1700e66c7f9f26c170bb95a058d86a9579ecb84f8c3159cb71a1c46e7e008"
      values.$implementation:
-        "eth:0x9a3Cc15b31Aec100d0C49B16cC401eaEf5A0A500"
+        "eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4"
      values.getTarget:
-        "eth:0x9a3Cc15b31Aec100d0C49B16cC401eaEf5A0A500"
+        "eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4"
      implementationNames.eth:0x9a3Cc15b31Aec100d0C49B16cC401eaEf5A0A500:
-        "ZkLighterVerifier"
      implementationNames.eth:0x7ddAD28962571F77fE5E9cB2fE74A896300EEed4:
+        "ZkLighterVerifier"
    }
```

```diff
    EOA  (eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41) {
    +++ description: None
      receivedPermissions.1:
-        {"permission":"interact","from":"eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1","description":"manage validators, update the address that manages the insurance fund, update the treasury address that collects fees from markets, add and update markets and assets.","role":".networkGovernor"}
    }
```

```diff
+   Status: CREATED
    contract Safe (eth:0x97A90Ec950B6BCd9B190b566525B2Bb92A2C03a2)
    +++ description: None
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0xd4460475F00307845082d3a146f36661354FBc67)
    +++ description: ZK verifier used to verify forced exits during desert mode.
```

## Source code changes

```diff
.../{.flat@1764602180 => .flat}/DesertVerifier.sol |   17 +-
 .../Lighter/AdditionalZkLighter.2.sol              | 1105 ++++++++++++-------
 .../Lighter/ZkLighter.1.sol                        | 1106 ++++++++++++++++----
 .../src/projects/lighter/.flat/Safe/Safe.sol       | 1088 +++++++++++++++++++
 .../projects/lighter/.flat/Safe/SafeProxy.p.sol    |   37 +
 .../ZkLighterVerifier/ZkLighterVerifier.sol        |   48 +-
 6 files changed, 2781 insertions(+), 620 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1764602180 (main branch discovery), not current.

```diff
    EOA  (eth:0xfDb36C132fA19f7774d72fA39c89272D1B954A41) {
    +++ description: None
      receivedPermissions.1.description:
-        "manage validators, update the address that manages the insurance fund, and update the treasury address that collects fees from markets."
+        "manage validators, update the address that manages the insurance fund, update the treasury address that collects fees from markets, add and update markets and assets."
    }
```

Generated with discovered.json: 0xe20a587a5277eb2d551595acad41bcaed81f1724

# Diff at Wed, 26 Nov 2025 13:56:19 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@dd7c1c00cfe8eb7b4034082d8812fb8962098918 block: 1763984268
- current timestamp: 1764165313

## Description

new markets.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.createdMarkets.42:
+        "HOOD"
      values.createdMarkets.43:
+        "COIN"
    }
```

Generated with discovered.json: 0xd4144abf0430598839817975f1204a8679bc4b20

# Diff at Mon, 24 Nov 2025 11:39:03 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a7f22580fca8d48e9cc5f7f28da38d6b8725e891 block: 1762196400
- current timestamp: 1763984268

## Description

new markets!

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.createdMarkets.36:
+        "ICP"
      values.createdMarkets.37:
+        "FIL"
      values.createdMarkets.38:
+        "STRK"
      values.createdMarkets.39:
+        "USDKRW"
      values.createdMarkets.40:
+        "AUDUSD"
      values.createdMarkets.41:
+        "NZDUSD"
    }
```

Generated with discovered.json: 0x9ea25ff0e5d1f126bf239b1421683406de91af83

# Diff at Mon, 03 Nov 2025 19:01:11 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@6b72018cd9706ce7cba8ec489b67d7193f34dc20 block: 1761590191
- current timestamp: 1762196400

## Description

As per tg, added a "quote multiplier" to the state through the state upgrade verifier.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0x63c0aabbd18f145acd677da4d5c3feac9c12a174abbd89c23b9038cbe4e6415a"
+        "0x655cbba8ed9e8bc798be3624c7ded712b4e2abf1c743d46361b14e173e92e58a"
      values.$implementation.0:
-        "eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc"
+        "eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0"
      values.createdMarkets.30:
+        "EURUSD"
      values.createdMarkets.31:
+        "GBPUSD"
      values.createdMarkets.32:
+        "USDJPY"
      values.createdMarkets.33:
+        "USDCHF"
      values.createdMarkets.34:
+        "USDCAD"
      values.createdMarkets.35:
+        "CC"
      values.getTarget:
-        "eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc"
+        "eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0"
      implementationNames.eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc:
-        "ZkLighter"
      implementationNames.eth:0x59e71dc90E662F17c4eB156A8cA1BCCD106aCfA0:
+        "ZkLighter"
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        32
+        33
    }
```

## Source code changes

```diff
.../lighter/{.flat@1761590191 => .flat}/Lighter/ZkLighter.1.sol         | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Generated with discovered.json: 0x762cf03db2ea3b73b581c32cbd87d476cf732a9d

# Diff at Mon, 27 Oct 2025 18:37:41 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@e90d561a3c749c64b7c47b2495a9f71414e93dd2 block: 1761223728
- current timestamp: 1761590191

## Description

- [Lighter](https://disco.l2beat.com/diff/eth:0x1D2624A65F8aaD1c4Bc406b4D2418ba577D218cb/eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc): forced txs delay reduced from 18 days to 14 days.
- [AdditionalZKLighter](https://disco.l2beat.com/diff/eth:0x4194D3847a0239d59a87bC82C1870CBE1FA99db1/eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6): same as above + small gas optimization.

Moreover the desert verifier is now verified on etherscan.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      sourceHashes.1:
-        "0xa9200f827141ae9be2188327085a679c20ed563bf9bb6e5e2fc895b99b2bd5b0"
+        "0x63c0aabbd18f145acd677da4d5c3feac9c12a174abbd89c23b9038cbe4e6415a"
      values.$implementation.0:
-        "eth:0x1D2624A65F8aaD1c4Bc406b4D2418ba577D218cb"
+        "eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc"
      values.$implementation.1:
-        "eth:0x4194D3847a0239d59a87bC82C1870CBE1FA99db1"
+        "eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6"
      values.additionalZkLighter:
-        "eth:0x4194D3847a0239d59a87bC82C1870CBE1FA99db1"
+        "eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6"
      values.createdMarkets.29:
+        "MET"
+++ severity: HIGH
      values.desertVerifier:
-        "eth:0x59406a5DcE71a4f631F9cd5D41996a19D6fDF184"
+        "eth:0x9BC70c62823BabFed57698d458833da55D0c88A4"
      values.getTarget:
-        "eth:0x1D2624A65F8aaD1c4Bc406b4D2418ba577D218cb"
+        "eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc"
      values.PRIORITY_EXPIRATION:
-        1555200
+        1209600
      implementationNames.eth:0x1D2624A65F8aaD1c4Bc406b4D2418ba577D218cb:
-        "ZkLighter"
      implementationNames.eth:0x4194D3847a0239d59a87bC82C1870CBE1FA99db1:
-        "AdditionalZkLighter"
      implementationNames.eth:0x4FF23C6cA650166A95D854935a8b012B53ac59Bc:
+        "ZkLighter"
      implementationNames.eth:0xf255FC8738a5c6Ee6E869A5b182a9Cd4F99a2ED6:
+        "AdditionalZkLighter"
    }
```

```diff
-   Status: DELETED
    contract DesertVerifier (eth:0x59406a5DcE71a4f631F9cd5D41996a19D6fDF184)
    +++ description: None
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      values.versionId:
-        31
+        32
    }
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0x9BC70c62823BabFed57698d458833da55D0c88A4)
    +++ description: ZK verifier used to verify forced exits during desert mode.
```

## Source code changes

```diff
.../src/projects/lighter/.flat/DesertVerifier.sol  | 1289 ++++++++++++++++++++
 .../Lighter/AdditionalZkLighter.2.sol              |    5 +-
 .../Lighter/ZkLighter.1.sol                        |    4 +-
 3 files changed, 1293 insertions(+), 5 deletions(-)
```

Generated with discovered.json: 0xf5429d0702d776d0b9671cac5d7c63a05ad28ecd

# Diff at Thu, 23 Oct 2025 12:50:06 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@57d3f180a9197fcc582bfc2d2856eea99da824cc block: 1760002018
- current timestamp: 1761223728

## Description

new markets.

## Watched changes

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      values.createdMarkets.26:
+        "XAU"
      values.createdMarkets.27:
+        "XAG"
      values.createdMarkets.28:
+        "MEGA"
    }
```

Generated with discovered.json: 0x6570333e6bb1aaa60eb91cc05ef1c55a0959caf2

# Diff at Thu, 09 Oct 2025 09:28:00 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@9abe3cb42f9d3939f748088a3ea4493deedf5239 block: 1759933041
- current timestamp: 1760002018

## Description

Updated config: added ignore in watch mode and high severity.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1759933041 (main branch discovery), not current.

```diff
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7) {
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
      fieldMeta:
+        {"verifier":{"severity":"HIGH"},"desertVerifier":{"severity":"HIGH"},"desertMode":{"severity":"HIGH"}}
    }
```

```diff
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67) {
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
      fieldMeta.getMaster:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1) {
    +++ description: Manages the list of validators and the network governor.
      fieldMeta:
+        {"networkGovernor":{"severity":"HIGH"}}
    }
```

Generated with discovered.json: 0x598eaf5f3b133c1e44be4b23ebcdc2442d69ad57

# Diff at Wed, 08 Oct 2025 14:18:25 GMT:

- author: Luca Donno (<donnoh99@gmail.com>)
- current timestamp: 1759933041

## Description

Discovery rerun on the same block number with only config-related changes.

## Initial discovery

```diff
+   Status: CREATED
    contract Lighter (eth:0x3B4D794a66304F130a4Db8F2551B0070dfCf5ca7)
    +++ description: The main rollup contract. It processes L2 batches, manages USDC deposits and withdrawals, allows users to submit censorship-resistant L2 transactions and controls desert mode (escape hatch). Logic is split between two contracts because of code-size limits, many operations are delegated to AdditionalZKLighter.
```

```diff
+   Status: CREATED
    contract DesertVerifier (eth:0x59406a5DcE71a4f631F9cd5D41996a19D6fDF184)
    +++ description: None
```

```diff
+   Status: CREATED
    contract Lighter Multisig (eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045)
    +++ description: None
```

```diff
+   Status: CREATED
    contract UpgradeGatekeeper (eth:0x94da8A995D0D82Ef0fE7E509C6D76c22603B6f67)
    +++ description: Governance contract functioning like an upgrade timelock for downstream contracts. The current delay is 21d and can be entirely skipped by eth:0x92b12c9d85BF7bd2EF5d2F53F4cd4Ce0BE432045.
```

```diff
+   Status: CREATED
    contract Governance (eth:0xa464DA0B43f80EE3FfC4795cbbFC78472b5c81A1)
    +++ description: Manages the list of validators and the network governor.
```

```diff
+   Status: CREATED
    contract ZkLighterVerifier (eth:0xac3Ce44B6ff4E402858C99D5699ff63131572BaA)
    +++ description: The main ZK verifier of Lighter, settles the proofs of correct L2 state transition in the case of normal rollup operation.
```
