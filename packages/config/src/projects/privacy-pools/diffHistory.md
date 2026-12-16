Generated with discovered.json: 0xf991c651d2025fce72199334ad509c581142c6a2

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
