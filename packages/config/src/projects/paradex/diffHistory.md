Generated with discovered.json: 0xc20603dd72406bc82144b79b5e87c3d3c544937c

# Diff at Wed, 23 Dec 2026 09:24:11 GMT:

- id: 3a77ecae
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@3cb384ac1263d8ea5411eded31d8ad5c369e2ba0 block: 1796293672
- current timestamp: 1798017787

## Description

Starknet OS program was changed and then rolled back after ~20 hours. No state surgery with the temporary zk program was detected.

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
+++ description: Previous Starknet OS program hashes emitted on each governance update. The current value is exposed separately as `programHash`.
      values.programHashHistory.10:
+        "1126902664320542508177912213368247992055704214727318109842834788788517774212"
+++ description: Previous Starknet OS program hashes emitted on each governance update. The current value is exposed separately as `programHash`.
      values.programHashHistory.11:
+        "2254417564323976956666554201112128188252345850880516518480028987827363212787"
    }
```

Generated with discovered.json: 0x7b3decd5b1036226a061f0ab533556a52d14a5e4

# Diff at Mon, 14 Dec 2026 17:54:03 GMT:

- id: ccb75800
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@882089cd21ff9bc915712572293af67a716cacbf block: 1796293672
- current timestamp: 1796293672

## Description

Started tracking the HypernativeGuard set as transaction guard on the Safe (the guard was deployed earlier and nothing changed on chain), along with backfilled Ethereum bytecode scan, EIP-1967 admin provenance, and Safe guard fields.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796293672 (main branch discovery), not current.

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0x0000000000000000000000000000000000000000"
    }
```

```diff
    contract StarkgateManager (eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE) [starknet/StarkgateManager] {
    +++ description: Acts as a central contract to manage StarkGate bridge escrows (add new ones, deactivate existing, change configs) when given the Manager role from the respective escrows.
      values.$bytecodeAddresses:
+        ["eth:0x18E9dBD860CdaeDEb6B300D2eaD78C620E94B02D","eth:0x43414E4e4F545f4445504c4f595f425249444745","eth:0x554E45585045435445445F494E49545F44415441","eth:0xc23D17BaeE6b2026d0e76914feD78d24b25548e3"]
    }
```

```diff
    contract StarkgateRegistry (eth:0xc50E4DF59aad8Ab494d10d2B66a90C9F0298f280) [starknet/StarkgateRegistry] {
    +++ description: A simple registry that maps tokens to their StarkGate escrows. It also keeps a list of tokens that are blocked from being added to StarkGate.
      values.$bytecodeAddresses:
+        ["eth:0x18e9DBD860cdAEDEB6B3535441524B474154455f","eth:0x554E45585045435445445F494E49545F44415441","eth:0x61D146CfE95Dc5Ba6d9c5d9C83c39C1bff018bD3","eth:0x7472795f322E305f31535441524B474154455f52"]
    }
```

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      values.$bytecodeAddresses:
+        ["eth:0x13505617d09053105390d157D15610d151511151","eth:0x18e9dbd860cdAedeb6b357495448445241574c5f","eth:0x494E56414C49445F4D4553534147455F44415441","eth:0x554E45585045435445445F494E49545F44415441","eth:0xDcbD52FFaF81BF0aA5bD38B0c15F60345e8Eec86"]
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      values.$bytecodeAddresses:
+        ["eth:0x1393D7D35154d4d051d157D513d7D0D05390D153","eth:0x13D55517D3D197d093d5539117d410565313D051","eth:0x474f5645524E4f525f53454C465f52454d4f5645","eth:0x554E45585045435445445F494E49545F44415441","eth:0x9961D34D3baE6914635c882e8FE382e14E0F172A"]
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      values.$bytecodeAddresses:
+        []
      values.$safeGuard:
+        "eth:0xC03C342bfbb90884c505ae75c2a7fdc476e75a33"
    }
```

```diff
+   Status: CREATED
    contract HypernativeGuard (eth:0xC03C342bfbb90884c505ae75c2a7fdc476e75a33) [N/A]
    +++ description: None
```

Generated with discovered.json: 0x94e4ad3294a702f3466cd6ca76a25f245742cdbc

# Diff at Mon, 07 Dec 2026 10:11:21 GMT:

- id: 09d137cb
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@c44faea7804bc8996532f18a4393eccd11ed52b7 block: 1796293672
- current timestamp: 1796293672

## Description

Record the elliptic-curve and pairing precompiles each Ethereum contract calls ($precompiles), read from its bytecode.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1796293672 (main branch discovery), not current.

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      values.$precompilesIncomplete:
+        true
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      values.$precompiles:
+        ["kzgPointEvaluation"]
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      values.$precompiles:
+        ["ecrecover"]
    }
```

Generated with discovered.json: 0xd1931586f516c29fee1322150edfdd0fc33a298a

# Diff at Thu, 03 Dec 2026 10:29:02 GMT:

- id: 4f535555
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@180d3f22a6641a62c9d60eea60349f862c45d459 block: 1792751394
- current timestamp: 1796293672

## Description

- Starknet OS and aggregator program hashes updated from v0.14.2 to new versions not found in public StarkWare sources (sequencer, cairo-lang), so they are unverified.
- Paradex Multisig 2 removed one signer (3/5 -> 3/4).

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
+++ description: Human-readable label for the current Starknet aggregator program hash.
+++ severity: HIGH
      values.aggregatorHashMapped:
-        "2571508110958925737463010241874806654058743535666147712534445437599630018294"
+        "2154850070971689496993993857683666895385615703841223453237288966161254412130"
+++ description: Cairo aggregator program hash used in the SHARP fact key when the program output declares aggregator mode. The output must also name the current Starknet OS hash. A malicious aggregator could fabricate the transition output attributed to otherwise valid OS executions.
+++ severity: HIGH
      values.aggregatorProgramHash:
-        "2571508110958925737463010241874806654058743535666147712534445437599630018294"
+        "2154850070971689496993993857683666895385615703841223453237288966161254412130"
+++ description: Previous Starknet aggregator program hashes emitted on each governance update. The current value is exposed separately as `aggregatorProgramHash`.
      values.aggregatorProgramHashHistory.5:
+        "2571508110958925737463010241874806654058743535666147712534445437599630018294"
+++ description: Starknet OS program hash. In direct mode it is included in the SHARP fact key; in aggregator mode the aggregator's public output must contain this exact OS hash. A malicious OS program could prove arbitrary state transitions. Update the program-hash catalog and liveness tracking whenever this changes.
+++ severity: HIGH
      values.programHash:
-        "2733003247060056328192560178934419513655729851806095615814023997114795707702"
+        "1126902664320542508177912213368247992055704214727318109842834788788517774212"
+++ description: Previous Starknet OS program hashes emitted on each governance update. The current value is exposed separately as `programHash`.
      values.programHashHistory.9:
+        "2733003247060056328192560178934419513655729851806095615814023997114795707702"
+++ description: Human-readable label for the current Starknet OS program hash.
+++ severity: HIGH
      values.programHashMapped:
-        "2733003247060056328192560178934419513655729851806095615814023997114795707702"
+        "1126902664320542508177912213368247992055704214727318109842834788788517774212"
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      values.$members.1:
-        "eth:0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 4 (75%)"
    }
```

Generated with discovered.json: 0xbbb473b351933ee981c858948dc353c0adcf499c

# Diff at Sat, 24 Oct 2026 16:41:07 GMT:

- id: 32471009
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@466c0ed155939c67d1118322a0272a7923e178e7 block: 1792751394
- current timestamp: 1792751394

## Description

Starknet `isFinalized` is MEDIUM: a one-way lock.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1792751394 (main branch discovery), not current.

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      fieldMeta.isFinalized.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0xbc148b1801172a93a4a15f7941cd40ec23caf12e

# Diff at Fri, 23 Oct 2026 10:30:56 GMT:

- id: 2a5d3af3
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e5da6875dac4af99f827db5faa99b87f99ca760f block: 1792492705
- current timestamp: 1792751394

## Description

Removed one ms member.

## Watched changes

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      values.$members.4:
-        "eth:0x94d5dc7c96Eb6176783787669571970C7ba43e01"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0x272be52c7f69b43d5b0b3c919832fdad7ff04669

# Diff at Tue, 20 Oct 2026 10:39:28 GMT:

- id: 62c0458c
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@1ba3576884d933c7211cbdf7f349e25838d56bb7 block: 1784193913
- current timestamp: 1792492705

## Description

Upgraded one ms contract to Safe 1.5.0.

## Watched changes

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
+        "0xb66849da6643e8cd188f73efe4edb32704a1540eda5b1aef77a2217ad2d81f78"
      values.$implementation:
-        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b"
      values.getChainId:
-        1
      values.VERSION:
-        "1.4.1"
+        "1.5.0"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xFf51A5898e281Db6DfC7855790607438dF2ca44b:
+        "Safe"
    }
```

## Source code changes

```diff
.../Paradex Multisig 2/Safe.sol                    | 1537 ++++++++++++++------
 1 file changed, 1059 insertions(+), 478 deletions(-)
```

Generated with discovered.json: 0xc0239d58cdc30b925b696b57fa1ef7a2188d8714

# Diff at Fri, 16 Oct 2026 10:35:43 GMT:

- id: ad6ce9de
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d86f6d9efd21b822dadfa4bb3cc3726c79b200fd block: 1784193913
- current timestamp: 1784193913

## Description

Config-only: the shared Starknet template gained the `getMinL1MsgFee` field. The Paradex implementation does not have it.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      fieldMeta.getMinL1MsgFee:
+        {"severity":"MEDIUM","description":"Minimum fee in wei for an L1 -> L2 message. Governance can raise it up to the 1 ETH maximum fee, also after the application configuration is finalized.","type":"RISK_PARAMETER"}
    }
```

Generated with discovered.json: 0xa7a2b5170a27eed496f2b280678eb04ed5dee95e

# Diff at Fri, 16 Oct 2026 05:36:52 GMT:

- id: 220d8888
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@08ad19bbcc6e7887cc77644c264a2a97a221bc94 block: 1784193913
- current timestamp: 1784193913

## Description

Ossification review: template severities (role holders and $admin MEDIUM, aligned raw and formatted twins).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    contract StarkgateManager (eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE) [starknet/StarkgateManager] {
    +++ description: Acts as a central contract to manage StarkGate bridge escrows (add new ones, deactivate existing, change configs) when given the Manager role from the respective escrows.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract StarkgateRegistry (eth:0xc50E4DF59aad8Ab494d10d2B66a90C9F0298f280) [starknet/StarkgateRegistry] {
    +++ description: A simple registry that maps tokens to their StarkGate escrows. It also keeps a list of tokens that are blocked from being added to StarkGate.
      fieldMeta.$admin.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      fieldMeta.$admin.severity:
+        "MEDIUM"
      fieldMeta.govAdminAC.severity:
+        "MEDIUM"
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      fieldMeta.$admin.severity:
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x1fe5f3f97657b5eb9776ac8209c85b0e34891efe

# Diff at Sun, 04 Oct 2026 05:55:34 GMT:

- id: 66ed277b
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d93c5b9cfdcdcc765058a84ce4841fd148b2ec6d block: 1784193913
- current timestamp: 1784193913

## Description

Ossification review: critical flags and field severities.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      fieldMeta.maxTotalBalance.severity:
-        "HIGH"
+        "MEDIUM"
    }
```

Generated with discovered.json: 0x4c78109d04c6c1af6f36994cb516fa84a43e3093

# Diff at Wed, 23 Sep 2026 05:48:14 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e9174e8edc4a3b646f958a1d6e0d4360abec40d block: 1784193913
- current timestamp: 1784193913

## Description

Refresh config-derived discovery metadata at the main-branch block.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
+++ description: Tokens whose withdrawals are currently limited. The remaining allowance is tracked separately.
+++ severity: MEDIUM
      values.withdrawalLimitEnabled:
+        []
      fieldMeta.getUpgradeActivationDelay:
-        {"severity":"HIGH"}
      fieldMeta.StarkWareProxy_upgradeDelay:
-        {"severity":"HIGH"}
      fieldMeta.$admin.severity:
-        "HIGH"
      fieldMeta.withdrawalLimitStatus.severity:
-        "HIGH"
      fieldMeta.withdrawLimitPct.severity:
-        "HIGH"
      fieldMeta.manager:
-        {"severity":"HIGH"}
      fieldMeta.bridgedToken:
-        {"severity":"HIGH"}
      fieldMeta.l2TokenContract:
-        {"severity":"HIGH"}
      fieldMeta.messagingContract:
-        {"severity":"HIGH"}
      fieldMeta.accessControl.severity:
-        "HIGH"
      fieldMeta.withdrawalLimitEnabled:
+        {"severity":"MEDIUM","description":"Tokens whose withdrawals are currently limited. The remaining allowance is tracked separately."}
      fieldMeta.secAdminAC:
+        {"severity":"MEDIUM"}
      fieldMeta.secAgentAC:
+        {"severity":"MEDIUM"}
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      fieldMeta.getUpgradeActivationDelay:
-        {"severity":"HIGH"}
      fieldMeta.StarkWareProxy_upgradeDelay:
-        {"severity":"HIGH"}
      fieldMeta.$admin.severity:
-        "HIGH"
      fieldMeta.programHashHistory.severity:
-        "HIGH"
      fieldMeta.aggregatorProgramHashHistory.severity:
-        "HIGH"
      fieldMeta.configHashHistory.severity:
-        "HIGH"
      fieldMeta.verifier.severity:
-        "HIGH"
      fieldMeta.feeCollector.severity:
-        "HIGH"
      fieldMeta.programHashMapped.severity:
+        "HIGH"
      fieldMeta.aggregatorHashMapped.severity:
+        "HIGH"
    }
```

Generated with discovered.json: 0x324a5f06d86aa8a1ed0842e76e2a2716724f2d78

# Diff at Sun, 20 Sep 2026 18:14:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@cb454ea5283bcf30e392f86e07ac240d516636b4 block: 1784193913
- current timestamp: 1784193913

## Description

ossification re-review: record field severities on critical contracts in shared templates

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      fieldMeta.maxTotalBalance.severity:
+        "HIGH"
      fieldMeta.withdrawLimitPct.severity:
+        "HIGH"
      fieldMeta.isFrozen:
+        {"severity":"MEDIUM"}
      fieldMeta.getUpgradeActivationDelay:
+        {"severity":"HIGH"}
      fieldMeta.StarkWareProxy_upgradeDelay:
+        {"severity":"HIGH"}
      fieldMeta.manager:
+        {"severity":"HIGH"}
      fieldMeta.bridgedToken:
+        {"severity":"HIGH"}
      fieldMeta.l2TokenContract:
+        {"severity":"HIGH"}
      fieldMeta.messagingContract:
+        {"severity":"HIGH"}
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      fieldMeta.feeCollector.severity:
+        "HIGH"
      fieldMeta.isFrozen:
+        {"severity":"MEDIUM"}
      fieldMeta.getUpgradeActivationDelay:
+        {"severity":"HIGH"}
      fieldMeta.StarkWareProxy_upgradeDelay:
+        {"severity":"HIGH"}
    }
```

Generated with discovered.json: 0xd0922ce1d1321cfcad569efcaef84c3a58f55e11

# Diff at Fri, 18 Sep 2026 09:40:16 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@d903624f4bbcd7c3db85ae1858dfd3303fa28c5c block: 1784193913
- current timestamp: 1784193913

## Description

critical contracts and severities for the ossification perimeter

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      fieldMeta.depositStatus.severity:
-        "HIGH"
      critical:
+        true
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      fieldMeta.feeCollector.severity:
-        "HIGH"
      fieldMeta.messageCancellationDelay:
+        {"severity":"HIGH"}
      critical:
+        true
    }
```

Generated with discovered.json: 0xbae744bfcbe06e4a617daec589266f8cfb58caae

# Diff at Mon, 07 Sep 2026 08:37:54 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@25578f132c6c06c4de07ab98ad602d8239829c04 block: 1784193913
- current timestamp: 1784193913

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    external contract (eth:0x21F9eC47b19d95b5C2DDFB6Ae5D4F92fAdacAEc4) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Administer the CallProxy's `GOVERNANCE_ADMIN` and role-admin hierarchy. This AccessControl role is separate from the outer proxy governor that schedules implementation upgrades.","role":".governanceAdminAC"},{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Grant and revoke application roles, including the `APP_GOVERNOR` role that controls caller-specific fallback routes.","role":".appRoleAdminAC"},{"permission":"interact","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","description":"Route fallback calls from specific callers to a still-active registry in the default verifier's reference chain. This principally determines which verifier and bootloader configuration processes their proof submissions; the proxy's explicit `isValid` entry point always queries the default target.","role":".appGovernorAC"},{"permission":"upgrade","from":"eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60","delay":691200,"role":".$admin"}]
    }
```

Generated with discovered.json: 0xe2edd1be59f00ba5d334f18f72012e8c3b410041

# Diff at Mon, 27 Jul 2026 10:16:36 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@4683097a102db212f2168de1647931e7c0ef98e8 block: 1784193913
- current timestamp: 1784193913

## Description

shared-sharp-verifier changes rediscover

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1784193913 (main branch discovery), not current.

```diff
    EOA  (eth:0x0405107a60391Eb51821be373ff978115Ee58488) {
    +++ description: None
      type:
-        "Reference"
+        "EOA"
      targetType:
-        "EOA"
      targetProject:
-        "shared-sharp-verifier"
      proxyType:
+        "EOA"
    }
```

```diff
    EOA  (eth:0x59232aC80E6d403b6381393e52f4665ECA328558) {
    +++ description: None
      type:
-        "Reference"
+        "EOA"
      targetType:
-        "EOA"
      targetProject:
-        "shared-sharp-verifier"
      proxyType:
+        "EOA"
    }
```

Generated with discovered.json: 0x92aa1cedaf3cf244611ffa762f4f2ebb47557c5c

# Diff at Thu, 16 Jul 2026 09:26:20 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@e710b6c5d3cdbeb52887729e85025b32d82b88cf block: 1781603222
- current timestamp: 1784193913

## Description

Added another Paradex operator.

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      values.operators.1:
+        "eth:0x09d1ad25B369A0C48Bdf4CaAb85aFd08a3f07044"
    }
```

Generated with discovered.json: 0xe4629e8338bd7c474a452a58efaff4109d7a88aa

# Diff at Tue, 14 Jul 2026 17:10:19 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@24b66dabda72dfc1e4f6b250e25cdeaadeda1854 block: 1781603222
- current timestamp: 1781603222

## Description

Propagate the improved Starknet trust-chain descriptions and permissions to Paradex, which uses the same Starknet core template.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1781603222 (main branch discovery), not current.

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
-        "Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract."
+        "Permissioned to manage the Operator role, finalize the application configuration, and change the OS program hash, aggregator program hash, OS-config hash, fee collector, or message cancellation delay."
    }
```

```diff
    EOA  (eth:0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2) {
    +++ description: None
      receivedPermissions.0.description:
-        "Permissioned to regularly update the state of the L2 on L1. Each state update must have been proven via the SHARP verifier and contains state diffs for data availability."
+        "Permissioned to regularly post L2 state updates and choose an available data-availability entry point. Under the current implementation, every update still needs a fact accepted by SHARP and cannot bypass the pinned program and config hashes."
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state.
      description:
-        "Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles."
+        "Central Starknet rollup contract. For every state update it derives a SHARP fact from the state-transition output and either the Starknet OS or aggregator program hash, checks that fact through the configured SHARP call proxy, and requires the output's OS-config hash to match. It also processes L1 <-> L2 messages and stores the finalized L2 state."
      values.governedFinalized:
-        0
+++ description: Previous Starknet aggregator program hashes emitted on each governance update. The current value is exposed separately as `aggregatorProgramHash`.
+++ severity: HIGH
      values.aggregatorProgramHashHistory:
+        [0,"1161178844461337253856226043908368523817098764221830529880464854589141231910","273279642033703284306509103355536170486431195329675679055627933497997642494","760308386675154762009993173725077399730170358078020153308029499928875469870","1701025211190912681772481128523426351562426117847395998223683709327746845867"]
+++ description: Previous Starknet OS-configuration commitments emitted on each governance update. The current value is exposed separately as `configHash`.
+++ severity: HIGH
      values.configHashHistory:
+        ["866529294756877885868060719289414520147578064967782455476886832800647120452","1946969884474626573154270293480115261427695072308490075958253509832033340430","2741190170141984203224468507008497105532196084369172236871397222510074358631","755316247915403236082211219217701569888673466355003491006148202168030226084"]
      fieldMeta.$admin.description:
-        "Permissioned to upgrade the proxy implementation and access `onlyGovernance` restricted calls."
+        "Permissioned to upgrade the proxy implementation and access `onlyGovernance` calls. While the contract is not finalized, governance can replace the OS program hash, aggregator program hash, and OS-config hash. An implementation upgrade can also replace the verifier address or bypass all proof checks."
      fieldMeta.isFinalized.description:
-        "Finalizes most of the configuration of the contract, which cannot be changed afterwards (only thorugh an upgrade)."
+        "Locks the current implementation's setters for the Starknet OS hash, aggregator hash, OS-config hash, and message-cancellation delay. It does not lock the fee collector or freeze the proxy, so an implementation upgrade can replace or bypass every pin."
      fieldMeta.programHash.description:
-        "The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated."
+        "Starknet OS program hash. In direct mode it is included in the SHARP fact key; in aggregator mode the aggregator's public output must contain this exact OS hash. A malicious OS program could prove arbitrary state transitions. Update the program-hash catalog and liveness tracking whenever this changes."
      fieldMeta.programHashHistory:
+        {"severity":"HIGH","description":"Previous Starknet OS program hashes emitted on each governance update. The current value is exposed separately as `programHash`.","type":"CODE_CHANGE"}
      fieldMeta.aggregatorProgramHashHistory:
+        {"severity":"HIGH","description":"Previous Starknet aggregator program hashes emitted on each governance update. The current value is exposed separately as `aggregatorProgramHash`.","type":"CODE_CHANGE"}
      fieldMeta.configHashHistory:
+        {"severity":"HIGH","description":"Previous Starknet OS-configuration commitments emitted on each governance update. The current value is exposed separately as `configHash`.","type":"CODE_CHANGE"}
      fieldMeta.verifier:
+        {"severity":"HIGH","description":"SHARP fact registry used by `updateStateInternal`. It is initialized once and currently points to an upgradeable call proxy. Starknet calls the proxy's explicit `isValid` function, which always queries the default target and its active reference registries; caller-specific fallback routes affect proof submission but not this lookup. All programs pinned by the default target and active references are part of Starknet's proof trust chain. Changing this address requires upgrading the Starknet implementation.","type":"CODE_CHANGE"}
      fieldMeta.feeCollector:
+        {"severity":"HIGH","description":"Address receiving consumed L1 -> L2 message fees. Governance can change it even after application configuration is finalized; the zero address makes the submitting Operator the recipient.","type":"RISK_PARAMETER"}
      fieldMeta.aggregatorProgramHash:
+        {"severity":"HIGH","description":"Cairo aggregator program hash used in the SHARP fact key when the program output declares aggregator mode. The output must also name the current Starknet OS hash. A malicious aggregator could fabricate the transition output attributed to otherwise valid OS executions.","type":"CODE_CHANGE"}
      fieldMeta.configHash:
+        {"severity":"HIGH","description":"Commitment to the Starknet OS execution environment which every direct or aggregated program output must equal. The current V4 commitment is reproducible from `StarknetOsConfig4`, chain ID `SN_MAIN`, the STRK fee-token address, and no state-diff encryption public keys. A malicious value can authorize proofs under a different chain ID, fee token, or optional public-key configuration.","type":"CODE_CHANGE"}
      fieldMeta.programHashMapped:
+        {"description":"Human-readable label for the current Starknet OS program hash."}
      fieldMeta.aggregatorHashMapped:
+        {"description":"Human-readable label for the current Starknet aggregator program hash."}
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      receivedPermissions.3.description:
-        "Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract."
+        "Permissioned to manage the Operator role, finalize the application configuration, and change the OS program hash, aggregator program hash, OS-config hash, fee collector, or message cancellation delay."
    }
```

Generated with discovered.json: 0xe50afce2c674062212888462ba0ddb7ff11c05f9

# Diff at Tue, 16 Jun 2026 09:48:12 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@b8fe7ad12211d67626f7d23839b5be1f7ba15bb5 block: 1780586770
- current timestamp: 1781603222

## Description

Add permissioned address to bridge access control.

## Watched changes

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      values.accessControl.SECURITY_AGENT.members.2:
+        "eth:0x27aFEd9831209B58Cf24fa241E028dD1e80Fb17D"
      values.secAgentAC.2:
+        "eth:0x27aFEd9831209B58Cf24fa241E028dD1e80Fb17D"
    }
```

Generated with discovered.json: 0x95eb1375056f07b751ffdd6e67a9162493a75559

# Diff at Tue, 09 Jun 2026 12:43:37 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ae67a38d37457ad735e5d55080d2e5479d5df7dc block: 1780586770
- current timestamp: 1780586770

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1780586770 (main branch discovery), not current.

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0.description:
+        "Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract."
      receivedPermissions.0.permission:
-        "governStarknet"
+        "interact"
    }
```

```diff
    EOA  (eth:0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2) {
    +++ description: None
      receivedPermissions.0.description:
+        "Permissioned to regularly update the state of the L2 on L1. Each state update must have been proven via the SHARP verifier and contains state diffs for data availability."
      receivedPermissions.0.permission:
-        "operateStarknet"
+        "interact"
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      receivedPermissions.0:
-        {"permission":"governStarknet","from":"eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640","role":".$admin"}
      receivedPermissions.3:
+        {"permission":"interact","from":"eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640","description":"Permissioned to manage the Operator role, finalize state and change critical parameters like the programHash, configHash, or message cancellation delay in the core contract.","role":".$admin"}
    }
```

Generated with discovered.json: 0x975e72c1887bbd9ebd725a7a734f9c6bacb6f195

# Diff at Thu, 04 Jun 2026 15:27:16 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@b3061d13527867199a7f8470f738f778234b8a4e block: 1778579646
- current timestamp: 1780586770

## Description

signer added, threshold increased to 3. Also, rotated ms member.

## Watched changes

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) [GnosisSafe] {
    +++ description: None
      values.$members.0:
+        "eth:0x0405107a60391Eb51821be373ff978115Ee58488"
      values.$members.1:
-        "eth:0x2871B956bC19D25961E9a7519f32D7fDaA21B403"
+        "eth:0xCe958D997F4a5824D4d503A128216322C6C223a0"
      values.$threshold:
-        2
+        3
      values.multisigThreshold:
-        "2 of 5 (40%)"
+        "3 of 6 (50%)"
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      values.$members.5:
-        "eth:0x661B48092a5af3F8d5B551D66f5B3F639deD3155"
+        "eth:0x6f52712Ae102e6B7970F1e24c83d22e5fF5E8950"
    }
```

```diff
+   Status: CREATED
    reference  (eth:0x0405107a60391Eb51821be373ff978115Ee58488)
    +++ description: None
```

Generated with discovered.json: 0xfc9ad18ab91a68f11cdd635bdbb812d950599dd4

# Diff at Tue, 12 May 2026 09:55:12 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@6e08a4d47318721a3851fee0bc0991367ebd1fb4 block: 1771848139
- current timestamp: 1778579646

## Description

Upgraded Paradex rollup contract by adding small check on l1 to l2 msg hash: https://disco.l2beat.com/diff/eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04/eth:0x9961D34D3baE6914635c882e8FE382e14E0F172A. Also, updated program hashes to already verified versions.

Config: use the new flattener implementation

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.1:
-        "0xfee7303d7ae61327a9f6516d410a6efbe76c07d2ca3406be62e5bb3baa5532c9"
+        "0xef60960a959a9506c3f6eece9374f7fbcd095a488763801577ae88e427fd3d51"
      values.$implementation:
-        "eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
+        "eth:0x9961D34D3baE6914635c882e8FE382e14E0F172A"
      values.$pastUpgrades.4:
+        ["2026-05-10T13:30:11.000Z","0x1e964f795063d0e9b55f3f260bcbd3f11b3f3b43df658b9da2b78ce919bd4009",["eth:0x9961D34D3baE6914635c882e8FE382e14E0F172A"]]
      values.$upgradeCount:
-        4
+        5
      values.aggregatorHashMapped:
-        "1701025211190912681772481128523426351562426117847395998223683709327746845867"
+        "2571508110958925737463010241874806654058743535666147712534445437599630018294"
      values.aggregatorProgramHash:
-        "1701025211190912681772481128523426351562426117847395998223683709327746845867"
+        "2571508110958925737463010241874806654058743535666147712534445437599630018294"
      values.identify:
-        "StarkWare_Starknet_2025_10"
+        "StarkWare_Starknet_2026_11"
      values.implementation:
-        "eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
+        "eth:0x9961D34D3baE6914635c882e8FE382e14E0F172A"
+++ description: The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated.
+++ severity: HIGH
      values.programHash:
-        "918745833886511857768061986591752808672496300091957204265383861063635175685"
+        "2733003247060056328192560178934419513655729851806095615814023997114795707702"
      values.programHashHistory.8:
+        "918745833886511857768061986591752808672496300091957204265383861063635175685"
      values.programHashMapped:
-        "918745833886511857768061986591752808672496300091957204265383861063635175685"
+        "2733003247060056328192560178934419513655729851806095615814023997114795707702"
      implementationNames.eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04:
-        "Starknet"
      implementationNames.eth:0x9961D34D3baE6914635c882e8FE382e14E0F172A:
+        "Starknet"
    }
```

## Source code changes

```diff
.../Paradex/Starknet.sol                           | 29 +++++++++++++++++++---
 1 file changed, 25 insertions(+), 4 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771848139 (main branch discovery), not current.

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"
+        "0x22c7fb8365a538c05d34b77dd9c1967d1ddb7427eda69f84989d4c56603312b7"
    }
```

```diff
    contract StarkgateManager (eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE) [starknet/StarkgateManager] {
    +++ description: Acts as a central contract to manage StarkGate bridge escrows (add new ones, deactivate existing, change configs) when given the Manager role from the respective escrows.
      sourceHashes.0:
-        "0xdb5ce51bea459e0dd74612d6fe08407bb4f57d4f524e3ef397b8ef53beeceb0c"
+        "0x35c2aeccc337bb8f47cd27706cd04cc387ba9b5effa2228c9e9fb6762888e77f"
      sourceHashes.1:
-        "0x542e548d4e5b9c6da6613f9a5618cfe1f3f2aedf1449c2f52fa6c565eb90e51d"
+        "0x11ce7cbe180d6e08e3dabf78d67f1da5bc6ae76675467c1821a812f067c0c0e4"
    }
```

```diff
    contract StarkgateRegistry (eth:0xc50E4DF59aad8Ab494d10d2B66a90C9F0298f280) [starknet/StarkgateRegistry] {
    +++ description: A simple registry that maps tokens to their StarkGate escrows. It also keeps a list of tokens that are blocked from being added to StarkGate.
      sourceHashes.0:
-        "0xdb5ce51bea459e0dd74612d6fe08407bb4f57d4f524e3ef397b8ef53beeceb0c"
+        "0x35c2aeccc337bb8f47cd27706cd04cc387ba9b5effa2228c9e9fb6762888e77f"
      sourceHashes.1:
-        "0xe185bff4846e41d1ea1bffd2a1905568a7206a93b2923a300f9b61990293218b"
+        "0xc2326f142b15d536ff2dfe8c64d5e0064e6bc6d44e37df843cebc2ef50f38beb"
    }
```

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) [starknet/StarknetERC20Bridge] {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      sourceHashes.0:
-        "0x81a134f478bcc2b72c5f77df62e5b52cd55cefd6329f8e306ac6d28f31d467c2"
+        "0xf53fa59a32c4a031ce88a109b01439d6e82cf8a3c883d9c7b91e6ad2e7fc256c"
      sourceHashes.1:
-        "0xecdc47d2045525d1d373fdecc6478959fa5b2d2595713c2187c41ed98baa4738"
+        "0xfdbdbe8ea7830d252ab9fcc5434af053fb43e8c93023330630d8a3e5964a62e1"
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) [starknet/Starknet] {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.0:
-        "0xfd5ac94c5a362e7426efd613abbaca3b838cf7f6089b44d9c0d4f675ca4467b3"
+        "0x4c21fb0aff75ac1755959abe5aace71b3d70cd508a697c0a16ffbd2f81b5420a"
      sourceHashes.1:
-        "0x8074e96abc7cacf654908c0111c69027cf599f3b67332f3680c5de768a2d6dfe"
+        "0xfee7303d7ae61327a9f6516d410a6efbe76c07d2ca3406be62e5bb3baa5532c9"
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) [GnosisSafe] {
    +++ description: None
      sourceHashes.1:
-        "0x7d388119a66f3eae147d748f86136f073d907d6b36f7e87e9363c4c7a2899a8a"
+        "0xe23c519b7324d6dc9132c8567ac55ae72bdf168c914d22825c7614d822364b0f"
    }
```

Generated with discovered.json: 0x3b524a87ea23f4c17f953b2df725f53ea0143130

# Diff at Tue, 05 May 2026 10:22:33 GMT:

- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@b6437082b3ea8fb0d97f4474b1c3452a1ce271b0 block: 1771848139
- current timestamp: 1771848139

## Description

Include deployer address

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1771848139 (main branch discovery), not current.

```diff
    contract Paradex Multisig (eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      deployerAddress:
+        "eth:0x59232aC80E6d403b6381393e52f4665ECA328558"
    }
```

```diff
    contract StarkgateManager (eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE) {
    +++ description: Acts as a central contract to manage StarkGate bridge escrows (add new ones, deactivate existing, change configs) when given the Manager role from the respective escrows.
      deployerAddress:
+        "eth:0x40060493a280915e2df7b46f8A9f251156080C39"
    }
```

```diff
    contract StarkgateRegistry (eth:0xc50E4DF59aad8Ab494d10d2B66a90C9F0298f280) {
    +++ description: A simple registry that maps tokens to their StarkGate escrows. It also keeps a list of tokens that are blocked from being added to StarkGate.
      deployerAddress:
+        "eth:0x40060493a280915e2df7b46f8A9f251156080C39"
    }
```

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      deployerAddress:
+        "eth:0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
    }
```

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      deployerAddress:
+        "eth:0x5751a83170BeA11fE7CdA5D599B04153C021f21A"
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      deployerAddress:
+        "eth:0x661B48092a5af3F8d5B551D66f5B3F639deD3155"
    }
```

Generated with discovered.json: 0x6732546087fd05bff935a6f034735319c1c5d639

# Diff at Mon, 23 Feb 2026 12:19:28 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@20ede1de11e17f656c261821f0f270c0c75e5be0 block: 1770975731
- current timestamp: 1771848139

## Description

Removed LegacyBridge logic from the USDC bridge. Diff: https://disco.l2beat.com/diff/eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77/eth:0xDcbD52FFaF81BF0aA5bD38B0c15F60345e8Eec86. Also added a StarkgateManager for this bridge.

## Watched changes

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      sourceHashes.1:
-        "0xbe08cd77d92ae2b4d333c5d2850e16d06e16d98de2a8435e0a49dc35ad73b915"
+        "0xecdc47d2045525d1d373fdecc6478959fa5b2d2595713c2187c41ed98baa4738"
      values.$implementation:
-        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0xDcbD52FFaF81BF0aA5bD38B0c15F60345e8Eec86"
      values.$pastUpgrades.4:
+        ["2026-02-21T13:53:59.000Z","0xb0ea49fedd399a118b3f8a0c6a05b3e73a8235a184e1e5c61f57c601f94b59e7",["eth:0xDcbD52FFaF81BF0aA5bD38B0c15F60345e8Eec86"]]
      values.$upgradeCount:
-        4
+        5
      values.identify:
-        "StarkWare_StarknetERC20Bridge_2.0_4"
+        "StarkWare_StarknetTokenBridge_2.0_5"
      values.implementation:
-        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0xDcbD52FFaF81BF0aA5bD38B0c15F60345e8Eec86"
      values.manager:
-        "eth:0x0000000000000000000000000000000000000000"
+        "eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE"
      implementationNames.eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77:
-        "StarknetERC20Bridge"
      implementationNames.eth:0xDcbD52FFaF81BF0aA5bD38B0c15F60345e8Eec86:
+        "StarknetTokenBridge"
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      receivedPermissions.4:
+        {"permission":"upgrade","from":"eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE","role":".$admin"}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0xc50E4DF59aad8Ab494d10d2B66a90C9F0298f280","role":".$admin"}
    }
```

```diff
+   Status: CREATED
    contract StarkgateManager (eth:0x279b87139f2e89D7ce44c3056D2876fDEAB29BAE)
    +++ description: Acts as a central contract to manage StarkGate bridge escrows (add new ones, deactivate existing, change configs) when given the Manager role from the respective escrows.
```

```diff
+   Status: CREATED
    contract StarkgateRegistry (eth:0xc50E4DF59aad8Ab494d10d2B66a90C9F0298f280)
    +++ description: A simple registry that maps tokens to their StarkGate escrows. It also keeps a list of tokens that are blocked from being added to StarkGate.
```

## Source code changes

```diff
.../paradex/.flat/StarkgateManager/Proxy.p.sol     | 1068 ++++++++
 .../.flat/StarkgateManager/StarkgateManager.sol    |  971 ++++++++
 .../paradex/.flat/StarkgateRegistry/Proxy.p.sol    | 1068 ++++++++
 .../.flat/StarkgateRegistry/StarkgateRegistry.sol  |  972 ++++++++
 .../USDC Bridge/StarknetTokenBridge.sol}           | 2586 +++++++++-----------
 5 files changed, 5260 insertions(+), 1405 deletions(-)
```

Generated with discovered.json: 0x2134990d904055a72408211770bab1d4ae459de2

# Diff at Fri, 13 Feb 2026 09:43:15 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@76c91db634aafdce14aca08d74e9d04bb256d971 block: 1770723933
- current timestamp: 1770975731

## Description

Added new security agent to USDC bridge.

## Watched changes

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      values.accessControl.SECURITY_AGENT.members.1:
+        "eth:0x3e87462D152DFDeD22b6AC5bcde702B20ed70CB6"
      values.secAgentAC.1:
+        "eth:0x3e87462D152DFDeD22b6AC5bcde702B20ed70CB6"
    }
```

Generated with discovered.json: 0x42cdfc98026def539297f11c91553572918fb0e8

# Diff at Tue, 10 Feb 2026 11:46:36 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a071ede88cd58345921a58b8c0087cb337d915e6 block: 1768919498
- current timestamp: 1770723933

## Description

Added new Paradex admin (already known multisig).

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
+++ description: Permissioned to upgrade the proxy implementation and access `onlyGovernance` restricted calls.
+++ severity: HIGH
      values.$admin:
-        "eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
+        ["eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93","eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"]
    }
```

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      receivedPermissions.0:
+        {"permission":"governStarknet","from":"eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640","role":".$admin"}
      receivedPermissions.5:
+        {"permission":"upgrade","from":"eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640","role":".$admin"}
    }
```

Generated with discovered.json: 0x504c824e99e1768580d29a192436d8c7b0168188

# Diff at Tue, 20 Jan 2026 14:32:43 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@a5d37b36a43301b2def017b94f066897f111cc32 block: 1766407578
- current timestamp: 1768919498

## Description

Raised max total USDC balance on the bridge.

## Watched changes

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
+++ description: The maximum total balance that can be locked in the bridge.
      values.maxTotalBalance:
-        250000000000000
+        500000000000000
    }
```

Generated with discovered.json: 0xe92e134bbe367a4945696188717d41e5b28ed67a

# Diff at Mon, 22 Dec 2025 12:47:20 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ec298bd11932360ded4da7b1d8484fb988e7cc02 block: 1765880191
- current timestamp: 1766407578

## Description

maxbalance increased to 250M USDC.

## Watched changes

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
+++ description: The maximum total balance that can be locked in the bridge.
      values.maxTotalBalance:
-        175000000000000
+        250000000000000
    }
```

Generated with discovered.json: 0x1d22cd74f01b030838674a4dbd9e6270695c69c4

# Diff at Tue, 16 Dec 2025 10:17:34 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@f037e089ad6308d2008a0473963ba4d8780ebf9e block: 1764060007
- current timestamp: 1765880191

## Description

Updated Starknet OS and Aggregator programs.

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      values.aggregatorHashMapped:
-        "Starknet Aggregator (since v0.14.0)"
+        "1701025211190912681772481128523426351562426117847395998223683709327746845867"
      values.aggregatorProgramHash:
-        "760308386675154762009993173725077399730170358078020153308029499928875469870"
+        "1701025211190912681772481128523426351562426117847395998223683709327746845867"
      values.configHash:
-        "755316247915403236082211219217701569888673466355003491006148202168030226084"
+        "1386722975727499172783711380010899570614494177755849513051766179156263595841"
+++ description: The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated.
+++ severity: HIGH
      values.programHash:
-        "793595346346724189681221050719974054861327641387231526786912662354259445535"
+        "918745833886511857768061986591752808672496300091957204265383861063635175685"
      values.programHashHistory.7:
+        "793595346346724189681221050719974054861327641387231526786912662354259445535"
      values.programHashMapped:
-        "StarkNet OS (since v0.14.0)"
+        "918745833886511857768061986591752808672496300091957204265383861063635175685"
    }
```

Generated with discovered.json: 0xfe451a998eda91257e016e9b01e1da265bc27cf1

# Diff at Tue, 25 Nov 2025 08:41:15 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@9d494505416f16cb69e5d5ecc74d3b29fe31d596 block: 1758110896
- current timestamp: 1764060007

## Description

update to v0.14 progHashes.

TODO: the cost calculation for starknet is deeply wrong, and liveness for paradex and starknet overlaps.

## Watched changes

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      values.aggregatorHashMapped:
-        "Starknet Aggregator (since v0.13.4)"
+        "Starknet Aggregator (since v0.14.0)"
      values.aggregatorProgramHash:
-        "273279642033703284306509103355536170486431195329675679055627933497997642494"
+        "760308386675154762009993173725077399730170358078020153308029499928875469870"
      values.configHash:
-        "2741190170141984203224468507008497105532196084369172236871397222510074358631"
+        "755316247915403236082211219217701569888673466355003491006148202168030226084"
+++ description: The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated.
+++ severity: HIGH
      values.programHash:
-        "2534935718742676028234156221136000178296467523045214874259117268197132196876"
+        "793595346346724189681221050719974054861327641387231526786912662354259445535"
      values.programHashHistory.6:
+        "2534935718742676028234156221136000178296467523045214874259117268197132196876"
      values.programHashMapped:
-        "2534935718742676028234156221136000178296467523045214874259117268197132196876"
+        "StarkNet OS (since v0.14.0)"
    }
```

Generated with discovered.json: 0xd4a5c31a48effc986b42dbeb13451a92e0cfac0d

# Diff at Wed, 17 Sep 2025 12:09:21 GMT:

- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@597af358c0b75d4111ec7b5f25233424c734e04d block: 1757661281
- current timestamp: 1758110896

## Description

Increase max USDC total balance.

## Watched changes

```diff
    contract USDC Bridge (eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
+++ description: The maximum total balance that can be locked in the bridge.
      values.maxTotalBalance:
-        100000000000000
+        175000000000000
    }
```

Generated with discovered.json: 0x789cc478d9e9012a0f50a43922f863c8429d61ad

# Diff at Fri, 12 Sep 2025 07:15:48 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2848a07919ddccf9d9ca1c6779dbcc184bdeb3b3 block: 1755516515
- current timestamp: 1757661281

## Description

ms signer added.

## Watched changes

```diff
    contract Paradex Multisig 2 (eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.0:
+        "eth:0x721e0A5e09A6e0Bf9641193a4D82901607837Df9"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0x56341b93fc071e40f0a9fdad063be221cfe8c022

# Diff at Wed, 03 Sep 2025 15:52:09 GMT:

- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@fbfe8da4086c70042fea30347d68132d3f574015 block: 1755516515
- current timestamp: 1755516515

## Description

Rerun to add References to entrypoints of shared modules

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755516515 (main branch discovery), not current.

```diff
+   Status: CREATED
    reference SHARPVerifierCallProxy (eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60)
    +++ description: None
```

```diff
+   Status: CREATED
    reference  (eth:0x59232aC80E6d403b6381393e52f4665ECA328558)
    +++ description: None
```

Generated with discovered.json: 0x98a635e12ba5a020e1afbf1f83ca102698f0647f

# Diff at Tue, 02 Sep 2025 15:11:00 GMT:

- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f5ac0f88bdc411ecf49ff6c20d5dd0db181a0c91 block: 1755516515
- current timestamp: 1755516515

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 1755516515 (main branch discovery), not current.

```diff
    contract Paradex (eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      usedTypes.0.arg.760308386675154762009993173725077399730170358078020153308029499928875469870:
+        "Starknet Aggregator (since v0.14.0)"
      usedTypes.0.arg.793595346346724189681221050719974054861327641387231526786912662354259445535:
+        "StarkNet OS (since v0.14.0)"
    }
```

Generated with discovered.json: 0x5f275f2ca9ad68c08cd5b34b0b1ed6c48855f2f0

# Diff at Mon, 01 Sep 2025 10:01:10 GMT:

Merge mark

Generated with discovered.json: 0xac3c0f6d31e2292aa9b41ad0cc3e92ea291a679f

# Diff at Mon, 18 Aug 2025 11:28:43 GMT:

- chain: ethereum
- author: Sergey Shemyakov (<sergey.shemyakov@l2beat.com>)
- comparing to: main@fe24f7ff6ba877c67c4979d7e65d3cb7a45f1040 block: 1748851607
- current timestamp: 1755516515

## Description

Increased the maximal possible bridge balance.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
+++ description: The maximum total balance that can be locked in the bridge.
      values.maxTotalBalance:
-        60000000000000
+        100000000000000
    }
```

Generated with discovered.json: 0x5ac3cef67b11bc2cd37a6af48bfe2ff0f037c5a5

# Diff at Mon, 14 Jul 2025 12:45:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@9f4300dad2f3d080cd56fa311d4a848556c74e72 block: 22615702
- current block number: 22615702

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22615702 (main branch discovery), not current.

```diff
    contract Paradex Multisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      address:
-        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
+        "eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
      values.$implementation:
-        "0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
+        "eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552"
      values.$members.0:
-        "0x64F4396bb0669C72858Cc50C779b48EB25F45770"
+        "eth:0x64F4396bb0669C72858Cc50C779b48EB25F45770"
      values.$members.1:
-        "0x2871B956bC19D25961E9a7519f32D7fDaA21B403"
+        "eth:0x2871B956bC19D25961E9a7519f32D7fDaA21B403"
      values.$members.2:
-        "0x804d60CB1ade94511f7915A2062948685Ca8C81f"
+        "eth:0x804d60CB1ade94511f7915A2062948685Ca8C81f"
      values.$members.3:
-        "0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6"
+        "eth:0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6"
      values.$members.4:
-        "0x59232aC80E6d403b6381393e52f4665ECA328558"
+        "eth:0x59232aC80E6d403b6381393e52f4665ECA328558"
      implementationNames.0x0a64d3D7747549aF6d65C225D56ac8f71e436B93:
-        "GnosisSafeProxy"
      implementationNames.0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
-        "GnosisSafe"
      implementationNames.eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93:
+        "GnosisSafeProxy"
      implementationNames.eth:0xd9Db270c1B5E3Bd161E8c8503c55cEABeE709552:
+        "GnosisSafe"
    }
```

```diff
    EOA  (0x2871B956bC19D25961E9a7519f32D7fDaA21B403) {
    +++ description: None
      address:
-        "0x2871B956bC19D25961E9a7519f32D7fDaA21B403"
+        "eth:0x2871B956bC19D25961E9a7519f32D7fDaA21B403"
    }
```

```diff
    EOA  (0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512) {
    +++ description: None
      address:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "eth:0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
    }
```

```diff
    EOA  (0x64F4396bb0669C72858Cc50C779b48EB25F45770) {
    +++ description: None
      address:
-        "0x64F4396bb0669C72858Cc50C779b48EB25F45770"
+        "eth:0x64F4396bb0669C72858Cc50C779b48EB25F45770"
    }
```

```diff
    EOA  (0x661B48092a5af3F8d5B551D66f5B3F639deD3155) {
    +++ description: None
      address:
-        "0x661B48092a5af3F8d5B551D66f5B3F639deD3155"
+        "eth:0x661B48092a5af3F8d5B551D66f5B3F639deD3155"
    }
```

```diff
    EOA  (0x804d60CB1ade94511f7915A2062948685Ca8C81f) {
    +++ description: None
      address:
-        "0x804d60CB1ade94511f7915A2062948685Ca8C81f"
+        "eth:0x804d60CB1ade94511f7915A2062948685Ca8C81f"
    }
```

```diff
    EOA  (0x94d5dc7c96Eb6176783787669571970C7ba43e01) {
    +++ description: None
      address:
-        "0x94d5dc7c96Eb6176783787669571970C7ba43e01"
+        "eth:0x94d5dc7c96Eb6176783787669571970C7ba43e01"
    }
```

```diff
    EOA  (0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6) {
    +++ description: None
      address:
-        "0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6"
+        "eth:0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6"
    }
```

```diff
    EOA  (0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2) {
    +++ description: None
      address:
-        "0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2"
+        "eth:0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2"
    }
```

```diff
    EOA  (0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199) {
    +++ description: None
      address:
-        "0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
+        "eth:0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      address:
-        "0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
+        "eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
+++ description: NOT the same as the `GOVERNANCE_ADMIN` access control role (see implementation) but managed by it.
+++ severity: HIGH
      values.$admin:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.$implementation:
-        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.$pastUpgrades.0.2.0:
-        "0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"
+        "eth:0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"
      values.$pastUpgrades.1.2.0:
-        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.$pastUpgrades.2.2.0:
-        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.$pastUpgrades.3.2.0:
-        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.accessControl.GOVERNANCE_ADMIN.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.APP_GOVERNOR.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.APP_ROLE_ADMIN.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.TOKEN_ADMIN.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.UPGRADE_GOVERNOR.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.SECURITY_ADMIN.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.SECURITY_AGENT.members.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.bridgedToken:
-        "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
+        "eth:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
      values.depositorAddress:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove the proxy upgrader role (governor) via the `GovernanceAdminOnly` modifier in the implementation.
      values.govAdminAC.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.implementation:
-        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
+        "eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.l2TokenContract:
-        "0x311d3706Ce8A7d337Bcb67Cd53b0ED7b019C6353"
+        "eth:0x311d3706Ce8A7d337Bcb67Cd53b0ED7b019C6353"
      values.manager:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.messagingContract:
-        "0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
+        "eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
      values.secAdminAC.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      implementationNames.0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3:
-        "Proxy"
      implementationNames.0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77:
-        "StarknetERC20Bridge"
      implementationNames.eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3:
+        "Proxy"
      implementationNames.eth:0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77:
+        "StarknetERC20Bridge"
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      address:
-        "0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
+        "eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
+++ description: Permissioned to upgrade the proxy implementation and access `onlyGovernance` restricted calls.
+++ severity: HIGH
      values.$admin:
-        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
+        "eth:0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
      values.$implementation:
-        "0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
+        "eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
      values.$pastUpgrades.0.2.0:
-        "0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"
+        "eth:0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"
      values.$pastUpgrades.1.2.0:
-        "0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
+        "eth:0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
      values.$pastUpgrades.2.2.0:
-        "0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"
+        "eth:0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"
      values.$pastUpgrades.3.2.0:
-        "0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
+        "eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
      values.feeCollector:
-        "0x0000000000000000000000000000000000000000"
+        "eth:0x0000000000000000000000000000000000000000"
      values.implementation:
-        "0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
+        "eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
      values.operators.0:
-        "0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2"
+        "eth:0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2"
      values.verifier:
-        "0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60"
+        "eth:0x47312450B3Ac8b5b8e247a6bB6d523e7605bDb60"
      implementationNames.0xF338cad020D506e8e3d9B4854986E0EcE6C23640:
-        "Proxy"
      implementationNames.0x2793010E6711Acd5C46ed17f2183a9d58db71e04:
-        "Starknet"
      implementationNames.eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640:
+        "Proxy"
      implementationNames.eth:0x2793010E6711Acd5C46ed17f2183a9d58db71e04:
+        "Starknet"
    }
```

```diff
    EOA  (0xfF206f46453A9dd8e1664532788f4987c15B937d) {
    +++ description: None
      address:
-        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
+        "eth:0xfF206f46453A9dd8e1664532788f4987c15B937d"
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      address:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.$implementation:
-        "0x41675C099F32341bf84BFc5382aF534df5C7461a"
+        "eth:0x41675C099F32341bf84BFc5382aF534df5C7461a"
      values.$members.0:
-        "0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
+        "eth:0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
      values.$members.1:
-        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
+        "eth:0xfF206f46453A9dd8e1664532788f4987c15B937d"
      values.$members.2:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "eth:0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.$members.3:
-        "0x94d5dc7c96Eb6176783787669571970C7ba43e01"
+        "eth:0x94d5dc7c96Eb6176783787669571970C7ba43e01"
      values.$members.4:
-        "0x661B48092a5af3F8d5B551D66f5B3F639deD3155"
+        "eth:0x661B48092a5af3F8d5B551D66f5B3F639deD3155"
      implementationNames.0xFF57A3bB6465501c993acF8f3b29125a862661C0:
-        "SafeProxy"
      implementationNames.0x41675C099F32341bf84BFc5382aF534df5C7461a:
-        "Safe"
      implementationNames.eth:0xFF57A3bB6465501c993acF8f3b29125a862661C0:
+        "SafeProxy"
      implementationNames.eth:0x41675C099F32341bf84BFc5382aF534df5C7461a:
+        "Safe"
    }
```

```diff
+   Status: CREATED
    contract Paradex Multisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93)
    +++ description: None
```

```diff
+   Status: CREATED
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3)
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
```

```diff
+   Status: CREATED
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640)
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
```

```diff
+   Status: CREATED
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0)
    +++ description: None
```

Generated with discovered.json: 0x700957dd46ee6b1092cee792ff3594c6547c0538

# Diff at Fri, 04 Jul 2025 12:19:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f56dc47fe915564d4555300304da4d3bcbc087f block: 22615702
- current block number: 22615702

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22615702 (main branch discovery), not current.

```diff
    contract Paradex Multisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
+        "eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
      receivedPermissions.1.from:
-        "ethereum:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
+        "eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
    }
```

```diff
    EOA  (0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
+        "eth:0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      receivedPermissions.0.from:
-        "ethereum:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
+        "eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
      receivedPermissions.1.from:
-        "ethereum:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
+        "eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
      receivedPermissions.2.from:
-        "ethereum:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
+        "eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
      receivedPermissions.3.from:
-        "ethereum:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
+        "eth:0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"
    }
```

Generated with discovered.json: 0x06b8cb02e67eafa4cb374a7cf3e36f0be8d2ff96

# Diff at Mon, 02 Jun 2025 08:07:03 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2fee84b782a329885c84742cf9cf43143842a2d5 block: 22517899
- current block number: 22615702

## Description

multisig signer change.

## Watched changes

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.5:
-        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
      values.$members.4:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
      values.$members.3:
-        "0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
+        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.$members.2:
-        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
+        "0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xf6ef8c26f5df719343c2ab5716cb64bd279d3fc8

# Diff at Fri, 23 May 2025 09:41:01 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@69cd181abbc3c830a6caf2f4429b37cae72ffdb8 block: 22517899
- current block number: 22517899

## Description

Introduced .role field on each permission, defaulting to field name on which it was defined (with '.' prefix)

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22517899 (main branch discovery), not current.

```diff
    contract Paradex Multisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      receivedPermissions.1.role:
+        ".$admin"
      receivedPermissions.0.role:
+        ".$admin"
    }
```

```diff
    EOA  (0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2) {
    +++ description: None
      receivedPermissions.0.role:
+        ".operators"
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      receivedPermissions.3.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.3.description:
+        "disable the withdrawal limit and manage the security agent role that can enable it."
      receivedPermissions.3.role:
+        ".secAdminAC"
      receivedPermissions.2.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.2.description:
-        "disable the withdrawal limit and manage the security agent role that can enable it."
      receivedPermissions.2.role:
+        ".$admin"
      receivedPermissions.1.role:
+        ".govAdminAC"
      receivedPermissions.0.role:
+        ".secAgentAC"
    }
```

Generated with discovered.json: 0xf7ad29432de7c8c023f91d04532287efa3f3de15

# Diff at Mon, 19 May 2025 15:28:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2ba4be7822b161a6616bac837b3f7f03225f5cb9 block: 22467133
- current block number: 22517899

## Description

Upgrade USDC Bridge to change withdrawal limit: now 0% meaning enabling the withdrawal limit pauses withdrawals.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours.
      description:
-        "Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours."
+        "Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 0% of the locked funds per 24 hours."
      values.$pastUpgrades.3:
+        ["2025-05-16T18:05:23.000Z","0x6df9f1b6e2fe53f2ea980ff4908aca6e43dc77e17cfdb869c67e4879c49eabf2",["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]]
      values.$upgradeCount:
-        3
+        4
      values.accessControl.APP_ROLE_ADMIN.members.1:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.APP_ROLE_ADMIN.members.0:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.SECURITY_ADMIN.members.0:
-        "0x0000000000000000000000000000000000000020"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.SECURITY_AGENT.members.0:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAdminAC.0:
-        "0x0000000000000000000000000000000000000020"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.0:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: The withdrawal limit in percent of locked funds per 24 hours. This value is immutable and needs an implementation upgrade to be changed.
      values.withdrawLimitPct:
-        5
+        0
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.5:
+        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
      values.$members.4:
-        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
+        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.$members.3:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "0xdaA9c7160E33d7c5C7D292f452c074Ec60f5C199"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 6 (50%)"
      receivedPermissions.3:
+        {"permission":"upgrade","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"}
      receivedPermissions.2:
+        {"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"disable the withdrawal limit and manage the security agent role that can enable it."}
      receivedPermissions.1.permission:
-        "upgrade"
+        "interact"
      receivedPermissions.1.description:
+        "manage critical access control roles related to upgrades and set the proxy governor that can upgrade the implementation."
      receivedPermissions.0.description:
-        "manage critical access control roles related to upgrades and set the proxy governor that can upgrade the implementation."
+        "enable the withdrawal limit."
    }
```

Generated with discovered.json: 0x4fb9c8d6725ebbb01ac220ea9e445c77c4f32c38

# Diff at Wed, 14 May 2025 11:06:55 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@03d2420745f9fd123e05c87dd48abe70f160c805 block: 22467133
- current block number: 22467133

## Description

Config: cleaned starknet templates.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22467133 (main branch discovery), not current.

```diff
    EOA  (0x0000000000000000000000000000000000000020) {
    +++ description: None
      receivedPermissions:
+        [{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"disable the withdrawal limit and manage the security agent role that can enable it."}]
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      values.secAdminAC.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "0x0000000000000000000000000000000000000020"
      values.secAgentAC.0:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      fieldMeta.govAdminAC.description:
-        "This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation."
+        "This role is not the proxy upgrade admin role, but can assign / remove the proxy upgrader role (governor) via the `GovernanceAdminOnly` modifier in the implementation."
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      receivedPermissions.3:
-        {"permission":"upgrade","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"}
      receivedPermissions.2:
-        {"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"disable the withdrawal limit."}
      receivedPermissions.1.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.1.description:
-        "enable the withdrawal limit."
      receivedPermissions.0.description:
-        "manage critical access control roles and the role that can upgrade the implementation."
+        "manage critical access control roles related to upgrades and set the proxy governor that can upgrade the implementation."
    }
```

Generated with discovered.json: 0xeb920aa3ac64f1a9fcc2dcdd8f359c14bee22356

# Diff at Mon, 12 May 2025 12:14:39 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@43865580b95b7ff3abb4f43944aed50cc5d69ee3 block: 22397521
- current block number: 22467133

## Description

MS member change.

## Watched changes

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.3:
-        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
+        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.$members.2:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
      values.$members.1:
-        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
+        "0x94d5dc7c96Eb6176783787669571970C7ba43e01"
    }
```

Generated with discovered.json: 0x0c5aea8beabb3eb8b22ae0629db8e3878028313b

# Diff at Fri, 02 May 2025 17:24:10 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@c598e33a0c469175b7abbd6c2a13b47b63d6b6a4 block: 22337719
- current block number: 22397521

## Description

MS signer change.

## Watched changes

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.4:
-        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
+        "0xfF206f46453A9dd8e1664532788f4987c15B937d"
      values.$members.3:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
      values.$members.2:
-        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
+        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.$members.1:
-        "0x31fB42E93b573F1e84a51Cc1a5792e3D63FDE7A6"
+        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
    }
```

Generated with discovered.json: 0x6bc586b180876a779af071c9eedc453ec076dd92

# Diff at Tue, 29 Apr 2025 08:19:08 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@ef7477af00fe0b57a2f7cacf7e958c12494af662 block: 22337719
- current block number: 22337719

## Description

Field .issuedPermissions is removed from the output as no longer needed. Added 'permissionsConfigHash' due to refactoring of the modelling process (into a separate command).

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22337719 (main branch discovery), not current.

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      issuedPermissions:
-        [{"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"disable the withdrawal limit.","via":[]},{"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"enable the withdrawal limit.","via":[]},{"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"manage critical access control roles and the role that can upgrade the implementation.","via":[]},{"permission":"upgrade","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","via":[]}]
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions:
-        [{"permission":"governStarknet","to":"0x0a64d3D7747549aF6d65C225D56ac8f71e436B93","via":[]},{"permission":"operateStarknet","to":"0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2","via":[]},{"permission":"upgrade","to":"0x0a64d3D7747549aF6d65C225D56ac8f71e436B93","via":[]}]
    }
```

Generated with discovered.json: 0xa5acd8e953e44b424458f0e539f3d1c0e0e37f68

# Diff at Thu, 24 Apr 2025 08:36:50 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f3ec8b7fe4d902b94844aa2f7ddfb2affe4f3f61 block: 22297523
- current block number: 22337719

## Description

Gov updated, EOA upgrader removed.

## Watched changes

```diff
    contract undefined (0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"upgrade","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"}]
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      issuedPermissions.4:
-        {"permission":"upgrade","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","via":[]}
      issuedPermissions.3.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.3.description:
-        "disable the withdrawal limit."
      issuedPermissions.2.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.2.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      issuedPermissions.2.description:
+        "disable the withdrawal limit."
+++ description: NOT the same as the `GOVERNANCE_ADMIN` access control role (see implementation) but managed by it.
+++ severity: HIGH
      values.$admin:
-        ["0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","0xFF57A3bB6465501c993acF8f3b29125a862661C0"]
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
    }
```

Generated with discovered.json: 0x89caf88c44bb5e49c837e20db90c1af5dee5a3a2

# Diff at Fri, 18 Apr 2025 17:58:18 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@1dee5bc960c23f20e33ad3548023a46f9d9c2128 block: 22281682
- current block number: 22297523

## Description

signer changes in the governing MSigs, USDC bridge still EOA-governed though.

## Watched changes

```diff
    contract undefined (0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c) {
    +++ description: None
      receivedPermissions.3:
-        {"permission":"upgrade","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"}
      receivedPermissions.2:
-        {"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"disable the withdrawal limit."}
      receivedPermissions.1:
-        {"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"enable the withdrawal limit."}
      receivedPermissions.0.permission:
-        "interact"
+        "upgrade"
      receivedPermissions.0.description:
-        "manage critical access control roles and the role that can upgrade the implementation."
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      issuedPermissions.6:
-        {"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"disable the withdrawal limit.","via":[]}
      issuedPermissions.5:
-        {"permission":"upgrade","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","via":[]}
      issuedPermissions.4.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.4.description:
-        "enable the withdrawal limit."
      issuedPermissions.3.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      issuedPermissions.2.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.2.to:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      issuedPermissions.2.description:
-        "manage critical access control roles and the role that can upgrade the implementation."
      issuedPermissions.1.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      issuedPermissions.0.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: NOT the same as the `GOVERNANCE_ADMIN` access control role (see implementation) but managed by it.
+++ severity: HIGH
      values.$admin:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        ["0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","0xFF57A3bB6465501c993acF8f3b29125a862661C0"]
      values.accessControl.GOVERNANCE_ADMIN.members.1:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.GOVERNANCE_ADMIN.members.0:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.TOKEN_ADMIN.members.0:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC.1:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC.0:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAdminAC.1:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAdminAC.0:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.1:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.0:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      receivedPermissions.3:
+        {"permission":"upgrade","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3"}
      values.$members.5:
-        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
      values.$members.4:
-        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
+        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
      values.$members.3:
-        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
+        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.$members.2:
-        "0xd123e24C318a14BaF01f487d59D8Ce3F8E1aeE5C"
+        "0x921D35Fc5e1667741c9f3af0303e29b8aB3dC79B"
      values.multisigThreshold:
-        "3 of 6 (50%)"
+        "3 of 5 (60%)"
    }
```

Generated with discovered.json: 0xfa1a198116bb60f60bdd28e2356a011725028810

# Diff at Wed, 16 Apr 2025 12:53:38 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@db872d8b788e204aeb64e983eeb7178891d61d76 block: 22243995
- current block number: 22281682

## Description

EOA removed from main contract, now 'only' present in the main bridge.

## Watched changes

```diff
    contract undefined (0x0000000000000000000000000000000000000020) {
    +++ description: None
      receivedPermissions:
-        [{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"disable the withdrawal limit."},{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"enable the withdrawal limit."},{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"manage critical access control roles and the role that can upgrade the implementation."}]
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      issuedPermissions.9:
-        {"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"disable the withdrawal limit.","via":[]}
      issuedPermissions.8:
-        {"permission":"upgrade","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","via":[]}
      issuedPermissions.7:
-        {"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"enable the withdrawal limit.","via":[]}
      issuedPermissions.6.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      issuedPermissions.5.permission:
-        "interact"
+        "upgrade"
      issuedPermissions.5.to:
-        "0x0000000000000000000000000000000000000020"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      issuedPermissions.5.description:
-        "disable the withdrawal limit."
      issuedPermissions.4.description:
-        "manage critical access control roles and the role that can upgrade the implementation."
+        "enable the withdrawal limit."
      issuedPermissions.3.description:
-        "enable the withdrawal limit."
+        "disable the withdrawal limit."
      issuedPermissions.2.to:
-        "0x0000000000000000000000000000000000000020"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      issuedPermissions.2.description:
-        "enable the withdrawal limit."
+        "manage critical access control roles and the role that can upgrade the implementation."
      issuedPermissions.1.description:
-        "manage critical access control roles and the role that can upgrade the implementation."
+        "enable the withdrawal limit."
      issuedPermissions.0.to:
-        "0x0000000000000000000000000000000000000020"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      values.accessControl.GOVERNANCE_ADMIN.members.2:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.GOVERNANCE_ADMIN.members.1:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.GOVERNANCE_ADMIN.members.0:
-        "0x0000000000000000000000000000000000000020"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      values.accessControl.SECURITY_ADMIN.members.1:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC.2:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC.1:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC.0:
-        "0x0000000000000000000000000000000000000020"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      values.secAdminAC.2:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAdminAC.1:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAdminAC.0:
-        "0x0000000000000000000000000000000000000020"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      values.secAgentAC.2:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.1:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.0:
-        "0x0000000000000000000000000000000000000020"
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.4:
-        {"permission":"operateStarknet","to":"0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2","via":[]}
      issuedPermissions.3:
-        {"permission":"upgrade","to":"0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f","via":[]}
      issuedPermissions.2.permission:
-        "upgrade"
+        "operateStarknet"
      issuedPermissions.2.to:
-        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
+        "0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2"
      issuedPermissions.1.permission:
-        "governStarknet"
+        "upgrade"
      issuedPermissions.1.to:
-        "0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f"
+        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
+++ description: Permissioned to upgrade the proxy implementation and access `onlyGovernance` restricted calls.
+++ severity: HIGH
      values.$admin:
-        ["0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f","0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"]
+        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
    }
```

Generated with discovered.json: 0x07b676fed79eb1ff46c9d1cfc6e03967919be842

# Diff at Fri, 11 Apr 2025 06:46:29 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a946e9842245b891a11dfd66e5a103281bde27da block: 22231621
- current block number: 22243995

## Description

MS signer changes.

## Watched changes

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.5:
+        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
      values.$members.4:
-        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
+        "0x3552F50fFe9517d8c6913992F3d4bA8030Ca1512"
      values.multisigThreshold:
-        "3 of 5 (60%)"
+        "3 of 6 (50%)"
    }
```

Generated with discovered.json: 0xc7b1f536b4e947a2b2af7a716168edbc6347c230

# Diff at Thu, 10 Apr 2025 14:42:54 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@f38a3c9bf359344e4c4cd3006f58271cb8f78d15 block: 22231621
- current block number: 22231621

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 22231621 (main branch discovery), not current.

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      displayName:
-        "Starknet"
    }
```

Generated with discovered.json: 0xf1a5d592dc1b70cb25ca4b2419644a258d2c0a0d

# Diff at Wed, 09 Apr 2025 13:23:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@45b707d5b88f76d72dd5f8252dbef76321c2f829 block: 22208553
- current block number: 22231621

## Description

Upgrade to latest SN stack contracts (includes programHash).

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      sourceHashes.1:
-        "0x2738adbe41339934ae57e5c96fb9d7e42a43ba2b112878bc9227cc1c81de8ee6"
+        "0x8074e96abc7cacf654908c0111c69027cf599f3b67332f3680c5de768a2d6dfe"
      values.$implementation:
-        "0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"
+        "0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
      values.$pastUpgrades.3:
+        ["2023-07-20T11:05:35.000Z","0x7862f09db4097dc43ad1972ca9ee11eaf64a1fbfdb21fe6f84ad6b68d4b9fa56",["0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"]]
      values.$pastUpgrades.2.2:
-        "2023-07-20T11:05:35.000Z"
+        "2025-04-07T20:04:59.000Z"
      values.$pastUpgrades.2.1:
-        "0x7862f09db4097dc43ad1972ca9ee11eaf64a1fbfdb21fe6f84ad6b68d4b9fa56"
+        ["0x2793010E6711Acd5C46ed17f2183a9d58db71e04"]
      values.$pastUpgrades.2.0:
-        ["0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"]
+        "0x63d55b2c0cfa3b1866e99b66c6632e5474e177ce0e3b5d5b68ed8b801d76cc53"
      values.$upgradeCount:
-        3
+        4
      values.aggregatorHashMapped:
-        "StarkNet Aggregator (old)"
+        "Starknet Aggregator (since v0.13.4)"
      values.aggregatorProgramHash:
-        "1161178844461337253856226043908368523817098764221830529880464854589141231910"
+        "273279642033703284306509103355536170486431195329675679055627933497997642494"
      values.identify:
-        "StarkWare_Starknet_2024_9"
+        "StarkWare_Starknet_2025_10"
      values.implementation:
-        "0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"
+        "0x2793010E6711Acd5C46ed17f2183a9d58db71e04"
+++ description: The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated.
+++ severity: HIGH
      values.programHash:
-        "853638403225561750106379562222782223909906501242604214771127703946595519856"
+        "2534935718742676028234156221136000178296467523045214874259117268197132196876"
      values.programHashHistory.5:
+        "853638403225561750106379562222782223909906501242604214771127703946595519856"
      values.programHashMapped:
-        "StarkNet OS (Paradex)"
+        "2534935718742676028234156221136000178296467523045214874259117268197132196876"
      values.feeCollector:
+        "0x0000000000000000000000000000000000000000"
    }
```

## Source code changes

```diff
.../{.flat@22208553 => .flat}/Paradex/Starknet.sol | 207 ++++++++++++++++++---
 1 file changed, 176 insertions(+), 31 deletions(-)
```

Generated with discovered.json: 0x323a73c4e59a58ea7a4f67fc221fb8d9db8c4f25

# Diff at Sun, 06 Apr 2025 08:03:15 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@02dea11f7707601873600e275c4e2b7792c1a190 block: 22187409
- current block number: 22208553

## Description

usdc bridge gov changes.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      values.accessControl.APP_GOVERNOR.members.1:
-        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.APP_GOVERNOR.members.0:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.APP_ROLE_ADMIN.members.1:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
    }
```

Generated with discovered.json: 0x03d3c49cc13e4aca5681486214828592274910c5

# Diff at Thu, 03 Apr 2025 09:11:47 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@ad19dfb413ff34348157f743c194a146b6447e05 block: 22166267
- current block number: 22187409

## Description

Gov roles granted in the USDC bridge.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      issuedPermissions.9:
+        {"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"disable the withdrawal limit.","via":[]}
      issuedPermissions.8:
+        {"permission":"upgrade","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","via":[]}
      issuedPermissions.7:
+        {"permission":"interact","to":"0xFF57A3bB6465501c993acF8f3b29125a862661C0","description":"enable the withdrawal limit.","via":[]}
      issuedPermissions.6.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.6.description:
+        "disable the withdrawal limit."
      issuedPermissions.5.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0x0000000000000000000000000000000000000020"
      issuedPermissions.4.to:
-        "0x0000000000000000000000000000000000000020"
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      issuedPermissions.4.description:
-        "disable the withdrawal limit."
+        "manage critical access control roles and the role that can upgrade the implementation."
      values.accessControl.GOVERNANCE_ADMIN.members.2:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.accessControl.UPGRADE_GOVERNOR.members.0:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC.2:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAdminAC.2:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
      values.secAgentAC.2:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
    }
```

```diff
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0) {
    +++ description: None
      values.$members.4:
+        "0xFE5956a7cD804b93379DE807cB0BE8D0Ad0Cb571"
      values.multisigThreshold:
-        "3 of 4 (75%)"
+        "3 of 5 (60%)"
      receivedPermissions:
+        [{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"disable the withdrawal limit."},{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"enable the withdrawal limit."},{"permission":"interact","from":"0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3","description":"manage critical access control roles and the role that can upgrade the implementation."}]
    }
```

Generated with discovered.json: 0x84361864b63573b6658527d315c9d1b42f887e2c

# Diff at Mon, 31 Mar 2025 10:22:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@71ffebe835be10b6d5d09ef65aa19b910de8a2ec block: 21979760
- current block number: 22166267

## Description

new appgovernor, max USDC balance raise.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      values.accessControl.APP_GOVERNOR.members.1:
+        "0xFF57A3bB6465501c993acF8f3b29125a862661C0"
+++ description: The maximum total balance that can be locked in the bridge.
      values.maxTotalBalance:
-        50000000000000
+        60000000000000
    }
```

```diff
+   Status: CREATED
    contract Paradex Multisig 2 (0xFF57A3bB6465501c993acF8f3b29125a862661C0)
    +++ description: None
```

## Source code changes

```diff
.../ethereum/.flat/Paradex Multisig 2/Safe.sol     | 1088 ++++++++++++++++++++
 .../.flat/Paradex Multisig 2/SafeProxy.p.sol       |   37 +
 2 files changed, 1125 insertions(+)
```

Generated with discovered.json: 0xd0ec5206adf2a943b0433009bacf20878d932750

# Diff at Thu, 27 Mar 2025 11:14:51 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@8cc2e36080df3a74dfd8475d41c64f46203f5218 block: 21979760
- current block number: 21979760

## Description

Config related: add guardian description details, hide some noisy values, hide AddressManager as spam cat, add proposer / challenger to permissioned opfp chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21979760 (main branch discovery), not current.

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      usedTypes.0.arg.2397984267054479079853548842566103781972463965746662494980785692480538410509:
-        "StarkNet OS (Starknet)"
+        "StarkNet OS (since v0.13.3)"
      usedTypes.0.arg.273279642033703284306509103355536170486431195329675679055627933497997642494:
+        "Starknet Aggregator (since v0.13.4)"
      usedTypes.0.arg.2231644845387633655859130162745748394456578773184260372693322394988769337368:
+        "StarkNet OS (since v0.13.4)"
    }
```

Generated with discovered.json: 0xcf31ec92ef38e775e8d040d58b86eba8c646b552

# Diff at Wed, 19 Mar 2025 13:05:14 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@e950b6e93c84855ee2ec1740913b7b4c994b9ae2 block: 21979760
- current block number: 21979760

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21979760 (main branch discovery), not current.

```diff
    contract Paradex Multisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

```diff
    contract undefined (0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c) {
    +++ description: None
      severity:
-        "HIGH"
    }
```

Generated with discovered.json: 0x6c824524074953d0ab51266e48e430626c1ae9f4

# Diff at Tue, 18 Mar 2025 08:13:31 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@4ef7a8dbcec1cd9fec77aae2b73d81347a4ffb13 block: 21979760
- current block number: 21979760

## Description

Config: change Multisig names.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21979760 (main branch discovery), not current.

```diff
    contract Paradex Multisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      name:
-        "ParadexAdminMultisig"
+        "Paradex Multisig"
    }
```

Generated with discovered.json: 0x912a5808e1f03b0fa842f95f8bb99f21abf3421e

# Diff at Thu, 06 Mar 2025 15:19:41 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@64eed24a033030dd2d128180f3ee3f87c3c39f7c block: 21979760
- current block number: 21979760

## Description

config: updates timelock templates, added starknet proghashes to global config.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21979760 (main branch discovery), not current.

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      displayName:
-        "StarkExchange"
+        "Starknet"
      values.aggregatorHashMapped:
+        "StarkNet Aggregator (old)"
      values.programHashMapped:
+        "StarkNet OS (Paradex)"
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"15787695375210609250491147414005894154890873413229882671403677761527504080":"Starknet Aggregator (since v0.13.3)","2397984267054479079853548842566103781972463965746662494980785692480538410509":"StarkNet OS (Starknet)","853638403225561750106379562222782223909906501242604214771127703946595519856":"StarkNet OS (Paradex)","3383082961563516565935611087683915026448707331436034043529592588079494402084":"StarkNet OS (old Paradex, old StarkNet)","3485280386001712778192330279103973322645241679001461923469191557000342180556":"StarkEx Spot v3.0 (ImutableX, Layer2FinanceZK)","770346231394331402493200980986217737662224545740427952627288191358999988146":"ApeX-USDT","3174901404014912024702042974619036870715605532092680335571201877913899936957":"StarkEx Spot v4.0 (RhinoFi, Sorare)","16830627573509542901909952446321116535677491650708854009406762893086223513":"StarkEx Spot v4.5 (Brine, Canvasconnect, Myria, ReddioEX)","2530337539466159944237001094809327283009177793361359619481044346150483328860":"ApeX-USDC 20250130","3114724292040200590153042023978438629733352741898912919152162079752811928849":"StarkEx Perp v2.0 ApeX-USDC","217719352201300445998518619904782191262194843262573339166404641663770051805":"StarkNet (old)","3003515909324298587247571665454372831319437787162989623104387385306791861180":"StarkNet (old)","1161178844461337253856226043908368523817098764221830529880464854589141231910":"StarkNet Aggregator (old)","1921772108187713503530008849184725638117898887391063185252422808224349294626":"StarkNet (old)","3258367057337572248818716706664617507069572185152472699066582725377748079373":"StarkNet (old)","407700941260678649793204927710478760533239334662847444187959202896452163393":"StarkNet (old)","1865367024509426979036104162713508294334262484507712987283009063059134893433":"StarkNet (old)","54878256403880350656938046611252303365750679698042371543935159963667935317":"StarkNet (old)","2479841346739966073527450029179698923866252973805981504232089731754042431018":"StarkNet (old)","109586309220455887239200613090920758778188956576212125550190099009305121410":"StarkNet (old)"}}]
    }
```

Generated with discovered.json: 0x25d429897ca9f76c0d5917833928571151ceba56

# Diff at Wed, 05 Mar 2025 11:05:33 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@2e85261cbf7cfc5afeac755b44f9df82c8a3c4ba block: 21973412
- current block number: 21979760

## Description

discodrive sn stack and starkex chains.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21973412 (main branch discovery), not current.

```diff
    contract ParadexAdminMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      name:
-        "ParadexImplementationGovernorMultisig"
+        "ParadexAdminMultisig"
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours.
      issuedPermissions.6:
+        {"permission":"upgrade","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","via":[]}
      issuedPermissions.5:
+        {"permission":"interact","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","description":"manage critical access control roles and the role that can upgrade the implementation.","via":[]}
      issuedPermissions.4:
+        {"permission":"interact","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","description":"enable the withdrawal limit.","via":[]}
      issuedPermissions.3:
+        {"permission":"interact","to":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","description":"disable the withdrawal limit.","via":[]}
      issuedPermissions.2:
+        {"permission":"interact","to":"0x0000000000000000000000000000000000000020","description":"manage critical access control roles and the role that can upgrade the implementation.","via":[]}
      issuedPermissions.1:
+        {"permission":"interact","to":"0x0000000000000000000000000000000000000020","description":"enable the withdrawal limit.","via":[]}
      issuedPermissions.0.permission:
-        "upgrade"
+        "interact"
      issuedPermissions.0.to:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+        "0x0000000000000000000000000000000000000020"
      issuedPermissions.0.description:
+        "disable the withdrawal limit."
      values.governors:
-        ["0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"]
      values.bridgedToken:
+        "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48"
      values.depositorAddress:
+        "0x0000000000000000000000000000000000000000"
+++ description: Token status managed by the Manager. Only affects deposits.
+++ severity: HIGH
      values.depositStatus:
+        "active"
      values.estimateDepositFeeWei:
+        100000000000000
      values.estimateEnrollmentFeeWei:
+        500000000000000
+++ description: This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation.
      values.govAdminAC:
+        ["0x0000000000000000000000000000000000000020","0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"]
      values.l2TokenContract:
+        "0x311d3706Ce8A7d337Bcb67Cd53b0ED7b019C6353"
      values.manager:
+        "0x0000000000000000000000000000000000000000"
      values.messagingContract:
+        "0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
      values.secAdminAC:
+        ["0x0000000000000000000000000000000000000020","0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"]
      values.secAgentAC:
+        ["0x0000000000000000000000000000000000000020","0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"]
+++ description: inactive: withdrawals are not limited, any number: withdrawals are limited and the number is the intraday allowance that is left.
+++ severity: HIGH
      values.withdrawalLimitStatus:
+        "inactive"
+++ description: The withdrawal limit in percent of locked funds per 24 hours. This value is immutable and needs an implementation upgrade to be changed.
      values.withdrawLimitPct:
+        5
      fieldMeta.maxTotalBalance.severity:
-        "MEDIUM"
      fieldMeta.maxTotalBalance.description:
-        "Maximum bridge balance allowed (currentBalance + depositAmount <= maxTotalBalance)"
+        "The maximum total balance that can be locked in the bridge."
      fieldMeta.maxTotalBalance.type:
-        "RISK_PARAMETER"
      fieldMeta.$admin:
+        {"severity":"HIGH","description":"NOT the same as the `GOVERNANCE_ADMIN` access control role (see implementation) but managed by it."}
      fieldMeta.withdrawalLimitStatus:
+        {"severity":"HIGH","description":"inactive: withdrawals are not limited, any number: withdrawals are limited and the number is the intraday allowance that is left."}
      fieldMeta.depositStatus:
+        {"severity":"HIGH","description":"Token status managed by the Manager. Only affects deposits."}
      fieldMeta.withdrawLimitPct:
+        {"description":"The withdrawal limit in percent of locked funds per 24 hours. This value is immutable and needs an implementation upgrade to be changed."}
      fieldMeta.accessControl:
+        {"severity":"HIGH","description":"Access control map of the contract. The individual (pickRoleMembers) permissions need to be added if a new role becomes active."}
      fieldMeta.govAdminAC:
+        {"description":"This role is not the proxy upgrade admin role, but can assign / remove it via the `GovernanceAdminOnly` modifier or as a role admin in the implementation."}
      template:
+        "starknet/StarknetERC20Bridge"
      description:
+        "Standard Starkware bridge escrow (single token). Withdrawals can be throttled to 5% of the locked funds per 24 hours."
      usedTypes:
+        [{"typeCaster":"Mapping","arg":{"0":"unknown","1":"pending","2":"active","3":"deactivated"}},{"typeCaster":"Mapping","arg":{"115792089237316195423570985008687907853269984665640564039457584007913129639935":"inactive"}}]
      category:
+        {"name":"External Bridges","priority":1}
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles.
      description:
-        "Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to read L2 -> L1 messages and send L1 -> L2 message. Critical configuration values for the L2's logic are defined here by various governance roles."
+        "Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to consume L2 -> L1 messages and send L1 -> L2 messages. Critical configuration values for the L2's logic are defined here by various governance roles."
      values.governors:
-        ["0x8Cef438c3e363e15F9619e32D9b5D04ff777D670","0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"]
      fieldMeta.isFinalized.description:
-        "Finalizes most of the configuration of the Starknet contract, which cannot be changed afterwards (only thorugh an upgrade)."
+        "Finalizes most of the configuration of the contract, which cannot be changed afterwards (only thorugh an upgrade)."
      displayName:
+        "StarkExchange"
    }
```

Generated with discovered.json: 0xe78246ec0e1cf3a12468e99d0ad4f6cdb7bd7406

# Diff at Tue, 04 Mar 2025 12:05:46 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@40abad0e9dad8439d751a811eb767233c5a70a2f block: 21629810
- current block number: 21973412

## Description

config related: starknet discodrive.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21629810 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      severity:
+        "HIGH"
      sinceBlock:
+        18927365
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      sinceBlock:
+        17939980
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to read L2 -> L1 messages and send L1 -> L2 message. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.1.to:
-        "0x8Cef438c3e363e15F9619e32D9b5D04ff777D670"
+        "0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f"
      fieldMeta.$admin:
+        {"severity":"HIGH","description":"Permissioned to upgrade the proxy implementation and access `onlyGovernance` restricted calls."}
      sinceBlock:
+        17733931
    }
```

Generated with discovered.json: 0xbb762d1a259a23cacb05fde683e76c251e76ffab

# Diff at Sat, 01 Mar 2025 11:44:40 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@a345eaeb3dc1d9d41bdaf608eb366f7f0aae874a block: 21629810
- current block number: 21629810

## Description

config related: renamed some starknet contracts.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21629810 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      receivedPermissions.1:
+        {"permission":"upgrade","from":"0xF338cad020D506e8e3d9B4854986E0EcE6C23640"}
      receivedPermissions.0.permission:
-        "upgrade"
+        "governStarknet"
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to read L2 -> L1 messages and send L1 -> L2 message. Critical configuration values for the L2's logic are defined here by various governance roles.
      issuedPermissions.4:
+        {"permission":"upgrade","to":"0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f","via":[]}
      issuedPermissions.3:
+        {"permission":"upgrade","to":"0x0a64d3D7747549aF6d65C225D56ac8f71e436B93","via":[]}
      issuedPermissions.2:
+        {"permission":"operateStarknet","to":"0xC70ae19B5FeAA5c19f576e621d2bad9771864fe2","via":[]}
      issuedPermissions.1.permission:
-        "upgrade"
+        "governStarknet"
      issuedPermissions.1.to:
-        "0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f"
+        "0x8Cef438c3e363e15F9619e32D9b5D04ff777D670"
      issuedPermissions.0.permission:
-        "upgrade"
+        "governStarknet"
      values.programHashHistory:
+        ["3258367057337572248818716706664617507069572185152472699066582725377748079373","54878256403880350656938046611252303365750679698042371543935159963667935317","2479841346739966073527450029179698923866252973805981504232089731754042431018","109586309220455887239200613090920758778188956576212125550190099009305121410","3383082961563516565935611087683915026448707331436034043529592588079494402084"]
      fieldMeta.isFinalized:
+        {"severity":"HIGH","description":"Finalizes most of the configuration of the Starknet contract, which cannot be changed afterwards (only thorugh an upgrade)."}
      template:
+        "starknet/Starknet"
      description:
+        "Central rollup contract. Receives (verified) state roots from the Sequencer, allows users to read L2 -> L1 messages and send L1 -> L2 message. Critical configuration values for the L2's logic are defined here by various governance roles."
      category:
+        {"name":"Local Infrastructure","priority":5}
    }
```

Generated with discovered.json: 0x08f2405e39c2fde28e5ea36d7df05f468ff6a9ef

# Diff at Mon, 20 Jan 2025 11:09:53 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@2c8b4f3d9910bb6371be9b4df87b70856e7d8c64 block: 21629810
- current block number: 21629810

## Description

Rerun on the same block number. Applies fixes to permissions and via field. Renames permission's target to to/from.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21629810 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      receivedPermissions.0.target:
-        "0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
      receivedPermissions.0.from:
+        "0xF338cad020D506e8e3d9B4854986E0EcE6C23640"
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      issuedPermissions.0.target:
-        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      issuedPermissions.0.to:
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      issuedPermissions.1.target:
-        "0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f"
      issuedPermissions.1.to:
+        "0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f"
      issuedPermissions.0.target:
-        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
      issuedPermissions.0.to:
+        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
    }
```

Generated with discovered.json: 0x550dea5c3e912345157a92bde5f3591ea6c43999

# Diff at Mon, 20 Jan 2025 09:25:09 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@82d3b5c180381f7d2d0e30406b2ac10025d0614f block: 21629810
- current block number: 21629810

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 21629810 (main branch discovery), not current.

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      fieldMeta.maxTotalBalance.type:
+        "RISK_PARAMETER"
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      fieldMeta.programHash.type:
+        "CODE_CHANGE"
    }
```

Generated with discovered.json: 0x6d126dc7b8a43e5c366fbdb3785e8bc0ef5d5754

# Diff at Wed, 15 Jan 2025 12:14:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@3ea176aee1470e5ec80e65adfc81a954f84584d8 block: 20711342
- current block number: 21629810

## Description

Bridging limit increased to 50M USDC.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
+++ description: Maximum bridge balance allowed (currentBalance + depositAmount <= maxTotalBalance)
+++ severity: MEDIUM
      values.maxTotalBalance:
-        30000000000000
+        50000000000000
    }
```

Generated with discovered.json: 0x44ab48f71bfdcd945a79d579c492d972aa6299e6

# Diff at Mon, 21 Oct 2024 11:08:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@8895d33866f5665c4c710f4ddaa32bfa63cc3c78 block: 20711342
- current block number: 20711342

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20711342 (main branch discovery), not current.

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]
      values.$pastUpgrades.2.1:
-        ["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]
+        "0x7288e6bd014f04b9aa916599a60854eb8de2106cb95030762a2372751de95922"
      values.$pastUpgrades.1.2:
+        ["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]
      values.$pastUpgrades.1.1:
-        ["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]
+        "0x015d716fec0e72b13c6ec480a008653d2402eb0e216c3b1adcb87d13582c6a7a"
      values.$pastUpgrades.0.2:
+        ["0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"]
      values.$pastUpgrades.0.1:
-        ["0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"]
+        "0x25fbb19a94fb450c7254e45b992272c2d6dd6b24692e34e87052621e4df3cfed"
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      values.$pastUpgrades.2.2:
+        ["0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"]
      values.$pastUpgrades.2.1:
-        ["0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"]
+        "0xe78b11cbf1332af60b8da9b2eaf51ec52cdc5bdc7cc0a89af3c2fbb0936c14d8"
      values.$pastUpgrades.1.2:
+        ["0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"]
      values.$pastUpgrades.1.1:
-        ["0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"]
+        "0x7292984e71d89bd82d8555a1060cf741e9090f33874c6bc3b87db6d1352784d0"
      values.$pastUpgrades.0.2:
+        ["0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"]
      values.$pastUpgrades.0.1:
-        ["0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"]
+        "0x7862f09db4097dc43ad1972ca9ee11eaf64a1fbfdb21fe6f84ad6b68d4b9fa56"
    }
```

Generated with discovered.json: 0x88a9ed2bdb9de6914e7c8cfeae2a6714954671aa

# Diff at Mon, 14 Oct 2024 10:54:12 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1afc77ff111ceb0970e7d09efcc7b2f376b0c281 block: 20711342
- current block number: 20711342

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20711342 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      sourceHashes:
+        ["0x81a7349eebb98ac33b0bc6842e3cb258034a8f2a4ba004570bb8e2e25947f9ff","0xd42bbf9f7dcd3720a7fc6bdc6edfdfae8800a37d6dd4decfa0ef6ca4a2e88940"]
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      sourceHashes:
+        ["0x81a134f478bcc2b72c5f77df62e5b52cd55cefd6329f8e306ac6d28f31d467c2","0xbe08cd77d92ae2b4d333c5d2850e16d06e16d98de2a8435e0a49dc35ad73b915"]
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      sourceHashes:
+        ["0xfd5ac94c5a362e7426efd613abbaca3b838cf7f6089b44d9c0d4f675ca4467b3","0x2738adbe41339934ae57e5c96fb9d7e42a43ba2b112878bc9227cc1c81de8ee6"]
    }
```

Generated with discovered.json: 0x3feebd6e9b9d1b6de86173f784d48831f04f959c

# Diff at Tue, 01 Oct 2024 10:54:01 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@bd754dc73c66120164006054f8d25c5fae9cd910 block: 20711342
- current block number: 20711342

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20711342 (main branch discovery), not current.

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-08-18T06:47:11.000Z",["0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"]],["2024-05-28T11:01:11.000Z",["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]],["2024-06-15T09:52:23.000Z",["0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"]]]
      values.$upgradeCount:
+        3
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      values.$pastUpgrades:
+        [["2023-07-20T11:05:35.000Z",["0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"]],["2024-03-13T16:21:59.000Z",["0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"]],["2024-09-08T16:05:35.000Z",["0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"]]]
      values.$upgradeCount:
+        3
    }
```

Generated with discovered.json: 0xdc3306b785cc9e7d6a26a2f16a3579d38722b9b2

# Diff at Mon, 09 Sep 2024 06:43:56 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@fd881462cca0d7ef4519f907f3c6cfd5fe1cde8f block: 20420390
- current block number: 20711342

## Description

Aggregator compatibility upgrade. (See also recent Starknet upgrade to the same implementation / programHashes)
- add aggregatorProgramHash and support aggregation
- add multiple blob support

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      values.$implementation:
-        "0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
+        "0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"
      values.identify:
-        "StarkWare_Starknet_2024_8"
+        "StarkWare_Starknet_2024_9"
      values.implementation:
-        "0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
+        "0x47103A9b801eB6a63555897d399e4b7c1c8Eb5bC"
+++ description: The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated.
+++ severity: HIGH
      values.programHash:
-        "3383082961563516565935611087683915026448707331436034043529592588079494402084"
+        "853638403225561750106379562222782223909906501242604214771127703946595519856"
      values.aggregatorProgramHash:
+        "1161178844461337253856226043908368523817098764221830529880464854589141231910"
    }
```

## Source code changes

```diff
.../{.flat@20420390 => .flat}/Paradex/Starknet.sol | 297 ++++++++++++++++-----
 1 file changed, 223 insertions(+), 74 deletions(-)
```

Generated with discovered.json: 0x0e0b96c8f79c3e7a254842be941a4c2db301e2e0

# Diff at Fri, 30 Aug 2024 07:54:25 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@6c1bd1f41fadf5f2cb1c1805b5a2c6138a3ed35a block: 20420390
- current block number: 20420390

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20420390 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      receivedPermissions.0.via:
-        []
    }
```

Generated with discovered.json: 0xd5cc157e69ce6b3e0ed1db41e96eeb1707d6d0e1

# Diff at Wed, 21 Aug 2024 10:04:53 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2f6dde3357bf5d79196b6e94f79d853a6c4ec72b block: 20420390
- current block number: 20420390

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20420390 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      assignedPermissions:
-        {"upgrade":["0xF338cad020D506e8e3d9B4854986E0EcE6C23640"]}
      receivedPermissions:
+        [{"permission":"upgrade","target":"0xF338cad020D506e8e3d9B4854986E0EcE6C23640","via":[]}]
    }
```

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c","via":[]}]
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      issuedPermissions:
+        [{"permission":"upgrade","target":"0x0a64d3D7747549aF6d65C225D56ac8f71e436B93","via":[]},{"permission":"upgrade","target":"0x2E6fe05FE3f9a6622092Fd75439D53f01eb8A74f","via":[]}]
    }
```

Generated with discovered.json: 0x10f525307b98b5fe66ef9ce9c3a491523cb6e8bc

# Diff at Fri, 09 Aug 2024 10:11:17 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@1f0da1d0aab7bc6b3b5e54e7e93480bd98e57035 block: 20420390
- current block number: 20420390

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20420390 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      assignedPermissions.admin:
-        ["0xF338cad020D506e8e3d9B4854986E0EcE6C23640"]
      assignedPermissions.upgrade:
+        ["0xF338cad020D506e8e3d9B4854986E0EcE6C23640"]
      values.$multisigThreshold:
-        "2 of 5 (40%)"
      values.getOwners:
-        ["0x64F4396bb0669C72858Cc50C779b48EB25F45770","0x2871B956bC19D25961E9a7519f32D7fDaA21B403","0x804d60CB1ade94511f7915A2062948685Ca8C81f","0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6","0x59232aC80E6d403b6381393e52f4665ECA328558"]
      values.getThreshold:
-        2
      values.$members:
+        ["0x64F4396bb0669C72858Cc50C779b48EB25F45770","0x2871B956bC19D25961E9a7519f32D7fDaA21B403","0x804d60CB1ade94511f7915A2062948685Ca8C81f","0xBF6aAc7Ae78B351180AD42b3dc5087eAd886B4A6","0x59232aC80E6d403b6381393e52f4665ECA328558"]
      values.$threshold:
+        2
      values.multisigThreshold:
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0x19d674117e91560c9f20fdaf4005960604374454

# Diff at Tue, 30 Jul 2024 15:53:58 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@51c652e40232eac8e60e9b31aa56f09071495fef block: 20110229
- current block number: 20420390

## Description

Accesscontrol roles of APP_GOVERNOR and APP_ROLE_ADMIN are given to the EOA that already has the upgrade admin and GOVERNANCE_ADMIN roles, not adding any new net permissions. `maxTotalBalance' raised from 20M to 30M USDC.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      values.accessControl.APP_GOVERNOR.members.0:
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      values.accessControl.APP_ROLE_ADMIN.members.0:
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
+++ description: Maximum bridge balance allowed (currentBalance + depositAmount <= maxTotalBalance)
+++ severity: MEDIUM
      values.maxTotalBalance:
-        20000000000000
+        30000000000000
    }
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20110229 (main branch discovery), not current.

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      fieldMeta:
+        {"maxTotalBalance":{"severity":"MEDIUM","description":"Maximum bridge balance allowed (currentBalance + depositAmount <= maxTotalBalance)"}}
    }
```

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      fieldMeta:
+        {"programHash":{"severity":"HIGH","description":"The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated."}}
    }
```

Generated with discovered.json: 0xba9734e5204d6418a6b64ea98fb1b0a818f3c2a6

# Diff at Thu, 18 Jul 2024 10:32:31 GMT:

- chain: ethereum
- author: Adrian Adamiak (<adrian@adamiak.net>)
- comparing to: main@d89fe52cb65d643cef712d1d7910564a7acf2dce block: 20110229
- current block number: 20110229

## Description

Discovery rerun on the same block number with only config-related changes.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 20110229 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      assignedPermissions:
+        {"admin":["0xF338cad020D506e8e3d9B4854986E0EcE6C23640"]}
    }
```

Generated with discovered.json: 0x093f5b4f3898a34ecc9a8ea8c23c6863f5bd5dfb

# Diff at Mon, 17 Jun 2024 08:11:27 GMT:

- chain: ethereum
- author: sekuba (<29250140+sekuba@users.noreply.github.com>)
- comparing to: main@f39ec7f15738d4847f0cbde4818140d42e26440f block: 19973942
- current block number: 20110229

## Description

The proxyGovernance is given the roles GOVERNANCE_ADMIN (can give governance roles) and SECURITY_ADMIN (can activate withdrawal limit) on the paradex USDC bridge. This is in line with the config before the implementation upgrade and already reflected on the project page.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      values.accessControl.GOVERNANCE_ADMIN.members.1:
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
      values.accessControl.SECURITY_ADMIN.members.1:
+        "0xa1F2ecaC6E3E593ED58B9ac5fa4B97962892E77c"
    }
```

Generated with discovered.json: 0xc5260cb25ec9651795eb7d1168c49550b1812f5e

# Diff at Wed, 29 May 2024 07:11:17 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@bca8b8ea4d1ba80d5f20f68bede9336b90b01434 block: 19532051
- current block number: 19973942

## Description

The USDC Bridge (only bridge in use by Paradex) implementation is upgraded to the one used on starknet currently (code-identical). The ProxyGovernor (allowed to upgrade the implementation) stays the same, and new accessControl roles are not set.

See also the notes `# Diff at Tue, 13 Feb 2024 12:27:47 GMT` in `discovery/starknet/ethereum/diffHistory.md`.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      upgradeability.implementation:
-        "0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"
+        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      implementations.0:
-        "0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"
+        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.accessControl.GOVERNANCE_ADMIN:
+        {"adminRole":"GOVERNANCE_ADMIN","members":["0x0000000000000000000000000000000000000020"]}
      values.accessControl.APP_GOVERNOR:
+        {"adminRole":"APP_ROLE_ADMIN","members":[]}
      values.accessControl.APP_ROLE_ADMIN:
+        {"adminRole":"GOVERNANCE_ADMIN","members":[]}
      values.accessControl.OPERATOR:
+        {"adminRole":"APP_ROLE_ADMIN","members":[]}
      values.accessControl.TOKEN_ADMIN:
+        {"adminRole":"APP_ROLE_ADMIN","members":[]}
      values.accessControl.UPGRADE_GOVERNOR:
+        {"adminRole":"GOVERNANCE_ADMIN","members":[]}
      values.accessControl.SECURITY_ADMIN:
+        {"adminRole":"SECURITY_ADMIN","members":["0x0000000000000000000000000000000000000020"]}
      values.accessControl.SECURITY_AGENT:
+        {"adminRole":"SECURITY_ADMIN","members":[]}
      values.identify:
-        "StarkWare_StarknetERC20Bridge_2022_1"
+        "StarkWare_StarknetERC20Bridge_2.0_4"
      values.implementation:
-        "0x6Fd62239f3A441d1898683C5a84ce3681bB42C16"
+        "0x8A4e51ff0F2a45899519e6049FB2D1F038Be1e77"
      values.isActive:
-        true
      values.maxDeposit:
-        500000000000
+        "115792089237316195423570985008687907853269984665640564039457584007913129639935"
    }
```

## Source code changes

```diff
.../USDC Bridge/StarknetERC20Bridge.sol            | 2230 +++++++++++++++-----
 1 file changed, 1682 insertions(+), 548 deletions(-)
```

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19532051 (main branch discovery), not current.

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      values.accessControl:
+        {"DEFAULT_ADMIN_ROLE":{"adminRole":"DEFAULT_ADMIN_ROLE","members":[]}}
    }
```

Generated with discovered.json: 0xe86c2f3be0c8108f553b2bbbda07919a1d6fe7f0

# Diff at Thu, 28 Mar 2024 10:35:47 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@dd32bb06b292cc8459fb09925454ee3a90f5c27e block: 19467601
- current block number: 19532051

## Description

Update discovery to include the multisig threshold.

## Config/verification related changes

Following changes come from updates made to the config file,
or/and contracts becoming verified, not from differences found during
discovery. Values are for block 19467601 (main branch discovery), not current.

```diff
    contract ParadexImplementationGovernorMultisig (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    +++ description: None
      upgradeability.threshold:
+        "2 of 5 (40%)"
    }
```

Generated with discovered.json: 0x55dc427d90067c7f872f6e28295faff5e1cf4097

# Diff at Tue, 19 Mar 2024 08:27:29 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@38751f18e662e502e9656add6b7ab03bb7fb62f8 block: 19433460
- current block number: 19467601

## Description

Program hash changed.

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
+++ description: The L2 programHash which is a hash of the L2 state machine logic. Liveness config MUST be changed in the .ts as soon as this is updated.
+++ type: CODE_CHANGE
+++ severity: HIGH
      values.programHash:
-        "109586309220455887239200613090920758778188956576212125550190099009305121410"
+        "3383082961563516565935611087683915026448707331436034043529592588079494402084"
    }
```

Generated with discovered.json: 0x3ca3ccb9df16f0d2cc3faf50d40b7a4cdbc6be4b

# Diff at Thu, 14 Mar 2024 13:11:57 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@3ffa91064379f34a2916a1ad4e93791b752e7e9e block: 19411688
- current block number: 19433460

## Description

Upgraded to the new implementation to support blobs - it's actually the same implementation used by Starknet so check its changelog for the changes. The program hash is also the same.

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    +++ description: None
      upgradeability.implementation:
-        "0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"
+        "0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
      upgradeability.proxyGovernance.1:
+        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
      implementations.0:
-        "0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"
+        "0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
      values.identify:
-        "StarkWare_Starknet_2023_6"
+        "StarkWare_Starknet_2024_8"
      values.implementation:
-        "0xA964D693cd45FCBe4303524E0EFe0988cfF5ed08"
+        "0x6E0aCfDC3cf17A7f99ed34Be56C3DFb93F464e24"
      values.programHash:
-        "2479841346739966073527450029179698923866252973805981504232089731754042431018"
+        "109586309220455887239200613090920758778188956576212125550190099009305121410"
    }
```

## Source code changes

```diff
.../Paradex/implementation/meta.txt                |   2 +-
 .../starkware/solidity/components}/Governance.sol  |   6 +-
 .../solidity/components}/GovernedFinalizable.sol   |   8 +-
 .../components}/OnchainDataFactTreeEncoder.sol     |  13 +-
 .../starkware/solidity/components}/Operator.sol    |   8 +-
 .../solidity/interfaces}/BlockDirectCall.sol       |   4 +-
 .../solidity/interfaces}/ContractInitializer.sol   |   4 +-
 .../solidity/interfaces}/IFactRegistry.sol         |   4 +-
 .../starkware/solidity/interfaces}/Identity.sol    |   4 +-
 .../starkware/solidity/interfaces}/MGovernance.sol |   4 +-
 .../starkware/solidity/interfaces}/MOperator.sol   |   6 +-
 .../solidity/interfaces}/ProxySupport.sol          |  12 +-
 .../starkware/solidity/libraries}/Addresses.sol    |   4 +-
 .../solidity/libraries/NamedStorage8.sol}          |  23 ++-
 .../starknet/solidity}/IStarknetMessaging.sol      |  12 +-
 .../solidity}/IStarknetMessagingEvents.sol         |   4 +-
 .../starkware/starknet/solidity}/Output.sol        |  38 ++--
 .../starkware/starknet/solidity}/Starknet.sol      | 219 ++++++++++++++++-----
 .../starknet/solidity}/StarknetGovernance.sol      |   8 +-
 .../starknet/solidity}/StarknetMessaging.sol       |  14 +-
 .../starknet/solidity}/StarknetOperator.sol        |   8 +-
 .../starkware/starknet/solidity}/StarknetState.sol |   6 +-
 22 files changed, 271 insertions(+), 140 deletions(-)
```

Generated with discovered.json: 0xcf708385b5c467d77a70de0b7dfb36c5e9df798d

# Diff at Mon, 11 Mar 2024 11:54:57 GMT:

- chain: ethereum
- author: sekuba (<sekuba@users.noreply.github.com>)
- comparing to: main@0a20664a6b5ee1585ee305022d1fb61c48648854 block: 19126264
- current block number: 19411688

## Description

The maximum allowed balance of the bridge in USDC is doubled from 10 to 20 million USDC.

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    +++ description: None
      values.maxTotalBalance:
-        10000000000000
+        20000000000000
    }
```

Generated with discovered.json: 0x9add5ea9290632cfcb71c7da24b5711ae9e16a1d

# Diff at Wed, 31 Jan 2024 11:48:50 GMT:

- chain: ethereum
- author: Mateusz Radomski (<radomski.main@protonmail.com>)
- comparing to: main@2226ccb2f9affe507b9708f9072c87989d180e43 block: 18983662
- current block number: 19126264

## Description

Updated the `programHash` and `configHash`.

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
      values.configHash:
-        "1946969884474626573154270293480115261427695072308490075958253509832033340430"
+        "2741190170141984203224468507008497105532196084369172236871397222510074358631"
      values.programHash:
-        "54878256403880350656938046611252303365750679698042371543935159963667935317"
+        "2479841346739966073527450029179698923866252973805981504232089731754042431018"
    }
```

Generated with discovered.json: 0xb15a2532273ec56424a924c846c951de4ee51aaf

# Diff at Thu, 11 Jan 2024 12:24:29 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@f4fd8a33866a1a7eab89875fb7e0473f7609e88b block: 18941335
- current block number: 18983662

## Description

The program hash is updated (with tx 0x4dc1b43e0b932f665a95af3d2cb61f280a1b7a63f7464b3b27edfde5d183bd8a).

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
      values.programHash:
-        "3258367057337572248818716706664617507069572185152472699066582725377748079373"
+        "54878256403880350656938046611252303365750679698042371543935159963667935317"
    }
```

## Config related changes

Following changes come from updates made to the config file,
not from differences found during discovery. Values are
for block 18941335 (main branch discovery), not current.

```diff
    contract GnosisSafe (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
      name:
-        "GnosisSafe"
+        "ParadexImplementationGovernorMultisig"
      derivedName:
+        "GnosisSafe"
    }
```

# Diff at Fri, 05 Jan 2024 13:21:53 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@93d6aaf3e23d92ddfefa09b5758d1e10c888e66a block: 18812636
- current block number: 18941335

## Description

A new Starknet governor (2/5 MultiSig) is added to the Paradex contract.

## Watched changes

```diff
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
      values.governors[1]:
+        "0x0a64d3D7747549aF6d65C225D56ac8f71e436B93"
    }
```

```diff
+   Status: CREATED
    contract GnosisSafe (0x0a64d3D7747549aF6d65C225D56ac8f71e436B93) {
    }
```

## Source code changes

```diff
.../.code/GnosisSafe/implementation/GnosisSafe.sol | 422 +++++++++++++++++++++
 .../GnosisSafe/implementation/base/Executor.sol    |  27 ++
 .../implementation/base/FallbackManager.sol        |  53 +++
 .../implementation/base/GuardManager.sol           |  50 +++
 .../implementation/base/ModuleManager.sol          | 133 +++++++
 .../implementation/base/OwnerManager.sol           | 149 ++++++++
 .../GnosisSafe/implementation/common/Enum.sol      |   8 +
 .../implementation/common/EtherPaymentFallback.sol |  13 +
 .../implementation/common/SecuredTokenTransfer.sol |  35 ++
 .../implementation/common/SelfAuthorized.sol       |  16 +
 .../implementation/common/SignatureDecoder.sol     |  36 ++
 .../GnosisSafe/implementation/common/Singleton.sol |  11 +
 .../implementation/common/StorageAccessible.sol    |  47 +++
 .../implementation/external/GnosisSafeMath.sol     |  54 +++
 .../interfaces/ISignatureValidator.sol             |  20 +
 .../.code/GnosisSafe/implementation/meta.txt       |   2 +
 .../.code/GnosisSafe/proxy/GnosisSafeProxy.sol     | 155 ++++++++
 .../ethereum/.code/GnosisSafe/proxy/meta.txt       |   2 +
 18 files changed, 1233 insertions(+)
```

# Diff at Mon, 18 Dec 2023 11:40:25 GMT:

- chain: ethereum
- author: Radina Talanova (<nt.radina@gmail.com>)
- comparing to: main@636723aa928b9ac461db31dd0b5005a916961be5

## Description

Change in the deposit limits of the USDC Bridge contract:

- The maximum amount per deposit is increased to 500K USDC
- The maximum amount that can be locked across all users is increased to 10M USDC

## Watched changes

```diff
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
      values.maxDeposit:
-        200000000000
+        500000000000
      values.maxTotalBalance:
-        5000000000000
+        10000000000000
    }
```

# Diff at Tue, 31 Oct 2023 10:57:48 GMT:

- chain: ethereum
- author: Luca Donno (<donnoh99@gmail.com>)
- comparing to: main@

## Description

Update discovery to include the multisig threshold.

## Watched changes

```diff
+   Status: CREATED
    contract USDC Bridge (0xE3cbE3A636AB6A754e9e41B12b09d09Ce9E53Db3) {
    }
```

```diff
+   Status: CREATED
    contract Paradex (0xF338cad020D506e8e3d9B4854986E0EcE6C23640) {
    }
```

