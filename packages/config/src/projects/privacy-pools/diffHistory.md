Generated with discovered.json: 0x4608624b736c2990f1f4952ff536311ef53845d2

# Diff at Thu, 31 Dec 2026 22:38:29 GMT:

- id: 2637a1ce
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cdd6c12618b917a9ba52d5bc9bc8bffafabf6d26 block: 1798555650
- current timestamp: 1798756646

## Description

All pools are closed to new deposits: the multisig raised every minimum deposit to an amount no one can reach ([11 pools](https://etherscan.io/tx/0x854d103fa0af78189981278d5f6a2c9db186f42b4ded793ca4b69add120276fe#eventlog), [BOLD, DAI and USD1](https://etherscan.io/tx/0x34cc9b65478b42af2783653cf1b32455f61494171e50a2d8bac18c69aa7e003f#eventlog)). Withdrawals and ragequits still work. The maximum relayer fee of DAI and USD1 rose from 5% to 10%.

## Watched changes

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "25000000000000000000"
+        "1000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "10000000000000000"
+        "1000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "250000000000000000000"
+        "1000000000000000000000000000"
      values.assetConfigFromEntrypoint.maxRelayFeeBPS:
-        500
+        1000
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "10000000000000000"
+        "1000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        25000000
+        1000000000000000
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "25000000000000000000"
+        "1000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "25000000000000000000"
+        "1000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "250000000000000000000"
+        "1000000000000000000000000000"
      values.assetConfigFromEntrypoint.maxRelayFeeBPS:
-        500
+        1000
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "25000000000000000000"
+        "1000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "25000000000000000000"
+        "1000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "25000000000000000000"
+        "1000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        25000000
+        1000000000000000
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        "10000000000000000"
+        "1000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.minimumDepositAmount:
-        50000
+        2000000000000
    }
```

Generated with discovered.json: 0x63b50965e4a66cb7f86a9d6b1dae0d004ee53be2

# Diff at Mon, 21 Dec 2026 21:10:48 GMT:

- id: 4053b8d0
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@190a858fda2900ca46e0b90e492e350256aa7da6
- current timestamp: 1797887448

## Description

v1.privacypools.com scans pool history in smaller block ranges. No contract or trust change.

## Offchain changes

```diff
    app {
-     0xbow-…site:src/utils/dataService.ts.sha: "8c8db7933d9c8daea6659e31b2f80848954c8325"
+     0xbow-…site:src/utils/dataService.ts.sha: "b2c8acbaaf4e5dd039923dc40725ebbf2e61f999"
-     0xbow-…site:src/utils/dataService.ts.size: 3548
+     0xbow-…site:src/utils/dataService.ts.size: 3657
-     0xbow-…site:src/utils/sdk.ts.sha: "4e32989ce89aef606a906ea74b61712a16fb56b7"
+     0xbow-…site:src/utils/sdk.ts.sha: "1cc86c8939ed1d4cad6dee50739f07b08fe0de28"
-     0xbow-…site:src/utils/sdk.ts.size: 18193
+     0xbow-…site:src/utils/sdk.ts.size: 18346
    }
```

# Diff at Mon, 14 Dec 2026 17:53:12 GMT:

- id: 3975e0de
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796886485
- current timestamp: 1796886485

## Description

Backfill Ethereum bytecode scan values ($bytecodeAddresses, $stateless), EIP-1967 $adminProvenance, and Gnosis Safe $safeGuard at committed blocks.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796886485 (main branch discovery), not current.

```diff
    contract WithdrawalVerifier (eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d) [privacy-pools/WithdrawalVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xdC035D45d973E3EC169d2276DDab16f1e407384F","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x6B175474E89094C44Da98b954EedeAC495271d0F","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      values.$adminProvenance:
+        "zero"
      values.$bytecodeAddresses:
+        ["eth:0x15e355024de1CDc74ADdea7EBDf98418Ba5B1a2c","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE"]
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xDcEe70654261AF21C44c093C300eD3Bb97b78192","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract RagequitVerifier (eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6) [privacy-pools/CommitmentVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs.
      values.$bytecodeAddresses:
+        []
      values.$stateless:
+        true
    }
```

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6440f144b7e50D6a8439336510312d2F54beB01D","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8d0D000Ee44948FC98c9B98A4FA4921476f08B0d","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xCAcd6fd266aF91b8AeD52aCCc382b4e165586E29","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x085780639CC2cACd35E474e71f4d000e2405d8f6","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x4c9EDD5852cd905f086C759E8383e09bff1E68B3","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xdAC17F958D2ee523a2206206994597C13D831ec7","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.$bytecodeAddresses:
+        ["eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d","eth:0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599","eth:0x6818809EefCe719E480a7526D76bD3e561526b46","eth:0x8ffdA7Ed8B4aD98C2C34f54B76821711F4a6f2C5","eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6","eth:0xe393dd7287Db9982e6f845824854Baf8b8e823AF"]
    }
```

Generated with discovered.json: 0xa6b1b0707efb673413da9b533b10ba9874801338

# Diff at Fri, 11 Dec 2026 12:33:01 GMT:

- id: e14b724e
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@0a0c502df43843a1e0e6f05c089543fe70de1f41
- current timestamp: 1796992380

## Description

Start monitoring the app source

## Offchain changes

```diff
    app {
+     0xbow-…site:src/__tests__/__mocks__/asp/allEvents.ts: {"sha":"1cfb242b7ccc3b318b7b0370dc2e759366c42fcf","size":1380}
+     0xbow-…site:src/__tests__/__mocks__/asp/index.ts: {"sha":"016238b7f1d82049a3ba7bd62335d8c4c1d7ab01","size":110}
+     0xbow-…site:src/__tests__/__mocks__/asp/mt-leaves.ts: {"sha":"f584a9556b00f6eab08325d59b4e93e3869bd6e8","size":5817}
+     0xbow-…site:src/__tests__/__mocks__/asp/mt-roots.ts: {"sha":"e9afea89f9b37d584a5de317c8046a36698827e7","size":264}
+     0xbow-…site:src/__tests__/__mocks__/asp/pool.ts: {"sha":"44e63ae525f11ce420459d6a68fe1ec234869048","size":1285}
+     0xbow-…site:src/__tests__/__mocks__/index.ts: {"sha":"e0add888816efa6ecabe191cb379bc45d5ea5e1c","size":98}
+     0xbow-…site:src/__tests__/__mocks__/proof.ts: {"sha":"8aaded2bdf19556368a48386d804a161da4e92e0","size":4349}
+     0xbow-…site:src/__tests__/__mocks__/relayer.ts: {"sha":"ea967403bf0db71365f8d766a2e1b44d405490b1","size":1215}
+     0xbow-…site:src/__tests__/__mocks__/sdk.ts: {"sha":"1855d4654edb3b5f118a25e26d24f8ebaa31edf3","size":1392}
+     0xbow-…site:src/__tests__/accountProvider.test.ts: {"sha":"e52becac048da6ce72df3902639013c572620d30","size":9517}
+     0xbow-…site:src/__tests__/accountStatus.test.ts: {"sha":"a3c5746a5ddead097ed73b9a029586767cbc5117","size":3280}
+     0xbow-…site:src/__tests__/allowance.test.ts: {"sha":"4de2d16d91aeea4af1493ee1d7552c5939d3cc48","size":3609}
+     0xbow-…site:src/__tests__/anonymitySet.test.ts: {"sha":"996fe7150520606282b2ce00ac875018feeaca43","size":2677}
+     0xbow-…site:src/__tests__/aspClient.test.ts: {"sha":"93a845849b25dd7599a9449995d4c5c1ca0aadb7","size":4419}
+     0xbow-…site:src/__tests__/auth.test.ts: {"sha":"7b573d6054679a1f5e374cf7ddc2776e987703b6","size":6209}
+     0xbow-…site:src/__tests__/blockAnchors.test.ts: {"sha":"f3bdf5d68cd973bdfcbf67132d8f3c75a442f221","size":13260}
+     0xbow-…site:src/__tests__/blockTimestamps.test.ts: {"sha":"06624fb2a4fa551ce472fc4fc461bd139603b762","size":7777}
+     0xbow-…site:src/__tests__/chainData.test.ts: {"sha":"080b0b5d9bf5af5e711c415ff0797efd4ad2e9ad","size":6476}
+     0xbow-…site:src/__tests__/customRpc.test.ts: {"sha":"4515281f5682f6c6943b8dc07acbfd643e215f93","size":24799}
+     0xbow-…site:src/__tests__/dataService.test.ts: {"sha":"544329c1c9c3be5f272685c77676ba6873cb25dd","size":4074}
+     0xbow-…site:src/__tests__/eip7702.test.ts: {"sha":"a7591f823b101a6923eb7a974ee9464dd42e9bf9","size":11400}
+     0xbow-…site:src/__tests__/feeDisplayPrecision.test.ts: {"sha":"e84ed20362a57dce4be961e2aad5c0122a80ae45","size":8207}
+     0xbow-…site:src/__tests__/logTimestampFill.test.ts: {"sha":"7791f6ef4a2fe72c37d6be87aaaba9f7d7568699","size":9165}
+     0xbow-…site:src/__tests__/noTargetedReads.test.ts: {"sha":"554e55165cf22e3666474d9b12fb79f39cc77c84","size":5578}
+     0xbow-…site:src/__tests__/poolUnits.test.ts: {"sha":"735c799b9b5a31865a7b6d5e7943c5f5ec30fe38","size":3934}
+     0xbow-…site:src/__tests__/quotePhases.test.ts: {"sha":"ef4022608644804f513ba8b477f13a70c1d90cfd","size":8135}
+     0xbow-…site:src/__tests__/relayedReceipt.test.ts: {"sha":"b360d66c0256b1c8d5e8c75cdd268061be2a94b9","size":12983}
+     0xbow-…site:src/__tests__/relayerClient.test.ts: {"sha":"c03eae00914684a6b4e43c2bb0cc9a9353e0c2d3","size":5622}
+     0xbow-…site:src/__tests__/safe.test.ts: {"sha":"8489d5f0604f1ed20079d89d9f5e90af32c861ef","size":7279}
+     0xbow-…site:src/__tests__/seedPhrase.test.ts: {"sha":"56dd34ebef6f6036977bef1c607b4f549143bdd1","size":1431}
+     0xbow-…site:src/__tests__/selectedPoolAccount.test.ts: {"sha":"fde84e21010147ef021455cbf752110ae4b923d7","size":3055}
+     0xbow-…site:src/__tests__/smartWalletSigning.test.ts: {"sha":"ad8ff6461df334ec0db14f706527efc35292a5c4","size":4533}
+     0xbow-…site:src/__tests__/successPoolAccount.test.ts: {"sha":"676d48a661dc9ef3dde1bb5ba71d73a47e322540","size":1282}
+     0xbow-…site:src/__tests__/telemetry.test.ts: {"sha":"19541e3216e937f9845b332087707a09b642c3b3","size":3050}
+     0xbow-…site:src/__tests__/useRequestQuote.test.ts: {"sha":"49277710ffccf2c0e5b284597c994fba8b607969","size":6144}
+     0xbow-…site:src/__tests__/utils.test.ts: {"sha":"a5b69ef1ded9e8ccf91ca456f6de9112df5237a3","size":886}
+     0xbow-…site:src/__tests__/v2Link.test.ts: {"sha":"3452430bdedbfae1c81e9eb4ba6112e3ca831dd5","size":292}
+     0xbow-…site:src/__tests__/walletSeed.test.ts: {"sha":"6b2f9a73c0ba51ce69a2976ae61dcaa03522ff50","size":4637}
+     0xbow-…site:src/__tests__/withdraw.test.ts: {"sha":"1bd72c2afc4b8085ab3091ca99f464b352d9151e","size":1715}
+     0xbow-…site:src/actions.ts: {"sha":"62b9a3008a568c3ac9ba169cb6acc7707a3a5d0c","size":807}
+     0xbow-…site:src/app/account/create/page.tsx: {"sha":"26ffebd3da35e8ba0c1ae2dfbb80efaeb086f447","size":147}
+     0xbow-…site:src/app/account/layout.tsx: {"sha":"205550125600f4c69217dcf9de1e24b75d644a6d","size":616}
+     0xbow-…site:src/app/account/load/page.tsx: {"sha":"a0d29a6f3c0cbfab126fb39120212b38ae1a7399","size":139}
+     0xbow-…site:src/app/account/page.tsx: {"sha":"5467a481d5d144af79e19e6352b28695ad86d1da","size":115}
+     0xbow-…site:src/app/activity/global/page.tsx: {"sha":"38fc7f98283d7a8a8364bd0bd58cb6bebff754e7","size":285}
+     0xbow-…site:src/app/activity/personal/page.tsx: {"sha":"d0aaea5b39cdf1a4fb7459ec64a37a90decbd9be","size":289}
+     0xbow-…site:src/app/api/hypersync-rpc/route.ts: {"sha":"ee9d9d79a296c7570d9c03e8784f1e749879fb79","size":5992}
+     0xbow-…site:src/app/api/migrate/route.ts: {"sha":"db6b06e3e07ed935cee33a436c0d90599b2d067a","size":1366}
+     0xbow-…site:src/app/api/migrate/status/[hash]/route.ts: {"sha":"6fc61631a7467009f90fd5c8d1a76594acb9479d","size":1626}
+     0xbow-…site:src/app/api/migrate/utils.ts: {"sha":"c65014c7698d19047f212566392b2b86440c9850","size":203}
+     0xbow-…site:src/app/api/newsletter-subscription/route.ts: {"sha":"a100d469dee7296d49d9a4237f5311d88764e45b","size":6432}
+     0xbow-…site:src/app/api/self-report/nonce/route.ts: {"sha":"d315fff64deabf1eef8c90b5950fda735eaf5e95","size":1958}
+     0xbow-…site:src/app/api/self-report/route.ts: {"sha":"244486db52c972d144d47895fc64235bc0296b30","size":2329}
+     0xbow-…site:src/app/api/sentry-example-api/route.ts: {"sha":"c84f1ae9e8cd11d4a80f6ccfdf42c8638eb5bd98","size":490}
+     0xbow-…site:src/app/apple-icon.png: {"sha":"c586f80c4ac546f5e26fa7548c61870476314982","size":10213}
+     0xbow-…site:src/app/global-error.tsx: {"sha":"d089f3539b20535d7601d29ae65fe9bee08a0e5b","size":1435}
+     0xbow-…site:src/app/icon.png: {"sha":"14acb3976749b50bf1a3fdda72b102185692c6d5","size":1105}
+     0xbow-…site:src/app/layout.tsx: {"sha":"d0cb554acad08d4585bfe5129d9ce4d086cb84d6","size":2088}
+     0xbow-…site:src/app/loading.tsx: {"sha":"b6593777175185cfe3b4292c04168c43053907dc","size":1618}
+     0xbow-…site:src/app/not-found.tsx: {"sha":"9e4bc20e3839b05fbeeaf08881940d3c76d7c03a","size":1007}
+     0xbow-…site:src/app/opengraph-image.png: {"sha":"957b84d60275fa5ca36963277c243c8bb149f112","size":62765}
+     0xbow-…site:src/app/page.tsx: {"sha":"5a48ab899b614fad254f806a089769edf40eb8ca","size":189}
+     0xbow-…site:src/app/pool-accounts/page.tsx: {"sha":"97b3296643f4c887eac94262112b60030dafad14","size":289}
+     0xbow-…site:src/app/pools/[chain_id]/[pool_id]/PoolPage.tsx: {"sha":"6f12adea275f9be3f10f65799c3eef7c22d7f110","size":48490}
+     0xbow-…site:src/app/pools/[chain_id]/[pool_id]/page.tsx: {"sha":"0d86de150c8279022730b09ae367557cad50e503","size":398}
+     0xbow-…site:src/app/stats/StatsPage.tsx: {"sha":"c84c47c16e6769ef7c7dc5a6539f9a43a736c4c5","size":27646}
+     0xbow-…site:src/app/stats/page.tsx: {"sha":"5ba283ede48a6cea38e717eb905c1f189bf8019d","size":200}
+     0xbow-…site:src/app/twitter-image.png: {"sha":"957b84d60275fa5ca36963277c243c8bb149f112","size":62765}
+     0xbow-…site:src/assets/artifacts/PrivacyPool_V1.wasm: {"sha":"472c1f479d658e3070b5ec85a4c3c2938cb35121","size":2110363}
+     0xbow-…site:src/assets/artifacts/groth16_pkey.zkey: {"sha":"44fb5d68d4cf1443e1d684951104c2f0239badd2","size":35666834}
+     0xbow-…site:src/assets/background-pattern-dark.png: {"sha":"689341d12d13bfd43d5a64d39ad0d2d5f86e8414","size":46564}
+     0xbow-…site:src/assets/background-pattern-light.png: {"sha":"045970b831ee839fd292d341319cdbf4f7353730","size":43574}
+     0xbow-…site:src/assets/background.png: {"sha":"dafc554c5b01ce49e00266d5fb7e322a3d897f08","size":76300}
+     0xbow-…site:src/assets/coins/ether.tsx: {"sha":"15b9da02b925605214bd8530bde258bce370751a","size":6314}
+     0xbow-…site:src/assets/fonts/ibm-plex-mono/ibm-plex-mono-latin-300-normal.woff2: {"sha":"7e404fe278a47ef61c751ff0bf6c57fcdbabd2dd","size":14796}
+     0xbow-…site:src/assets/fonts/ibm-plex-mono/ibm-plex-mono-latin-400-normal.woff2: {"sha":"a6c77d653d2e5a0692433d058a8dd2238b94aaec","size":14812}
+     0xbow-…site:src/assets/fonts/ibm-plex-mono/ibm-plex-mono-latin-500-normal.woff2: {"sha":"99c261038d1394955e815031abc536f4c298c119","size":14988}
+     0xbow-…site:src/assets/fonts/ibm-plex-mono/ibm-plex-mono-latin-700-normal.woff2: {"sha":"262a671625ed506bfbe0a7471f843f8fff313b5a","size":14956}
+     0xbow-…site:src/assets/icons/arbitrum.svg: {"sha":"6487b5dc1aaaf81a2108220fbdca4557216d7440","size":1895}
+     0xbow-…site:src/assets/icons/base.svg: {"sha":"2786649721dd2399df72f0782c8ab610936becc7","size":322}
+     0xbow-…site:src/assets/icons/bnb.svg: {"sha":"7fe0505e902850618ae93ba69c20c0a918b306e7","size":344}
+     0xbow-…site:src/assets/icons/bold.svg: {"sha":"7a647ff548ff7738dfaceee737fb8e0a9f042764","size":345}
+     0xbow-…site:src/assets/icons/bsc.svg: {"sha":"7fe0505e902850618ae93ba69c20c0a918b306e7","size":344}
+     0xbow-…site:src/assets/icons/dai.svg: {"sha":"2ae2e32ff0ad5d77e34b494ccef99dd121ae40d3","size":2737}
+     0xbow-…site:src/assets/icons/frxusd.svg: {"sha":"f9ff7903565b61309e99415fa09344ffb94c2d57","size":407}
+     0xbow-…site:src/assets/icons/fxusd.svg: {"sha":"6b1f604f8ace1bf84c13e567f96ed186340fce40","size":1115}
+     0xbow-…site:src/assets/icons/gnosis.svg: {"sha":"cf16b89ba3dcd725ec9b8ce1914afd2c76106ccc","size":1249}
+     0xbow-…site:src/assets/icons/info-hover.svg: {"sha":"da9815738d1c322af4e823eba57ffa99fbe8b0fd","size":795}
+     0xbow-…site:src/assets/icons/info.svg: {"sha":"a7b55f836ba8492de2ce771a477b50dcad2c7c73","size":782}
+     0xbow-…site:src/assets/icons/mainnet.svg: {"sha":"eda709597a22951f7ab69473710c4df511b3cf92","size":5324}
+     0xbow-…site:src/assets/icons/mainnet_color.svg: {"sha":"bc0c279c761752bddd0105110c6f5c821a3b780b","size":528}
+     0xbow-…site:src/assets/icons/optimism.svg: {"sha":"098392b7f625b9bd6c41c4a1645e50f950865c72","size":1607}
+     0xbow-…site:src/assets/icons/starknet.svg: {"sha":"6966fb58e5462ce88db07f028152031d495f9b4f","size":546}
+     0xbow-…site:src/assets/icons/susds.svg: {"sha":"66835d0a8251b9617bdbeba2e4471bf54fd5f8de","size":1275}
+     0xbow-…site:src/assets/icons/usd1.svg: {"sha":"b938d56e3fb5afbfaee46c087ff0a688154ff094","size":6951}
+     0xbow-…site:src/assets/icons/usdc.svg: {"sha":"658054d59452dd3a7e58d2f3b76c5f629c0f9638","size":1597}
+     0xbow-…site:src/assets/icons/usde.svg: {"sha":"a0a8c1efa5a76345776907ef43fb6a464742ee34","size":2809}
+     0xbow-…site:src/assets/icons/usds.svg: {"sha":"a420f4315353ccd2bac304116b4277f0957ef0b5","size":1171}
+     0xbow-…site:src/assets/icons/usdt.svg: {"sha":"fac5172475a46a58c8e0020152479956996b94e6","size":808}
+     0xbow-…site:src/assets/icons/wbtc.svg: {"sha":"ea258cc6fd2651f1bb3c6e512932eddf0027dda6","size":1686}
+     0xbow-…site:src/assets/icons/woeth.svg: {"sha":"b35894f0988d9c15874193b2aaac61d428687c0d","size":3031}
+     0xbow-…site:src/assets/icons/wsteth.svg: {"sha":"db12efecd1e0b476ebd07920f9ee461c3b1b1c04","size":1485}
+     0xbow-…site:src/assets/icons/yusnd.svg: {"sha":"e8f52c24e794e24966e5bbd49d49087392dbc1db","size":2531}
+     0xbow-…site:src/assets/react.svg: {"sha":"6c87de9bb3358469122cc991d5cf578927246184","size":4126}
+     0xbow-…site:src/assets/tree.svg: {"sha":"334bf77590ef1c71e59f90ac321994995c6fe6f2","size":2771}
+     0xbow-…site:src/components/ActivityTable.tsx: {"sha":"6c0cc8a9252b2c96be81f2c174e2953bed0658d4","size":9400}
+     0xbow-…site:src/components/AdvancedNavigation.tsx: {"sha":"8db7953b217c4ec5363b5d76f1d84f534199cf40","size":1329}
+     0xbow-…site:src/components/AdvancedViewContainer.tsx: {"sha":"153755b50126bc1d5a971a861c53ac752c9b24eb","size":292}
+     0xbow-…site:src/components/AssetSelect.tsx: {"sha":"db4bc3130c6237eea665700f8722238e538e63d7","size":4590}
+     0xbow-…site:src/components/BackButton.tsx: {"sha":"d589445f4c0329a5632f4b1ca38f65f104966613","size":1123}
+     0xbow-…site:src/components/BaseModal.tsx: {"sha":"fb5c2fc16eacc63f04e97d1ae343bdf364173fc3","size":6123}
+     0xbow-…site:src/components/ChainFilterSelect.tsx: {"sha":"0375dd3bb6c13201d2928bb52715e7a00208df89","size":5233}
+     0xbow-…site:src/components/ChainSelect.tsx: {"sha":"26ee64bddd1002b9674969ed6cbf313f7b7a0cbf","size":6356}
+     0xbow-…site:src/components/CustomRpcButton.tsx: {"sha":"ed4bc14835156499c01ff5f2f03fb15d74b981a9","size":2397}
+     0xbow-…site:src/components/DepositAssetSelect.tsx: {"sha":"61741219c5ab261b3095b781ab43ac7907dfad99","size":1363}
+     0xbow-…site:src/components/Disclaimer.tsx: {"sha":"40eca64b397d8915b4af092a00e5424e04c0e978","size":3153}
+     0xbow-…site:src/components/DottedMenu.tsx: {"sha":"59f006acb1ae0f6752c4166e38c8d8d2efc8230e","size":1826}
+     0xbow-…site:src/components/ExtendedTooltip.tsx: {"sha":"f99dceed274b5675fe5ba2c63237f6b8747d60dd","size":984}
+     0xbow-…site:src/components/FeatureFlagInitializer.tsx: {"sha":"ea8194821281744f6f89c64611322f4c035ad045","size":414}
+     0xbow-…site:src/components/InfoTooltip.tsx: {"sha":"3888d4526967cb56fe1ab7f4527646d33c36c38b","size":1319}
+     0xbow-…site:src/components/LayoutComponents.tsx: {"sha":"9eb4cc2a0ea388faaaad2daa73016d20ee207a9a","size":1395}
+     0xbow-…site:src/components/Logo.tsx: {"sha":"dcfd5393761b4df637c713f4389b19f69685e69f","size":157}
+     0xbow-…site:src/components/MaintenanceBanner.tsx: {"sha":"689f577c4170ebdbed5afc3f088e455da9ce8fb3","size":2424}
+     0xbow-…site:src/components/Menu.tsx: {"sha":"27b6b1dd653031306be15f3348bf03087efe0aae","size":10633}
+     0xbow-…site:src/components/NewsletterSubscriptionModal.tsx: {"sha":"fd756a6f133a79263a0f06d3488a0285ba0d5036","size":6483}
+     0xbow-…site:src/components/NotificationToast.tsx: {"sha":"e44ee3001a55a2f8b98dbe2b301f4f73b729f569","size":2175}
+     0xbow-…site:src/components/Pagination.tsx: {"sha":"ea0fd6a1a5435676988ea9c71a1078eb0129840e","size":2038}
+     0xbow-…site:src/components/PoolAccountTable.tsx: {"sha":"47bdf352d4cfdd03db548bef3901c76a432676cd","size":9213}
+     0xbow-…site:src/components/SafeApp/SafeAppWrapper.tsx: {"sha":"6038d927126a0a6782029db5d201d35831895a98","size":1409}
+     0xbow-…site:src/components/SafeApp/index.ts: {"sha":"1439f46ce063bc9c9ea483619a5bc428cae637b3","size":51}
+     0xbow-…site:src/components/SignInButton.tsx: {"sha":"1a7e04dbe7a137427c64d6417f2ccf05e2f1540d","size":566}
+     0xbow-…site:src/components/StatusChip.tsx: {"sha":"c373cff9e5856bfda8403d9eb385e266fcc83659","size":3512}
+     0xbow-…site:src/components/VersionSwitch.tsx: {"sha":"690399a78f8323141835e127f3ac6849646ea65b","size":2095}
+     0xbow-…site:src/components/WithdrawAssetSelect.tsx: {"sha":"be9f97e831871b8f88eaef0b6dcf81c53441f476","size":4673}
+     0xbow-…site:src/components/index.ts: {"sha":"88926ef08df72f8b0de4158748cb6e03c82ab4e9","size":844}
+     0xbow-…site:src/config/chainData.ts: {"sha":"7361783879e400c9867cef4f676eba04fc8f4672","size":27111}
+     0xbow-…site:src/config/constants.ts: {"sha":"bcb20d579f1ac7a9bf79204a4aca04386834d1ce","size":1126}
+     0xbow-…site:src/config/customRpc.ts: {"sha":"44f607dd1f24ed588fd4754f2fc0192e56011288","size":25898}
+     0xbow-…site:src/config/env.ts: {"sha":"c579f74475ad108008b6340f042367b47ebadfe0","size":1886}
+     0xbow-…site:src/config/fonts.ts: {"sha":"834fd80f9972ebfc498dc49c4a9842a93eb279a0","size":657}
+     0xbow-…site:src/config/index.ts: {"sha":"004ba7eaecbbb33bd00b02950b03ed062a571b9b","size":369}
+     0xbow-…site:src/config/metadata.ts: {"sha":"c58f1bca65ec979c7d44f1bdfcddea07d7f0a398","size":769}
+     0xbow-…site:src/config/sUSDSAbi.ts: {"sha":"0e116bd1e1b4cb5591590a18a343931801a5e515","size":2426}
+     0xbow-…site:src/config/themes/index.ts: {"sha":"cf418e445ca9288fe5f3ac6ce180ceff8f8159ca","size":285}
+     0xbow-…site:src/config/themes/muiThemeConfig.ts: {"sha":"aa3d4429782af9e5d90a7db144b00a2b3a77cb82","size":8009}
+     0xbow-…site:src/config/themes/rainbowTheme.ts: {"sha":"805754ef80ee50386bebfd8b8aec578d076b1284","size":1724}
+     0xbow-…site:src/config/themes/theme.ts: {"sha":"38cb30374859b8bc2256fcf6bc25e244162938ba","size":1955}
+     0xbow-…site:src/config/wagmiConfig.ts: {"sha":"55082c5e53efdd7793fb7df916a3cf36f563cc3f","size":2179}
+     0xbow-…site:src/config/woethAbi.ts: {"sha":"4c43f49a227662285c1c41de02cf343f944ea53b","size":850}
+     0xbow-…site:src/config/yusndAbi.ts: {"sha":"3a050477dd25cac78f392f92384139d56b1a0c2c","size":924}
+     0xbow-…site:src/containers/ActionMenu.tsx: {"sha":"d3a7c74c0cbfd3e741dcd967686b9478942e66f0","size":318}
+     0xbow-…site:src/containers/ActivityFull.tsx: {"sha":"47fbf77812b2480a30ef77356608b13812a99b4c","size":2306}
+     0xbow-…site:src/containers/ActivityPreview.tsx: {"sha":"9306501dadaa52143c1c87bea4c2b3e0497c1f2b","size":12116}
+     0xbow-…site:src/containers/AllPoolAccountsPreview.tsx: {"sha":"cbef914d61f05b27893e685fcdff3929d4788e67","size":11804}
+     0xbow-…site:src/containers/AllPoolsStats.tsx: {"sha":"12354fd0c9d7c6df418cafe1ba234126087dbee8","size":44554}
+     0xbow-…site:src/containers/ChainFilterSelect.tsx: {"sha":"6acc0a39c464b1818f37a210eedf943c39906257","size":5093}
+     0xbow-…site:src/containers/ChainTokenSelector.tsx: {"sha":"f369b903b14839e34ef4511a34a10ed6e781b7ed","size":12955}
+     0xbow-…site:src/containers/CreateHistoryFile.tsx: {"sha":"adc3b09bf4cec92095444acf5d2cd3a49917e661","size":9733}
+     0xbow-…site:src/containers/Footer.tsx: {"sha":"516588347dcabcf8544e198bcc581435daae90fc","size":5482}
+     0xbow-…site:src/containers/GlobalPool.tsx: {"sha":"1db1433dc2704792d96ebbeaa823b36b7dff6013","size":2781}
+     0xbow-…site:src/containers/Header.tsx: {"sha":"4235eb89ee36f653be1d374fffe58f6215e9ca40","size":2878}
+     0xbow-…site:src/containers/LoadHistoryFile.tsx: {"sha":"7c2b7a7409e190eea1ed369834fe593d61a52e33","size":5102}
+     0xbow-…site:src/containers/Main.tsx: {"sha":"1a2c4dd56356ee59a5c20939dd3432a73f7d0989","size":639}
+     0xbow-…site:src/containers/Modals/ActivityDetails/ActivityDetails.tsx: {"sha":"5ce938f5aae1df3606d821adc0fbc6e3e7c7d522","size":1173}
+     0xbow-…site:src/containers/Modals/ActivityDetails/DataSection.tsx: {"sha":"6a2ac1668ef6a992d86be0967334958a144de73a","size":6891}
+     0xbow-…site:src/containers/Modals/ActivityDetails/Resume.tsx: {"sha":"c75b05d45460911f96dc20b6eb0f6c1e8e201e55","size":2792}
+     0xbow-…site:src/containers/Modals/ActivityDetails/Transaction.tsx: {"sha":"ae57204651ede401c623be4cc67a218c3956a5cf","size":1833}
+     0xbow-…site:src/containers/Modals/ActivityDetails/index.ts: {"sha":"2cc14895e87eca1eb9e5177ebb01a8a98317fb74","size":35}
+     0xbow-…site:src/containers/Modals/Connect.tsx: {"sha":"5f1c77a778fb1089b0121a3fbfbf5825bf6d2127","size":4305}
+     0xbow-…site:src/containers/Modals/CustomRpc/CustomRpc.tsx: {"sha":"9c48e477e065e75f3d18742c9abf281f9269e604","size":21606}
+     0xbow-…site:src/containers/Modals/CustomRpc/index.tsx: {"sha":"8b38c00999f61ec53589a3d0b6630cf2b31c814c","size":29}
+     0xbow-…site:src/containers/Modals/Deposit/Deposit.tsx: {"sha":"c41565d17a585874399ffd46308194cb046bd28f","size":274}
+     0xbow-…site:src/containers/Modals/Deposit/DepositForm.tsx: {"sha":"3437ced2fdc8531c7a923e98e955a3948489648c","size":35924}
+     0xbow-…site:src/containers/Modals/Deposit/index.ts: {"sha":"005f7823faba7974a686744a57ba3639106dc009","size":58}
+     0xbow-…site:src/containers/Modals/ExitConfirm/ExitConfirm.tsx: {"sha":"ab7f2c0893a1dc0508760c21d190c2651ad41e90","size":3659}
+     0xbow-…site:src/containers/Modals/ExitConfirm/index.tsx: {"sha":"6dfecae27f5a6cc14d38a131f58033b274089ebb","size":50}
+     0xbow-…site:src/containers/Modals/GeneratingZkProof/AnimatedTree.tsx: {"sha":"d6f2de4949ad1ee6504afe2d9da4e6261af73cf2","size":5393}
+     0xbow-…site:src/containers/Modals/GeneratingZkProof/Generating.tsx: {"sha":"beb3d523294bde325521a80840b33f05d4674046","size":5736}
+     0xbow-…site:src/containers/Modals/GeneratingZkProof/index.ts: {"sha":"0d4220c72e747f398a191dc6d3cf2a3f2a19d726","size":30}
+     0xbow-…site:src/containers/Modals/LinksSection.tsx: {"sha":"9699aeead28a5d918b6507e5d4a42e0bc2027093","size":1527}
+     0xbow-…site:src/containers/Modals/PoolDetails/DetailsButtons.tsx: {"sha":"01a9bfeacd63fa9189ea067f40e3a20e17da1d06","size":2213}
+     0xbow-…site:src/containers/Modals/PoolDetails/DetailsHeader.tsx: {"sha":"5794d7a1359f8cf48bd2dcb0278100400f4f7774","size":1970}
+     0xbow-…site:src/containers/Modals/PoolDetails/Resume.tsx: {"sha":"a601a1aa29fbf813f31ead512faf6325b7bd6184","size":1781}
+     0xbow-…site:src/containers/Modals/PoolDetails/WithdrawalsTable.tsx: {"sha":"fc7db4cffe1de31499893f00fb6ae814c4cbef9a","size":5825}
+     0xbow-…site:src/containers/Modals/PoolDetails/index.tsx: {"sha":"51c6305909f0d650ab01a579a324364206e22352","size":1149}
+     0xbow-…site:src/containers/Modals/Processing/DataSection.tsx: {"sha":"392b401d1e876d57226c5938fd213229f3553f8d","size":1930}
+     0xbow-…site:src/containers/Modals/Processing/Processing.tsx: {"sha":"4ee92f64fb8c2fc52306c393d5ef3680e9ae1dc9","size":3270}
+     0xbow-…site:src/containers/Modals/Processing/index.ts: {"sha":"17b4662c981c2def6b67219c1e3947b0d55361a8","size":30}
+     0xbow-…site:src/containers/Modals/Review/DataSection.tsx: {"sha":"2cae8fda6e834d1e273961894244f34a752d0fd8","size":17193}
+     0xbow-…site:src/containers/Modals/Review/ExitMessage.tsx: {"sha":"ac1c747c946102cfa91e77adf3a1bc4d350eff69","size":1188}
+     0xbow-…site:src/containers/Modals/Review/FeeBreakdown.tsx: {"sha":"bcd146b6987dc20651ba1e1a8513944741588597","size":9429}
+     0xbow-…site:src/containers/Modals/Review/PoolAccountSection.tsx: {"sha":"44212758672b0eca4f2ef8add082c107b5562cbb","size":3820}
+     0xbow-…site:src/containers/Modals/Review/Review.tsx: {"sha":"47ff05df02fd0c00785f30b4f6880f66a883c1dd","size":11880}
+     0xbow-…site:src/containers/Modals/Review/index.ts: {"sha":"591a2c623aeb334af027270abf4dea842bab045b","size":26}
+     0xbow-…site:src/containers/Modals/SelfReport/SelfReport.tsx: {"sha":"761d0fad122178ffdeef0d535da5654effb3c45e","size":4855}
+     0xbow-…site:src/containers/Modals/SelfReport/index.tsx: {"sha":"ad05d8ec39d3dfd4ae6e372407b353ba86eb69d4","size":30}
+     0xbow-…site:src/containers/Modals/Success/Success.tsx: {"sha":"6616b4985365fc8758b5aed5242966ea535e8693","size":1450}
+     0xbow-…site:src/containers/Modals/Success/ValueSection.tsx: {"sha":"84d779083e3da15efe2487fefcd8f93f28b30abf","size":3563}
+     0xbow-…site:src/containers/Modals/Success/index.ts: {"sha":"21ceccf0ace3a41a097de59b18dd033beeb0f9ee","size":27}
+     0xbow-…site:src/containers/Modals/Withdraw/AmountInputSection.tsx: {"sha":"5393d19ab3b20ab7d7ee50616a96cd53a4c0f628","size":4911}
+     0xbow-…site:src/containers/Modals/Withdraw/PoolAccountSelectorSection.tsx: {"sha":"6b1cdd19050f17beb9077f4bf97511fb56a58d2d","size":1566}
+     0xbow-…site:src/containers/Modals/Withdraw/RelayerSelectorSection.tsx: {"sha":"4bd33132521d689100849c82888fe535986084f4","size":3164}
+     0xbow-…site:src/containers/Modals/Withdraw/Withdraw.tsx: {"sha":"a35cfda0f6c4aa0145c94a374fa25c3398bdb90e","size":279}
+     0xbow-…site:src/containers/Modals/Withdraw/WithdrawForm.tsx: {"sha":"9cc0763cc92dc1fcb1c2ef5b5019b55ab5c36a73","size":18407}
+     0xbow-…site:src/containers/Modals/Withdraw/index.ts: {"sha":"fab33deb49ab673d500dc9caea1c65bae0bc8fd3","size":60}
+     0xbow-…site:src/containers/Modals/index.tsx: {"sha":"4d0621fb48454c4390819ffb2862c84092fdc2a4","size":1084}
+     0xbow-…site:src/containers/NotificationContainer.tsx: {"sha":"8b67354a7d7529495c462e20d1c7a213d5bafe29","size":957}
+     0xbow-…site:src/containers/PoolAccountsFull.tsx: {"sha":"5b00ed803a647299268c999d00e88c3ac0b66c3c","size":3588}
+     0xbow-…site:src/containers/PoolAccountsPreview.tsx: {"sha":"92df8c26f61d3a58699c546dfa25f9909a7986cf","size":5230}
+     0xbow-…site:src/containers/SeedPhraseForm.tsx: {"sha":"456023a76da2df2b3ac296202851024744b25b3e","size":16430}
+     0xbow-…site:src/containers/UserPoolsStats.tsx: {"sha":"94b4926c61e9192acade34d090b5d035ab259791","size":18613}
+     0xbow-…site:src/containers/Welcome.tsx: {"sha":"a6e42c6ee90b3fca63eead397c2c48711771b555","size":17317}
+     0xbow-…site:src/containers/index.ts: {"sha":"1a22759fbbe8000a4335cec91f8d3601f67454bd","size":621}
+     0xbow-…site:src/contexts/QuoteContext.tsx: {"sha":"8992629d14dc6d2ddc8d473bc47b53f8eb17213c","size":6168}
+     0xbow-…site:src/hooks/context/useAccountContext.ts: {"sha":"fa7c5a9b86439796f85e68fac05cab3669d91bd0","size":338}
+     0xbow-…site:src/hooks/context/useAuthContext.ts: {"sha":"770dcf28fd0383a56eb6bcd7992ba0b9f3dfb711","size":321}
+     0xbow-…site:src/hooks/context/useChainContext.ts: {"sha":"2d50c2bd61bdff2ba645e0908c472e50bb9088df","size":327}
+     0xbow-…site:src/hooks/context/useNotificationsContext.ts: {"sha":"e8e31e6379324363a80278edfdd814503e92b818","size":337}
+     0xbow-…site:src/hooks/context/usePoolAccountsContext.ts: {"sha":"5da6f1b762a91a897f28d1f5bbb7af6dff240fe5","size":369}
+     0xbow-…site:src/hooks/index.ts: {"sha":"19f713fc02cdeab9b0cc5508ab5c5add02d5d56c","size":1037}
+     0xbow-…site:src/hooks/useASP.ts: {"sha":"028fceef6a370e5a54659c9b3c40aea07a248e01","size":6557}
+     0xbow-…site:src/hooks/useAccountManager.ts: {"sha":"06e4a4d7299f7234b472c8a0d9ffe25ada7e50a5","size":3572}
+     0xbow-…site:src/hooks/useAccountType.ts: {"sha":"8559c8de5eea3193597a19f586c1012053a8a8b6","size":5326}
+     0xbow-…site:src/hooks/useActivityAssetPrice.ts: {"sha":"433682234a58a3053190b1df8e9a9023ddd327e0","size":2176}
+     0xbow-…site:src/hooks/useAdvancedView.ts: {"sha":"c877194e8fee7a1b3567a038aada00f511524077","size":3084}
+     0xbow-…site:src/hooks/useCircuitPreloader.ts: {"sha":"af6565c1ae11f9f8667f60d0ee99557cacaf5e81","size":1687}
+     0xbow-…site:src/hooks/useCustomConnect.tsx: {"sha":"80b82e2ba20e707ea089e7a7a0a1789d4624c8bc","size":1709}
+     0xbow-…site:src/hooks/useDeposit.ts: {"sha":"eebe29bac509be688d62a960786ed44ae93241e6","size":26627}
+     0xbow-…site:src/hooks/useExit.ts: {"sha":"26d2fb4025cdcb31c56e147c238a542faf7fee9c","size":12934}
+     0xbow-…site:src/hooks/useExternalServices.ts: {"sha":"af67d95af8796cf350a31a428e731cc2f4246f1d","size":860}
+     0xbow-…site:src/hooks/useFeatureFlag.ts: {"sha":"e0e92af8780b54e300bc09fa32fee30a7aca63c1","size":1428}
+     0xbow-…site:src/hooks/useGlobalASP.ts: {"sha":"dfbe58365bc6d735c6237e9762ab481bcdc83aba","size":9693}
+     0xbow-…site:src/hooks/useGoTo.ts: {"sha":"4aef8489e45ed1dbe585ff1fbee72ab1c01fc619","size":344}
+     0xbow-…site:src/hooks/useModal.ts: {"sha":"f03470d228b2ecc9ecb45634af864ea501a99771","size":298}
+     0xbow-…site:src/hooks/useRelayer.ts: {"sha":"fb636a4f2e95311b134d3aab6b8f39fc960d5250","size":1428}
+     0xbow-…site:src/hooks/useRequestQuote.ts: {"sha":"3bead0743d47bfa89b389bf74a9be94a22fec502","size":13699}
+     0xbow-…site:src/hooks/useSafeApp.ts: {"sha":"cb40980e4f9a6b5ef28b8ffc3613adf4c2da51ce","size":953}
+     0xbow-…site:src/hooks/useSafeTransactions.ts: {"sha":"7603da691ddb4fdf96ec8f56e5e7cef771558d8c","size":3184}
+     0xbow-…site:src/hooks/useSelfReport.ts: {"sha":"afb9e0cb660274309da2696ead8b8b900bde1ada","size":2723}
+     0xbow-…site:src/hooks/useStore.ts: {"sha":"1d49a9a3adf10606d54e34cd497e11bea3114193","size":334}
+     0xbow-…site:src/hooks/useTransactionFee.ts: {"sha":"f66860889d0cca94b58d9e268a6a4a96be3da3e6","size":1288}
+     0xbow-…site:src/hooks/useWithdraw.ts: {"sha":"bd309b7ddd1239f8cd727be9bfd2771f4dddf6ee","size":22439}
+     0xbow-…site:src/hooks/useZKProofWorker.ts: {"sha":"2700b0192978a84fa8970203ca6fdeb3672643cb","size":3556}
+     0xbow-…site:src/instrumentation-client.ts: {"sha":"90387c790d3c4dbc7447a361a3d41efa2d0800c4","size":791}
+     0xbow-…site:src/instrumentation.ts: {"sha":"8aff09f087d02cf9dd569f816ead21f24384aa84","size":328}
+     0xbow-…site:src/middleware.ts: {"sha":"729c525766ac3341ba87c305b29d1f07a906f767","size":966}
+     0xbow-…site:src/migration/api/migrationRelayerClient.ts: {"sha":"64ebf65148e51405096430a6585e280910afb39d","size":7888}
+     0xbow-…site:src/migration/api/mockMigrationRelayerClient.ts: {"sha":"4be11bd23331039ae13aa76f495818a9e05c4b1f","size":2863}
+     0xbow-…site:src/migration/config/runtime.ts: {"sha":"364e5d83815c3e98148b6fcf63d39d3c5fe07f87","size":721}
+     0xbow-…site:src/migration/hooks/useMigration.tsx: {"sha":"ee36ce3401cffdc8a89995a74b0bd927068a9af4","size":8479}
+     0xbow-…site:src/migration/hooks/useMigrationRelayer.ts: {"sha":"c0953592a610141c6b7d72674237daf04587cca0","size":1011}
+     0xbow-…site:src/migration/index.ts: {"sha":"3deb74ca92377e329c004bb663fc869bb7d46cf1","size":60}
+     0xbow-…site:src/migration/proof/buildMigrationProofs.ts: {"sha":"84932e9c515a7122315af2f1e3c16900b6ba0d35","size":6382}
+     0xbow-…site:src/migration/proof/buildMulticallPayloads.ts: {"sha":"85e4478de43544e6b45740d6856429aad5babf55","size":3001}
+     0xbow-…site:src/migration/state/buildMigrationReadinessSnapshot.ts: {"sha":"88d4c5f58ce4d2d3d92d3b9a968d7c69a7e6e48e","size":3601}
+     0xbow-…site:src/migration/types/migration.ts: {"sha":"4d932d7db6bccc6a6c0fe81af6a8413fc84d9dd4","size":1644}
+     0xbow-…site:src/migration/types/relayer.ts: {"sha":"9d192693ed1467a45d5695a23b594b7dd1e6bfac","size":897}
+     0xbow-…site:src/migration/ui/MigrationBanner.tsx: {"sha":"4fb7a0275ef52b7d4bc8921ff9a6e6b2c87c0603","size":3114}
+     0xbow-…site:src/migration/ui/MigrationGate.tsx: {"sha":"eaafabc7d2754438dca458edf135fbd6cd8b4fa1","size":565}
+     0xbow-…site:src/migration/ui/MigrationModal.tsx: {"sha":"91c5995a631f1d0695692206d9bcf6e48cae26d3","size":5534}
+     0xbow-…site:src/migration/ui/index.ts: {"sha":"c4f7104c7f02ec7a8f8206c29335b7d6e1e58d33","size":102}
+     0xbow-…site:src/migration/utils/asp.ts: {"sha":"c4ea810de4039d7777c07ef056acd78dd3d2444a","size":4525}
+     0xbow-…site:src/migration/utils/constants.ts: {"sha":"1b80308642266d6c05d235087b419fbe1fb14a3f","size":1402}
+     0xbow-…site:src/migration/utils/executeMigrationFlow.ts: {"sha":"86378f03cdf18747dd70aaecb08596c807b83475","size":2144}
+     0xbow-…site:src/migration/utils/fetchDeclinedLabels.ts: {"sha":"f8b13c20cb9ac5ecb8b620eb32d9d1c99757d13c","size":3096}
+     0xbow-…site:src/migration/utils/helpers.ts: {"sha":"78b8a8aac06433629b149c79519ade4180956208","size":4507}
+     0xbow-…site:src/migration/utils/misc.ts: {"sha":"2f7759a7a1b9708d1bb937b78a0812b7d00ed2d1","size":602}
+     0xbow-…site:src/providers/AccountProvider.tsx: {"sha":"ab4311803edc6b914fd3dca466c2000a8600359c","size":20209}
+     0xbow-…site:src/providers/AuthProvider.tsx: {"sha":"57d9b2da4e53f7b90171fcc19c1b2c235ff53dfe","size":2027}
+     0xbow-…site:src/providers/ChainProvider.tsx: {"sha":"409c652f1fa32779fc36fc99d56a6636e098a96b","size":14771}
+     0xbow-…site:src/providers/CircuitProvider.tsx: {"sha":"45093b0c3738887c2215c100799d351eb326b063","size":853}
+     0xbow-…site:src/providers/ModalProvider.tsx: {"sha":"77c762034eb4ff7b31d7897633202ceaeef1a8cd","size":1063}
+     0xbow-…site:src/providers/NotificationProvider.tsx: {"sha":"829977ae8e20c2d6bb7997a78cc260f153ce7ccd","size":1480}
+     0xbow-…site:src/providers/PoolAccountsProvider.tsx: {"sha":"5e332f8d84a2f8a49fdafcdb6e1aa9fd1c61aea1","size":6081}
+     0xbow-…site:src/providers/SafeProvider.tsx: {"sha":"21bc20781d26ca3ed01a2657db3016c17e768349","size":274}
+     0xbow-…site:src/providers/ThemeProvider.tsx: {"sha":"44dc8b56e2b6b5a56ffb5f574b1a9a4853b70472","size":869}
+     0xbow-…site:src/providers/WalletProvider.tsx: {"sha":"9101f4d0e4e7ff97881efa0d1ceb7840e32eecc6","size":826}
+     0xbow-…site:src/providers/index.tsx: {"sha":"763821b806e81a06740047528bc2c22b1a17c61e","size":1566}
+     0xbow-…site:src/types/asp.ts: {"sha":"1dca7b99971e95a400aa14d8fba8407179a8d383","size":3525}
+     0xbow-…site:src/types/config.ts: {"sha":"894033b26dca1e6406b0cc037cc11d30120fffe0","size":938}
+     0xbow-…site:src/types/cookies.ts: {"sha":"72247c41625624af554435a8a55024f3cb0d7d49","size":257}
+     0xbow-…site:src/types/data.ts: {"sha":"71a1d9f53562df514b9fbaaa4d83759630193c09","size":187}
+     0xbow-…site:src/types/declarations/customTheme.d.ts: {"sha":"647220e0ba46f9255d9ea8b0eaa112049e99815a","size":640}
+     0xbow-…site:src/types/declarations/wasm.d.ts: {"sha":"63cc26f5f85809a9fc46314ddb876d83a382ea32","size":79}
+     0xbow-…site:src/types/declarations/zkey.d.ts: {"sha":"824b57ea4575568a4a54e7850122884a00aa96d2","size":79}
+     0xbow-…site:src/types/error.ts: {"sha":"dd338bb1b3e556fc669bc2b7d55d2c7c3f513a19","size":136}
+     0xbow-…site:src/types/events.ts: {"sha":"1a2a9fca947307e771dfb82d7b81d219cd896087","size":1574}
+     0xbow-…site:src/types/index.ts: {"sha":"cd071cb169123bb47878d6f97ea743371ed7c26f","size":339}
+     0xbow-…site:src/types/modal.ts: {"sha":"2ba6bc9cae7b242a10f419a31a5bd691039c8796","size":475}
+     0xbow-…site:src/types/notification.ts: {"sha":"a7017984487ada0c4de3efa03486920735179d0b","size":212}
+     0xbow-…site:src/types/point.ts: {"sha":"cd6cdaf90d9414ebb3aff5a4e78cfcf1071703b5","size":77}
+     0xbow-…site:src/types/poolAccount.ts: {"sha":"d6a07d8eecfebd675115b4a01a949bed0ea3c2dc","size":824}
+     0xbow-…site:src/types/proof.ts: {"sha":"0f604b2219f7fdcb0480a9b99bb74479b9b1ae5a","size":465}
+     0xbow-…site:src/types/relayer.ts: {"sha":"60b69b0f3a5f1a4cff2fd8c8fc48c5396b32be13","size":4088}
+     0xbow-…site:src/types/sdk.ts: {"sha":"a633e2d401f02849eca6eeaf0e897e354fc03960","size":287}
+     0xbow-…site:src/types/theme.ts: {"sha":"60ba8ad7cc24bc4cb83a817f320a8e7696352173","size":627}
+     0xbow-…site:src/utils/abi.ts: {"sha":"11b9b5ec21e5cf41a7e929159c284ab3d74520fe","size":28774}
+     0xbow-…site:src/utils/accountStatus.ts: {"sha":"58dee807a427f890b811035f01c8f950f7b5a958","size":1722}
+     0xbow-…site:src/utils/allowance.ts: {"sha":"dbca276caafa5ead9072e96fadc7fd86d3697718","size":1562}
+     0xbow-…site:src/utils/alternativeTokenDeposit.ts: {"sha":"6855dce5699bd67bb1898561d41431f2c347d023","size":4892}
+     0xbow-…site:src/utils/anonymitySet.ts: {"sha":"2f5a4591afd3161c4a5710a3f69a7d24f054a96c","size":1662}
+     0xbow-…site:src/utils/aspClient.ts: {"sha":"3a8696df386c9dd47ff552dcb23e2ff9aa82b5e8","size":7748}
+     0xbow-…site:src/utils/blockAnchors.ts: {"sha":"a071cbb4ef44afe883c05dc500badbc285c0fbc2","size":8569}
+     0xbow-…site:src/utils/blockTimestamps.ts: {"sha":"c056fb1b7b719c83994b3de2bdf981a113e7d289","size":10619}
+     0xbow-…site:src/utils/calculateDeposits.ts: {"sha":"ccee905e45cae36dd8b008aba20a8340d95bf59b","size":833}
+     0xbow-…site:src/utils/clipboard.ts: {"sha":"9671c83004dd86482217a0428dcb62e2fecf1449","size":3809}
+     0xbow-…site:src/utils/dataService.ts: {"sha":"8c8db7933d9c8daea6659e31b2f80848954c8325","size":3548}
+     0xbow-…site:src/utils/eip7702.ts: {"sha":"3ff13e196d7327e71d91ac3c34e4065e96b59ba9","size":6763}
+     0xbow-…site:src/utils/fetchTokenPrice.ts: {"sha":"e9c810a46b08edd1a64c714547a4ae298927c54e","size":6877}
+     0xbow-…site:src/utils/format.ts: {"sha":"cfd162bdcf91d86112f94988bb7768fa822086d6","size":4271}
+     0xbow-…site:src/utils/index.ts: {"sha":"d3b5dbf80c9ce76a99a9b2bcfac1612837e1a844","size":749}
+     0xbow-…site:src/utils/logTimestampFill.ts: {"sha":"c8d08011f7437c2db5418595f2ce94e9046c45a6","size":9009}
+     0xbow-…site:src/utils/misc.ts: {"sha":"b04f1ae4bf93b404c2829bc93f45375c26e6efd6","size":4343}
+     0xbow-…site:src/utils/poolUnits.ts: {"sha":"d91f170da473d3c933150afb51164e8f2cb8621d","size":2641}
+     0xbow-…site:src/utils/poolUtils.ts: {"sha":"f1a150b94cc1a5cc3735c4e141e70708ad693a9f","size":2136}
+     0xbow-…site:src/utils/priceFreshness.ts: {"sha":"ae745340d40f04005018c16d62ef19a6cb68516a","size":930}
+     0xbow-…site:src/utils/proof.ts: {"sha":"6d827993e594dcb3af10c2e402fbaabd20e7a2b9","size":3358}
+     0xbow-…site:src/utils/quotePhases.ts: {"sha":"2d11e9968e24aa585c15c5cf3e2c103805ef651e","size":5901}
+     0xbow-…site:src/utils/relayedReceipt.ts: {"sha":"bf8379b8c59e4af1cd6572739f9c365e36a8caac","size":11844}
+     0xbow-…site:src/utils/relayerClient.ts: {"sha":"6c089d785a0e16f161c13c121500698c8345df0f","size":2716}
+     0xbow-…site:src/utils/router.ts: {"sha":"b6aabf9ec21a7dc333e5f8a9c39e3b9635a82cf7","size":691}
+     0xbow-…site:src/utils/sUSDSYield.ts: {"sha":"1d874f3e60c91b55e37ccde2f9e16fb9a5d83556","size":3296}
+     0xbow-…site:src/utils/safe.ts: {"sha":"b3bca399a623ec68cfdc6b0cf5215634bee5b806","size":6631}
+     0xbow-…site:src/utils/sdk.ts: {"sha":"4e32989ce89aef606a906ea74b61712a16fb56b7","size":18193}
+     0xbow-…site:src/utils/seedPhrase.ts: {"sha":"af828c682fe4e0773665194db5ba06f056c62d1f","size":911}
+     0xbow-…site:src/utils/seedSignature.ts: {"sha":"30a0a53fe16209df888cb6535c9bf3e8019957fc","size":2432}
+     0xbow-…site:src/utils/selectedPoolAccount.ts: {"sha":"876b24313f16ef4c31cc197f8f16a562a7cfcad9","size":1942}
+     0xbow-…site:src/utils/smartWallets.ts: {"sha":"6e4a23a8270b5a2779c7cf1ad3cd9d5ef6e9d63d","size":2180}
+     0xbow-…site:src/utils/successPoolAccount.ts: {"sha":"4b86b868be8643f5545aa9f115472ad5a2eae264","size":731}
+     0xbow-…site:src/utils/telemetry.ts: {"sha":"8e53d35378ebbf632f622ffdc303572d48718de3","size":2380}
+     0xbow-…site:src/utils/v2Link.ts: {"sha":"dff579fa20766c6355c02c13fab21467c6e929e5","size":442}
+     0xbow-…site:src/utils/variables.ts: {"sha":"9634d1f543dd2f6de47452cfe02b158f5d081764","size":535}
+     0xbow-…site:src/utils/walletSeed.ts: {"sha":"b6a02dc59e558dbc7b2798a8fb75348466aa690b","size":3014}
+     0xbow-…site:src/utils/withdraw.ts: {"sha":"c47b3ca4fafcd3fc61c6b63d2a038c6be61256dc","size":1017}
+     0xbow-…site:src/workers/zkProofWorker.ts: {"sha":"a5e22bb763879613c9efd3ef91d70ea7bb9b082e","size":3290}
    }
```

# Diff at Mon, 07 Dec 2026 10:11:27 GMT:

- id: 567dd671
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1793703248
- current timestamp: 1793703248

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1793703248 (main branch discovery), not current.

```diff
    contract WithdrawalVerifier (eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d) [privacy-pools/WithdrawalVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract RagequitVerifier (eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6) [privacy-pools/CommitmentVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs.
      values.$precompiles:
+        ["bn254Add","bn254Mul","bn254Pairing"]
    }
```

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0x89f2b86ff7410174e0406260098653e4497c99c6

# Diff at Thu, 03 Dec 2026 12:03:38 GMT:

- id: 4d5039b7
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@2e23e0d06cc2f6fb5ec0a5960885d37bd3fb88b8
- current timestamp: 1796299418

## Description

Start monitoring published audit reports

## Offchain changes

```diff
    audits {
+     0xbow-…core:audit/circuits_audit_oxorio.md: {"sha":"6aeca054627c981ca5feab8d818d7a48c171e44d","size":31805}
+     0xbow-…core:audit/contracts_audit_auditware.md: {"sha":"9c04af78a873d225e60ad0859803d8fca9d4d7b2","size":876437}
+     0xbow-…core:audit/contracts_audit_oxorio.md: {"sha":"0df476f14cf23fa32986ceab614f9ff0281c2a8f","size":39620}
+     0xbow-…core:audit/entrypoint_upgrade_audit_oxorio.md: {"sha":"49403a617792cd40d2b6f4bbea58aec1c699d1fb","size":23398}
    }
```

# Diff at Tue, 03 Nov 2026 15:45:08 GMT:

- id: cffa8f6b
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@5dabdf7cb402311ede1c313c1891f2094a550030 block: 1791570511
- current timestamp: 1793703248

## Description

Increased vetting fee on USDT deposits from 0 to 0.5%.

## Watched changes

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      values.assetConfigFromEntrypoint.vettingFeeBPS:
-        0
+        50
    }
```

Generated with discovered.json: 0x263d36dc127498e35b6f897b00b17e460367a79a

# Diff at Fri, 16 Oct 2026 05:36:52 GMT:

- id: b7517154
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1791570511
- current timestamp: 1791570511

## Description

Ossification review: role holders MEDIUM, new pools classified as asset-plumbing variants (no reset).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1791570511 (main branch discovery), not current.

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      fieldMeta.accessControl.severity:
+        "MEDIUM"
      fieldMeta.ownerRoleMembers.severity:
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x08adbda1d55919b3a8510da943818d5ff391bf5c

# Diff at Fri, 09 Oct 2026 18:29:46 GMT:

- id: efb50891
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@22c541703ff2e8c94ffcd7f942a71969eee3e84d block: 1779964040
- current timestamp: 1791570511

## Description

The ASP postman permission now says that withdrawals must prove against the latest root, so a new root can exclude a deposit or narrow the set.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779964040 (main branch discovery), not current.

```diff
    EOA (eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187) {
    +++ description: None
      receivedPermissions.0.description:
-        "publish new association-set roots and IPFS CIDs used by withdrawals."
+        "publish a new association-set root and its IPFS list at any time. Private withdrawals must prove against the latest root, so a new root can exclude any deposit or narrow the set to a few."
    }
```

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      receivedPermissions.2.description:
-        "publish new association-set roots and IPFS CIDs used by withdrawals."
+        "publish a new association-set root and its IPFS list at any time. Private withdrawals must prove against the latest root, so a new root can exclude any deposit or narrow the set to a few."
    }
```

Generated with discovered.json: 0x1cfdee93b2b289430f4c83042fd841675aa3c0fc

# Diff at Sun, 04 Oct 2026 05:55:35 GMT:

- id: 2c0099f9
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1779964040
- current timestamp: 1779964040

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779964040 (main branch discovery), not current.

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      fieldMeta.registeredPools.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      critical:
-        true
      fieldMeta:
-        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.dead.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x27dcaa2c13f4aa71743d080f753f712074bfb302

# Diff at Wed, 23 Sep 2026 05:56:01 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1779964040
- current timestamp: 1779964040

## Description

Review ossification configuration at the main-branch discovery block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779964040 (main branch discovery), not current.

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      fieldMeta.$admin:
-        {"severity":"HIGH"}
      fieldMeta.accessControl.severity:
-        "HIGH"
      fieldMeta.ownerRoleMembers.severity:
-        "HIGH"
      fieldMeta.aspPostmen.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      critical:
+        true
      fieldMeta:
+        {"GnosisSafe_modules":{"severity":"HIGH"},"$threshold":{"severity":"HIGH"}}
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.ASSET:
-        {"severity":"HIGH"}
      fieldMeta.SCOPE.severity:
-        "HIGH"
      fieldMeta.WITHDRAWAL_VERIFIER.severity:
-        "HIGH"
      fieldMeta.RAGEQUIT_VERIFIER.severity:
-        "HIGH"
      fieldMeta.ENTRYPOINT.severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x3dfc5d4c8375433ec5a08c055736fc21cc94545c

# Diff at Mon, 21 Sep 2026 11:24:05 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@231e4a5828ee5ff5a863f7b80215466ca39a5b1e block: 1779964040
- current timestamp: 1779964040

## Description

ossification re-review: field severities

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779964040 (main branch discovery), not current.

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      fieldMeta.accessControl.severity:
+        "HIGH"
      fieldMeta.aspPostmen.severity:
+        "HIGH"
      fieldMeta.$admin:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.SCOPE.severity:
+        "HIGH"
      fieldMeta.ASSET:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0x45a6c4a1900760be8be0858704b98014c4f3bfe1

# Diff at Fri, 18 Sep 2026 10:24:53 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@e2faf827d006bceee5fb0904599ba325066c7674 block: 1779964040
- current timestamp: 1779964040

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779964040 (main branch discovery), not current.

```diff
    contract WithdrawalVerifier (eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d) [privacy-pools/WithdrawalVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs.
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      fieldMeta.aspPostmen.severity:
-        "HIGH"
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract RagequitVerifier (eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6) [privacy-pools/CommitmentVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs.
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      fieldMeta.WITHDRAWAL_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes withdrawals from this pool."}
      fieldMeta.RAGEQUIT_VERIFIER:
+        {"severity":"HIGH","description":"Groth16 verifier that authorizes ragequits (original-depositor exits) from this pool."}
      fieldMeta.ENTRYPOINT:
+        {"severity":"HIGH","description":"Entrypoint whose latest association-set root every withdrawal proof must match."}
      critical:
+        true
    }
```

Generated with discovered.json: 0x461a6e71a2574a95dbaf1a1f91a45c66c98e1a05

# Diff at Thu, 28 May 2026 10:28:30 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@26f05273885d7018b915500a4ca40ac82f676e4c block: 1779457786
- current timestamp: 1779964040

## Description

two signers change.

## Watched changes

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      values.$members.2:
-        "eth:0x554c5aF96E9e3c05AEC01ce18221d0DD25975aB4"
+        "eth:0x652E36f8EA937c19417380dCDb48D6e4375d13dA"
      values.$members.3:
-        "eth:0x42FEdcd80C8C9694DBc3b2ff0fD48BB8651dfC62"
+        "eth:0xE8A2cC5c2349615D947b9d9fE5D7F144730cAf77"
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1779457786 (main branch discovery), not current.

```diff
    EOA  (eth:0xd76eEb2A6fcf55dc80D046FFbc96D1A2B45AB52E) {
    +++ description: None
      sourceHashes.0:
-        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
+        "0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"
    }
```

Generated with discovered.json: 0xacd792fd23bdfd9f25eab1b5e3422daa22bf351b

# Diff at Mon, 25 May 2026 09:49:02 GMT:

- author: torztomasz (<tomasz.torz@l2beat.com>)
- comparing to: main@639891c3b013ffc79bd0575fa15360dd2e0e6ae1 block: 1777567242
- current timestamp: 1779457786

## Description

Clean up disco configs.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777567242 (main branch discovery), not current.

```diff
    contract WithdrawalVerifier (eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d) [privacy-pools/WithdrawalVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs.
      description:
-        "Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs. The verification key is hardcoded in the contract and there are no privileged roles or mutable configuration."
+        "Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs."
    }
```

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    EOA  (eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187) {
    +++ description: None
      name:
-        "PrivacyPoolsASPPostman"
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management.
      description:
-        "UUPS-upgradeable hub for Privacy Pools. It accepts deposits, relays withdrawals, tracks association-set roots published by the ASP, and maps each supported asset and scope to a pool. Trusting this contract means trusting OWNER_ROLE holders to upgrade it, manage pools and fees, and withdraw fees, and trusting ASP_POSTMAN holders to publish the latest association-set root used by withdrawals."
+        "Main hub for Privacy Pools. Entrypoint for deposits, relayed withdrawals, pool registry/configuration, ASP root updates, fee withdrawal, and wind-down management."
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract RagequitVerifier (eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6) [privacy-pools/CommitmentVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs.
      description:
-        "Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs. The verification key is hardcoded in the contract and there are no privileged roles or mutable configuration."
+        "Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs."
    }
```

```diff
    contract Privacy Pools Multisig (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      name:
-        "PrivacyPoolsAdminSafe"
+        "Privacy Pools Multisig"
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    EOA  (eth:0xd76eEb2A6fcf55dc80D046FFbc96D1A2B45AB52E) {
    +++ description: None
      sourceHashes.0:
-        "0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"
+        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "Native-asset Privacy Pool that escrows ETH commitments for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "Native-asset Privacy Pool that escrows ETH commitments for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      description:
-        "ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
+        "ERC20 Privacy Pool that escrows one asset for one scope. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint."
    }
```

Generated with discovered.json: 0x6f1771d051b135165b4e7c1653ebd3d4b535ddc5

# Diff at Fri, 15 May 2026 12:36:19 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@a5152b9ba7ad7f85f2af3d814f74630fcaa7c917 block: 1777567242
- current timestamp: 1777567242

## Description

Shape hashes update after flattener improvements

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777567242 (main branch discovery), not current.

```diff
    EOA  (eth:0xd76eEb2A6fcf55dc80D046FFbc96D1A2B45AB52E) {
    +++ description: None
      sourceHashes.0:
-        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
+        "0x1f44812af62d28f019e30e8eb2af596fb36c7db9d34576972c0405e110a6ef45"
    }
```

Generated with discovered.json: 0x7ec6f3085e1de8c3f9dcb62235fcb04067d66a6c

# Diff at Fri, 08 May 2026 08:29:06 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@488d190650457a1fba9b18a83f14a17ab8b2c84c block: 1777567242
- current timestamp: 1777567242

## Description

Use the new flattener implementation

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1777567242 (main branch discovery), not current.

```diff
    contract WithdrawalVerifier (eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d) [privacy-pools/WithdrawalVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs. The verification key is hardcoded in the contract and there are no privileged roles or mutable configuration.
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46) [privacy-pools/Entrypoint] {
    +++ description: UUPS-upgradeable hub for Privacy Pools. It accepts deposits, relays withdrawals, tracks association-set roots published by the ASP, and maps each supported asset and scope to a pool. Trusting this contract means trusting OWNER_ROLE holders to upgrade it, manage pools and fees, and withdraw fees, and trusting ASP_POSTMAN holders to publish the latest association-set root used by withdrawals.
      sourceHashes.0:
-        "0x29faf4889af43049c742ca34aeff493c079c023986c7f794a3dbfe3b1c642d09"
+        "0xf66f390c3291bc5b8725bf8fa36d64494b91e8cfb2b717b52e85adcc68dcdd50"
      sourceHashes.1:
-        "0x2a185e630005e18ddf039fbf7c694eaa05c51c5497249d11744f1146a8ac64df"
+        "0xc0803a56928ed2a65accbfc22d51bd281c0eb4a0e377078e13b26d12153628ec"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract RagequitVerifier (eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6) [privacy-pools/CommitmentVerifier] {
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs. The verification key is hardcoded in the contract and there are no privileged roles or mutable configuration.
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolsAdminSafe (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
      deployerAddress:
+        "eth:0x42FEdcd80C8C9694DBc3b2ff0fD48BB8651dfC62"
    }
```

```diff
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    EOA  (eth:0xd76eEb2A6fcf55dc80D046FFbc96D1A2B45AB52E) {
    +++ description: None
      sourceHashes.0:
-        "0x41c6ce964a4ef3e910f9ddf78152734dae8d1b1094ffc8334c50249a3b112bbf"
+        "0x6fcf212849ffbf34d907a048df4d05a6c97f876a620c7386a770735262604c54"
    }
```

```diff
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB) [privacy-pools/PrivacyPoolSimple] {
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x6cd03829f963a4753b1197064a6fc568184d89cdc380b934148ff6c8941f7ae9"
+        "0x3252809f9d07f7ff3537481cd733b81f8455c6ecfde29a27f9ed7e3094998f44"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

```diff
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32) [privacy-pools/PrivacyPoolComplex] {
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
      sourceHashes.0:
-        "0x4e93d0394e34565e473aa7d2e6e2a287cd82e14e394f2a49aed18efa47660b69"
+        "0x0982e14be7366721a39385a079861484c3a543b272dc298a8d1ba4f3fb30e8cc"
      deployerAddress:
+        "eth:0x1f4Fe25Cf802a0605229e0Dc497aAf653E86E187"
    }
```

Generated with discovered.json: 0xb3dbef2e5af07740383ff0c275f763f10f8e7ca0

# Diff at Thu, 30 Apr 2026 17:11:19 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- current timestamp: 1777567242

## Description

Discovery rerun on the same block number with only config-related changes.

## Initial discovery

```diff
+   Status: CREATED
    contract WithdrawalVerifier (eth:0x022891F938Ae7fDC8Ab9Ead0FBf50aBA8C897D6d)
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify withdrawal proofs. The verification key is hardcoded in the contract and there are no privileged roles or mutable configuration.
```

```diff
+   Status: CREATED
    contract PrivacyPoolUSDS (eth:0x05e4DBD71B56861eeD2Aaa12d00A797F04B5D3c0)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolWstETH (eth:0x1A604E9DFa0EFDC7FFda378AF16Cb81243b61633)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolDAI (eth:0x1c31C03B8CB2EE674D0F11De77135536db828257)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolsEntrypoint (eth:0x6818809EefCe719E480a7526D76bD3e561526b46)
    +++ description: UUPS-upgradeable hub for Privacy Pools. It accepts deposits, relays withdrawals, tracks association-set roots published by the ASP, and maps each supported asset and scope to a pool. Trusting this contract means trusting OWNER_ROLE holders to upgrade it, manage pools and fees, and withdraw fees, and trusting ASP_POSTMAN holders to publish the latest association-set root used by withdrawals.
```

```diff
+   Status: CREATED
    contract PrivacyPoolWOETH (eth:0x7d2959bCFb936a84531518e8391DdBa844e03ebE)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract RagequitVerifier (eth:0xa45ACa8604a73D80C551fAad6355A5c3A5565eC6)
    +++ description: Stateless Groth16 verifier used by Privacy Pool contracts to verify ragequit proofs. The verification key is hardcoded in the contract and there are no privileged roles or mutable configuration.
```

```diff
+   Status: CREATED
    contract PrivacyPoolsAdminSafe (eth:0xAd7f9A19E2598b6eFE0A25C84FB1c87F81eB7159)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PrivacyPoolUSDC (eth:0xb419c2867aB3CBc78921660cB95150d95A94ce86)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolBOLD (eth:0xb4b5Fd38Fd4788071d7287e3cB52948e0d10b23E)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolSUSDS (eth:0xBBdA2173CDFEA1c3bD7F2908798F1265301d750c)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolUSD1 (eth:0xc0A8Bc0F4F982b4d4f1fFae8F4FCCb58c9B29c98)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolFrxUSD (eth:0xC6C769fac7AABEadd31a03fAe5Ca0Ec5B4C50f84)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolFxUSD (eth:0xD14F4B36E1D1D98c218db782c49149876042BC56)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    EOA  (eth:0xd76eEb2A6fcf55dc80D046FFbc96D1A2B45AB52E)
    +++ description: None
```

```diff
+   Status: CREATED
    contract PrivacyPoolUSDe (eth:0xe6D36B33b00A7C0cB0C2a8d39D07e7dB0c526Abc)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolUSDT (eth:0xe859C0bD25f260BaEE534Fb52e307D3b64D24572)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolETH (eth:0xF241d57C6DebAe225c0F2e6eA1529373C9A9C9fB)
    +++ description: Native-asset Privacy Pool that escrows ETH commitments for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```

```diff
+   Status: CREATED
    contract PrivacyPoolWBTC (eth:0xF973f4B180A568157Cd7A0E6006449139E6Bfc32)
    +++ description: ERC20 Privacy Pool that escrows one asset for one scope. Only the Entrypoint can create deposits or wind the pool down. Withdrawals and ragequits depend on the linked Groth16 verifiers and on the latest association-set root in the Entrypoint.
```
